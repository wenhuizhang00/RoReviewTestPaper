import { createHash } from "node:crypto";
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { parseArgs } from "node:util";

import { auditOne, type Audit } from "../research-artifacts/extension/audit.ts";
import type { PlanEntry } from "../research-artifacts/extension/prepare.ts";

const USAGE = "usage: node vault-assembly/assemble.ts --out <research-vault checkout>";
const BASE = join(import.meta.dirname, "..");
const EXTENSION = join(BASE, "research-artifacts", "extension");
const RUNS = join(EXTENSION, "runs");
const PATCH_CACHE = join(BASE, "research-artifacts", "runs", "cache");
const TRANSCRIPTS = join(homedir(), ".cursor", "projects", "Users-wenhuizhang-Downloads-Reviewer-effort-how-much-effort-does-an-AI-code-reviewer-need", "agent-transcripts");
const ORCHESTRATOR = "d22090c8-245a-4167-b8f8-43f72ddf4f71";
const RESEARCH_COMMIT = "7e05985";
const WORKER_PROMPT = "You run code reviews from a queue";
const LAUNCHER_PROMPT = "Launch 11 code reviews and report back";
const TIMESTAMP = /<timestamp>[\s\S]*?<\/timestamp>\s*/g;
const SKIP = new Set([".DS_Store"]);

type Line = Record<string, any>;
const readJson = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T;
const readLines = (path: string): string[] => readFileSync(path, "utf8").split("\n").filter((line) => line.trim() !== "");
const userText = (line: Line): string => ((line.message?.content ?? []) as Array<{ text?: string }>).map((block) => block.text ?? "").join("\n");
const firstUserText = (path: string): string => {
  const first = readLines(path).map((line) => JSON.parse(line) as Line).find((line) => line.role === "user");
  return first ? userText(first) : "";
};

// Cursor keeps an agent's transcript as <parent>/subagents/<id>.jsonl and, for some agents, also as <id>/<id>.jsonl.
function indexTranscripts(): Map<string, string[]> {
  const index = new Map<string, string[]>();
  const add = (id: string, rel: string) => index.set(id, [...(index.get(id) ?? []), rel]);
  for (const top of readdirSync(TRANSCRIPTS)) {
    if (existsSync(join(TRANSCRIPTS, top, `${top}.jsonl`))) add(top, join(top, `${top}.jsonl`));
    const nested = join(TRANSCRIPTS, top, "subagents");
    if (!existsSync(nested)) continue;
    for (const name of readdirSync(nested)) if (name.endsWith(".jsonl")) add(basename(name, ".jsonl"), join(top, "subagents", name));
  }
  return index;
}

const ownCopy = (id: string, rels: string[]) => rels.find((rel) => rel === join(id, `${id}.jsonl`));
const nestedCopy = (id: string, rels: string[], parent: string | null) =>
  rels.find((rel) => parent !== null && rel === join(parent, "subagents", `${id}.jsonl`)) ?? rels.find((rel) => rel.includes("/subagents/"));

function runId(launched: Record<string, string>[]): string {
  const first = launched.flatMap((times) => Object.values(times)).sort()[0];
  const stamp = first.slice(0, 19).replaceAll("-", "").replaceAll(":", "").replace("T", "t");
  return `${stamp}z-${RESEARCH_COMMIT}`;
}

function unitDirs(run: string): string[] {
  const dir = join(RUNS, run);
  if (run === "pilot") return [dir];
  const groups = ["g01", "g02", "g03"].map((g) => join(dir, g));
  return [...groups, ...readdirSync(join(dir, "units")).filter((u) => /^u\d+$/.test(u)).sort().map((u) => join(dir, "units", u))];
}

const writesFinal = (call: { name: string; input: Record<string, unknown> }): boolean => {
  const text = JSON.stringify(call.input);
  if (!text.includes("final.md")) return false;
  if (["Write", "StrReplace", "ApplyPatch", "Delete"].includes(call.name)) return true;
  return call.name === "Shell" && /open\([^)]*['"]w['"]|sed -i|>\s*\S*final\.md|\btee\b|\bmv\b|\bcp\b/.test(String(call.input.command ?? ""));
};

const added = (complete: string[], recorded: string[]) => complete.filter((item) => !recorded.includes(item));

interface Followup {
  id: string;
  model: string;
  agent_id: string;
  parent_id: string | null;
  notices: string[];
  tool_calls: { name: string; target: string }[];
  wrote_final_md: boolean;
  audit_added: Pick<Audit, "forbidden_tools" | "dynamic_calls" | "outside_paths" | "tmp_paths" | "network_commands">;
}

// The extra lines of the agent's own copy are the turns that followed its reply: Cursor's notice that a command the
// review had left running had finished, and whatever the agent did in answer.
function followup(entry: PlanEntry, recorded: Audit, own: string, nested: string): Followup | { mismatch: string } {
  const ownLines = readLines(own);
  const nestedLines = readLines(nested);
  let matched = 0;
  const extra: Line[] = [];
  for (const line of ownLines) {
    if (matched < nestedLines.length && line === nestedLines[matched]) matched++;
    else extra.push(JSON.parse(line) as Line);
  }
  if (matched < nestedLines.length) return { mismatch: `${recorded.id}: ${nested} is not contained in ${own}` };
  const calls = extra
    .filter((line) => line.role === "assistant")
    .flatMap((line) => (line.message?.content ?? []) as Line[])
    .filter((block) => block.type === "tool_use")
    .map((block) => ({ name: String(block.name), input: (block.input ?? {}) as Record<string, unknown> }));
  const complete = auditOne(entry, own);
  return {
    id: recorded.id,
    model: recorded.model,
    agent_id: recorded.agent_id!,
    parent_id: recorded.parent_id,
    notices: extra.filter((line) => line.role === "user").map((line) => userText(line).replace(TIMESTAMP, "").trim()),
    tool_calls: calls.map((call) => ({
      name: call.name,
      target: String(call.input.path ?? call.input.toolName ?? call.input.command ?? "").split("\n")[0].slice(0, 160),
    })),
    wrote_final_md: calls.some(writesFinal),
    audit_added: {
      forbidden_tools: added(complete.forbidden_tools, recorded.forbidden_tools),
      dynamic_calls: added(complete.dynamic_calls, recorded.dynamic_calls),
      outside_paths: added(complete.outside_paths, recorded.outside_paths),
      tmp_paths: added(complete.tmp_paths, recorded.tmp_paths),
      network_commands: added(complete.network_commands, recorded.network_commands),
    },
  };
}

function copyTree(from: string, to: string): void {
  cpSync(from, to, { recursive: true, filter: (src) => !SKIP.has(basename(src)) });
}

function assemble(run: string, out: string, index: Map<string, string[]>): Record<string, unknown> {
  const dirs = unitDirs(run);
  const plans = dirs.flatMap((dir) => readJson<PlanEntry[]>(join(dir, "plan.json")));
  const audits = dirs.flatMap((dir) => readJson<Audit[]>(join(dir, "audit.json")));
  const name = runId(dirs.map((dir) => readJson<Record<string, string>>(join(dir, "launched.json"))));
  const batch = join(out, name);
  rmSync(batch, { recursive: true, force: true });
  mkdirSync(batch, { recursive: true });

  copyTree(join(RUNS, run), join(batch, "run"));

  const patchKeys = [...new Set(plans.map((entry) => `${entry.instance_id}/${entry.agent_id}`))].sort();
  for (const key of patchKeys) {
    const to = join(batch, "patches", `${key}.diff`);
    mkdirSync(dirname(to), { recursive: true });
    copyFileSync(join(PATCH_CACHE, `${key}.diff`), to);
  }
  const shas = new Map<string, string>();
  if (existsSync(join(RUNS, run, "groups"))) {
    for (const group of readdirSync(join(RUNS, run, "groups"))) {
      for (const patch of readJson<Array<Record<string, string>>>(join(RUNS, run, "groups", group))) shas.set(`${patch.instance_id}/${patch.agent_id}`, patch.patch_sha256);
    }
  }
  const shaMismatch = [...shas].filter(([key, sha]) => createHash("sha256").update(readFileSync(join(batch, "patches", `${key}.diff`))).digest("hex") !== sha);

  if (run === "main") {
    mkdirSync(join(batch, "scripts"), { recursive: true });
    for (const file of readdirSync(EXTENSION).filter((f) => f.endsWith(".ts"))) copyFileSync(join(EXTENSION, file), join(batch, "scripts", file));
  }

  const reviews = new Set(audits.map((audit) => audit.agent_id!));
  const dispatchers = new Set<string>();
  if (run === "main") {
    for (const name of readdirSync(join(TRANSCRIPTS, ORCHESTRATOR, "subagents"))) {
      const text = firstUserText(join(TRANSCRIPTS, ORCHESTRATOR, "subagents", name));
      if (text.includes(WORKER_PROMPT) || text.includes(LAUNCHER_PROMPT)) dispatchers.add(basename(name, ".jsonl"));
    }
  }
  const parents = new Set(audits.map((audit) => audit.parent_id).filter((id): id is string => id !== null && id !== ORCHESTRATOR));
  const missingParents = [...parents].filter((id) => !dispatchers.has(id));
  const unscored: string[] = [];
  for (const parent of dispatchers) {
    const nested = join(TRANSCRIPTS, parent, "subagents");
    if (!existsSync(nested)) continue;
    for (const name of readdirSync(nested)) if (!reviews.has(basename(name, ".jsonl"))) unscored.push(basename(name, ".jsonl"));
  }
  const selected = [...reviews, ...dispatchers, ...unscored];
  let copied = 0;
  for (const id of selected) {
    for (const rel of index.get(id) ?? []) {
      const to = join(batch, "transcripts", rel);
      mkdirSync(dirname(to), { recursive: true });
      copyFileSync(join(TRANSCRIPTS, rel), to);
      copied++;
    }
  }

  const planById = new Map(plans.map((entry) => [entry.id, entry]));
  const followups: Followup[] = [];
  const mismatches: string[] = [];
  let bothCopies = 0;
  for (const audit of audits) {
    const rels = index.get(audit.agent_id!) ?? [];
    const own = ownCopy(audit.agent_id!, rels);
    const nested = nestedCopy(audit.agent_id!, rels, audit.parent_id);
    if (own === undefined || nested === undefined) continue;
    bothCopies++;
    const result = followup(planById.get(audit.id)!, audit, join(TRANSCRIPTS, own), join(TRANSCRIPTS, nested));
    if ("mismatch" in result) mismatches.push(result.mismatch);
    else if (result.notices.length > 0 || result.tool_calls.length > 0) followups.push(result);
  }
  followups.sort((a, b) => a.id.localeCompare(b.id));
  writeFileSync(
    join(batch, "followups.json"),
    `${JSON.stringify({ reviews: audits.length, reviews_with_both_copies: bothCopies, reviews_with_followups: followups.length, followups }, null, 2)}\n`,
  );

  return {
    batch: name,
    plan_entries: plans.length,
    audits: audits.length,
    patches: patchKeys.length,
    patch_sha_checked: shas.size,
    patch_sha_mismatch: shaMismatch.map(([key]) => key),
    review_transcripts: reviews.size,
    dispatchers: dispatchers.size,
    parents_not_dispatchers: missingParents,
    unscored_nested: unscored.length,
    transcript_files: copied,
    reviews_with_both_copies: bothCopies,
    reviews_with_followups: followups.length,
    followups_with_tool_calls: followups.filter((f) => f.tool_calls.length > 0).length,
    followups_writing_final: followups.filter((f) => f.wrote_final_md).map((f) => f.id),
    followups_adding_audit_flags: followups.filter((f) => Object.values(f.audit_added).some((v) => v.length > 0)).map((f) => ({ id: f.id, ...Object.fromEntries(Object.entries(f.audit_added).filter(([, v]) => v.length > 0)) })),
    mismatches,
  };
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { out: { type: "string" } } });
  if (!values.out) {
    console.error(USAGE);
    process.exit(2);
  }
  const index = indexTranscripts();
  for (const run of ["pilot", "main"]) console.log(JSON.stringify(assemble(run, values.out, index), null, 2));
}
