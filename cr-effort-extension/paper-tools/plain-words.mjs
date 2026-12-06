// Replace jargon in main.tex prose with plain words, leaving URLs, code spans, citations and labels untouched.
import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2];
let text = readFileSync(file, "utf8");

const PROTECTED = /\\url\{[^}]*\}|\\href\{[^}]*\}|\\(?:code|texttt|path|cite[a-z]*|ref|label|eqref)\{[^}]*\}/g;
const kept = [];
text = text.replace(PROTECTED, (m) => `\u0000${kept.push(m) - 1}\u0000`);

// [from, to, expected count]; specific phrases come before the generic ones they contain.
const RULES = [
  // verdict and malformed, in context
  ["gave the same verdict in both harnesses on 81 of the 90 patches", "made the same decision in both tools on 81 of the 90 patches", 2],
  ["the setting run in both harnesses gave the same verdict on 81 of the 90 patches", "the setting run in both tools made the same decision on 81 of the 90 patches", 1],
  ["whether it also gives better verdicts sets the price of a review gate", "whether it also gives better decisions sets the price of such a review", 1],
  ["its released verdicts reject", "its released results reject", 1],
  ["how much does that harness change a Claude setting's verdicts?", "how much does that tool change the decisions of a Claude setting?", 1],
  ["prompt wording can swing its verdicts", "prompt wording can change its judgments", 1],
  ["in the SWE-ABS verdict file", "in the SWE-ABS results file", 1],
  ["the released SWE-ABS verdicts", "the released SWE-ABS results", 2],
  ["An incomplete or malformed review counts as no acceptance", "An incomplete review, or one with an invalid decision, counts as no acceptance", 1],
  ["the same strict verdict decoding, with a missing or malformed verdict counting as no acceptance", "the same strict reading of the decision, with a missing or invalid decision counting as no acceptance", 1],
  ["in its verdict block", "in its decision block", 2],
  ["Neither run can affect a verdict,", "Neither run can affect a review decision,", 1],
  ["A review whose verdict block is malformed is re-run once.", "A review whose decision block is invalid is re-run once.", 1],
  ["15 malformed reviews (Sonnet 10, Haiku 5)", "15 reviews with invalid decisions (Sonnet 10, Haiku 5)", 1],
  ["Opus returned a usable verdict in all 270 reviews; Sonnet returned a malformed verdict in 10 and Haiku in 5.", "Opus returned a valid decision in all 270 reviews; Sonnet returned an invalid decision in 10 and Haiku in 5.", 1],
  ["Rates count a malformed review as no acceptance.", "Rates count a review with an invalid decision as no acceptance.", 2],
  ["and strictly decoded verdict, with per-model counts", "and a decision read by strict rules, with per-model counts", 1],
  ["writes a verdict decoded strictly into pass, fail or no verdict", "writes a decision that strict rules read as pass, fail or no decision", 1],
  ["Counting the 15 malformed verdicts as acceptances also changes no decision.", "Counting the 15 invalid decisions as acceptances also changes no hypothesis decision.", 1],
  ["every rejection, malformed ones included,", "every rejection, including those with invalid decisions,", 1],
  ["\\textit{Rejected} counts fails and malformed verdicts on the 55 wrong patches.", "\\textit{Rejected} counts fail decisions and invalid decisions on the 55 wrong patches.", 1],
  ["when malformed rejections are dropped", "when rejections with invalid decisions are dropped", 1],
  ["The harness changed the Claude verdicts little.", "The agent tool changed the Claude decisions little.", 1],
  ["Correcting labels after seeing the verdicts can bias them", "Correcting labels after seeing the reviewers' decisions can bias them", 1],
  ["after the verdicts were known", "after the reviewers' decisions were known", 1],
  ["verdicts by effort stayed closed until the batch ended", "decisions by effort stayed hidden until the batch ended", 1],
  ["toward a ``correct'' verdict", "toward a ``correct'' judgment", 1],
  ["returned 2 malformed verdicts, so a gate built on it needs a fallback", "returned 2 invalid decisions, so a review step built on it needs a fallback", 1],
  ["The harness itself changed little for the one Claude setting run in both, which gave the same verdict on 81 of the 90 patches.", "The agent tool itself changed little for the one Claude setting run in both, which made the same decision on 81 of the 90 patches.", 1],
  ["The one Claude setting run in both harnesses kept 81 of its 90 verdicts, so the harness alone is an unlikely source of gaps this large, though family and harness remain confounded for every other family.", "The one Claude setting run in both tools kept 81 of its 90 decisions, so the tool alone is an unlikely source of gaps this large, though model family and tool remain confounded for every other family.", 1],
  ["\\textit{Harness.} The extension's reviewers ran as Cursor subagents, with Cursor's system prompts and tools rather than Claude Code's, so family and harness are confounded. The bridge bounds the harness effect for one Claude setting only, where 81 of 90 verdicts agreed, not for the other families.", "\\textit{Agent tool.} The extension's reviewers ran as Cursor subagents, with Cursor's system prompts and tools rather than Claude Code's, so model family and tool are confounded. The setting run in both tools bounds the effect of the tool for one Claude setting only, where 81 of 90 decisions agreed, not for the other families.", 1],
  ["while the Claude setting run in both harnesses kept 81 of its 90 verdicts.", "while the Claude setting run in both tools kept 81 of its 90 decisions.", 1],
  ["Malformed verdicts counted as acceptance & No malformed verdicts", "Invalid decisions counted as acceptance & No invalid decisions", 1],
  ["& Malformed verdicts \\\\", "& Invalid decisions \\\\", 1],
  ["a malformed verdict", "an invalid decision", null],
  ["malformed verdicts", "invalid decisions", null],
  ["malformed verdict", "invalid decision", null],
  ["No verdict", "No decision", null],
  ["no verdict", "no decision", null],
  ["verdicts", "decisions", null],
  ["verdict", "decision", null],

  // harness, gate and bridge
  ["an agent harness, gates every push this way. Such a gate is worth its cost only if", "a framework for coding agents, reviews every push this way before accepting it. Such a review is worth its cost only if", 1],
  ["A team that adds such a gate makes two choices", "A team that adds such a review makes two choices", 1],
  ["Agent harnesses let one team run models from several vendors", "Agent tools let one team run models from several vendors", 1],
  ["and a review gate exists to catch it", "and a pre-merge review exists to detect it", 1],
  ["with Claude Sonnet 5.5 at high effort in both harnesses as a bridge", "with Claude Sonnet 5.5 at high effort run in both tools to link them", 1],
  ["which setting gives the best review gate per dollar?", "which setting gives the best review per dollar?", 1],
  ["run through a different agent harness, compare on the same patches", "run in a different agent tool, compare on the same patches", 1],
  ["through a different agent harness. Every rate", "in a different agent tool. Every rate", 1],
  ["through a second agent harness.", "in a second agent tool.", 1],
  ["through a second harness. All of them saw", "in a second agent tool. All of them saw", 1],
  ["through a different agent harness;", "in a different agent tool;", 1],
  ["After excluding instances used in harness and pilot checks", "After excluding instances used to test the experiment software and in pilot checks", 1],
  ["only the machine type and harness version changed after the first 12 patches", "only the machine type and the version of the experiment software changed after the first 12 patches", 1],
  ["at a later harness version that added the model flag", "with a later version of the experiment software that added the model flag", 1],
  ["Smoke test of the harness", "Smoke test of the experiment software", 1],
  ["is the bridge between the two harnesses.", "links the two tools.", 1],
  ["because Cursor offers all eleven settings in one harness.", "because Cursor offers all eleven settings in one tool.", 1],
  ["run with the same harness version as Opus.", "run with the same version of the experiment software as Opus.", 1],
  ["with a newer harness version, from an unmerged branch,", "with a newer version of the experiment software, from an unmerged branch,", 1],
  ["it gave 3 false alarms in each harness.", "it gave 3 false alarms in each tool.", 1],
  ["Claude Sonnet 5.5, high (bridge)", "Claude Sonnet 5.5, high (in both tools)", 1],
  ["Across model families (RQ7), run through a different harness,", "Across model families (RQ7), run in a different agent tool,", 1],
  ["For practitioners using Opus 5.5 as a review gate under similar conditions", "For practitioners using Opus 5.5 as a pre-merge reviewer under similar conditions", 1],
  ["for this review gate our data point to high", "for this kind of review our data point to high", 1],
  ["No setting of the main study is a strong gate against plausible-but-wrong patches; a review gate of this kind complements tests", "No setting of the main study is a reliable filter for plausible-but-wrong patches; a review of this kind complements tests", 1],
  ["The extension suggests an order for choosing a gate:", "The extension suggests an order for choosing a reviewer:", 1],
  ["That comparison is exploratory, ran in another harness,", "That comparison is exploratory, ran in another agent tool,", 1],
  ["For a review gate, an accepted wrong patch usually costs more", "For a pre-merge review, an accepted wrong patch usually costs more", 1],
  ["which a review gate may not", "which a pre-merge review may not", 1],
  ["The machine type and harness version changed after 12 Opus patches", "The machine type and the version of the experiment software changed after 12 Opus patches", 1],
  ["three days after Opus at a later harness version, not interleaved with it", "three days after Opus with a later version of the experiment software, not interleaved with it", 1],
  ["In an exploratory extension through a different harness, reviewers from other families", "In an exploratory extension in a different agent tool, reviewers from other families", 1],
  ["in one harness that pins model versions and records cost", "in one agent tool that pins model versions and records cost", 1],
  ["in the researcher role of the Trust My Bot agent harness", "in the researcher role of the Trust My Bot agent framework", 1],
  ["Zax Shen develops Trust My Bot, the agent harness whose review gate motivated this study.", "Zax Shen develops Trust My Bot, the agent framework whose pre-merge review motivated this study.", 1],
  ["no Claude model reached a strong gate", "no Claude model became a reliable filter", 1],

  // catch, buy, block, turned away
  ["how often a reviewer catches plausible-but-wrong patches", "how often a reviewer detects plausible-but-wrong patches", 1],
  ["More effort cost more and caught more wrong patches in every model", "More effort cost more and rejected more wrong patches in every model", 1],
  ["High Effort Caught More Wrong Patches Than Low in Every Model", "High Effort Rejected More Wrong Patches Than Low in Every Model", 1],
  ["high caught 13 wrong patches that low accepted, and low caught 1 that high accepted", "high rejected 13 wrong patches that low accepted, and low rejected 1 that high accepted", 1],
  ["and caught 11 more wrong patches, or \\$0.41 per extra wrong patch caught,", "and rejected 11 more wrong patches, or \\$0.41 per additional wrong patch rejected,", 1],
  ["and caught 1 more wrong patch, or \\$2.30 per extra catch,", "and rejected 1 more wrong patch, or \\$2.30 per additional rejection,", 1],
  ["and caught 3 more wrong patches with 1 more false alarm", "and rejected 3 more wrong patches with 1 more false alarm", 1],
  ["and caught 6 more with no extra false alarm (\\$0.121 and \\$0.296 per extra catch for the two steps)", "and rejected 6 more with no extra false alarm (\\$0.121 and \\$0.296 per additional rejection for the two steps)", 1],
  ["and caught 8 more wrong patches but added 5 false alarms", "and rejected 8 more wrong patches but added 5 false alarms", 1],
  ["caught 7 more and had 3 fewer false alarms (\\$0.016 and \\$0.053 per extra catch)", "rejected 7 more and had 3 fewer false alarms (\\$0.016 and \\$0.053 per additional rejection)", 1],
  ["The patch-by-patch comparison shows how close the catches were. Opus at medium turned away 29 of the 55 wrong patches, Sonnet at high 28 and Haiku at high 27. Haiku at high and Opus at medium both turned away 22; Haiku at high alone turned away 5 and Opus at medium alone 7", "The patch-by-patch comparison shows how closely these rejections overlapped. Opus at medium rejected 29 of the 55 wrong patches, Sonnet at high 28 and Haiku at high 27. Haiku at high and Opus at medium both rejected 22; Haiku at high alone rejected 5 and Opus at medium alone 7", 1],
  ["explains far more of the catches than the model and effort setting", "explains far more of the rejections than the model and effort setting", 1],
  ["per wrong patch caught, Opus at medium or high remained the safest choice", "per wrong patch rejected, Opus at medium or high remained the safest choice", 1],
  ["The strictest reviewers caught what Opus at medium caught and more.", "The strictest reviewers rejected the wrong patches that Opus at medium rejected, and more.", 1],
  ["The step from low to medium bought most of Opus's gain", "The step from low to medium gave most of Opus's gain", 1],
  ["From medium to high, Opus caught 1 more wrong patch, Sonnet 6 and Haiku 7; from low to medium, Opus caught 11, Sonnet 3 and Haiku 8", "From medium to high, Opus rejected 1 more wrong patch, Sonnet 6 and Haiku 7; from low to medium, Opus rejected 11 more, Sonnet 3 and Haiku 8", 1],
  ["from low to high, Haiku gained more catches (15) than Opus (12)", "from low to high, Haiku gained more rejections of wrong patches (15) than Opus (12)", 1],
  ["With Sonnet and Haiku, high caught clearly more wrong patches than medium", "With Sonnet and Haiku, high rejected clearly more wrong patches than medium", 1],
  ["In this experiment, effort tuned how many wrong patches a Claude reviewer caught, and the family decided which error a reviewer leaned toward.", "In this experiment, effort changed how many wrong patches a Claude reviewer rejected, and the model family determined which of the two errors a reviewer tended to make.", 1],
  ["The exploratory note comparing the catches of Haiku at high and Opus at medium patch by patch is", "The exploratory note that compares, patch by patch, the wrong patches rejected by Haiku at high and Opus at medium is", 1],
  ["what does each step up in effort buy in agreement with the labels, and at what cost?", "how much does each step up in effort improve agreement with the labels, and at what cost?", 1],
  ["the Gemini and GPT reviewers blocked most plausible-but-wrong patches", "the Gemini and GPT reviewers rejected most plausible-but-wrong patches", 1],
  ["The Gemini and GPT reviewers would block most plausible-but-wrong patches", "The Gemini and GPT reviewers would reject most plausible-but-wrong patches", 1],

  // other informal words
  ["810 in sealed containers", "810 in isolated containers", 1],
  ["How a Reviewer Works and Where Reviews Went Shallow or Failed.", "How a Reviewer Works and Where Reviews Checked Little or Failed.", 1],
  ["Shallow reviews cluster at low effort for Opus", "Reviews with little checking cluster at low effort for Opus", 1],
  ["The two errors were lopsided in the main study.", "The two errors were unbalanced in the main study.", 1],
  ["the two errors stayed lopsided at every effort", "the two errors stayed unbalanced at every effort", 1],
  ["and the errors here were lopsided.", "and the errors here were unbalanced.", 1],
  ["\\textbf{Seen but accepted.}", "\\textbf{Defects described but accepted.}", 1],
  ["The seen-but-accepted reading suggests that part of this gap", "The same reading suggests that part of this gap", 1],
  ["\\textbf{The family set the balance between the errors.}", "\\textbf{The model family set the balance between the two errors.}", 1],
  ["\\textit{Peeking.}", "\\textit{Early access to data.}", 1],
  ["\\textit{Shallow passes.} Some passes, mostly at low effort,", "\\textit{Acceptances with little checking.} Some acceptances, mostly at low effort,", 1],
  ["Such passes raise agreement on correct patches", "Such acceptances raise agreement on correct patches", 1],
  ["Some passes at low effort came with almost no checking", "Some acceptances at low effort came with almost no checking", 1],
  ["Every review that used no thinking tokens returned a pass", "Every review that used no thinking tokens accepted the patch", 1],
  ["and the shallow-pass counts", "and the counts of acceptances with little checking", 1],
  ["and the shallow passes (Section H)", "and the acceptances with little checking (Section H)", 1],
  ["set effort from a sweep on one's own evaluations", "set effort by testing several levels on one's own evaluations", 1],
];

const report = [];
for (const [from, to, expected] of RULES) {
  const count = text.split(from).length - 1;
  text = text.split(from).join(to);
  if (expected !== null && count !== expected) report.push(`expected ${expected}, found ${count}: ${from.slice(0, 80)}`);
  else if (expected === null) report.push(`generic ${count}: ${from}`);
}

text = text.replace(/\u0000(\d+)\u0000/g, (_, i) => kept[Number(i)]);
writeFileSync(file, text);
console.log(report.join("\n"));
