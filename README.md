# RoReviewTestPaper

Working repository for the paper *More Effort or a Different Model? How AI Code Reviewers Handle Plausible-but-Wrong Patches* (Zax Shen, Hanling Zhang, Wenhui Zhang, Zixu Wang), the v2 "cr-effort" paper. It studies AI code reviewers run in two agent tools, Claude Code and Cursor, under three research questions: RQ1 Effort, RQ2 Model and RQ3 Why.

The canonical sources live in the Trust My Bot repositories; this repository holds a buildable copy of the LaTeX paper and the scratch work behind its Cursor extension.

## Layout

| Path | What it is |
|---|---|
| [`Reviewer_effort__how_much_effort_does_an_AI_code_reviewer_need_/`](Reviewer_effort__how_much_effort_does_an_AI_code_reviewer_need_/) | **The paper.** LaTeX source (`main.tex`, `references.bib`), figures and the scripts that draw them. Copy of `papers/cr-effort/cross-family/latex/` in trustmybot/research, for release as `cr-effort-v2.4`. Its [README](Reviewer_effort__how_much_effort_does_an_AI_code_reviewer_need_/README.md) covers the build, figures, tables and checks |
| `cr-effort-extension/` | Working area for the Cursor-subagent extension of the study (see below) |

### `cr-effort-extension/`

| Path | What it is |
|---|---|
| `research/` | Submodule: [trustmybot/research](https://github.com/trustmybot/research), the study code, analysis and paper sources (`papers/cr-effort/`, `GROUND-TRUTH.md`, `labels.csv`) |
| `research-artifacts/` | Submodule: [trustmybot/research-artifacts](https://github.com/trustmybot/research-artifacts), the released data and tags (`cr-effort-v2.<N>`, `ground-truth-v1.1`) |
| `pr/research-artifacts/` | Submodule: a second checkout of research-artifacts on the fork branch `subagent-reviewers`, used for pull requests |
| `research-vault/` | Submodule: [trustmybot/research-vault](https://github.com/trustmybot/research-vault) (private), raw transcripts and run records |
| `rq6-cr-family-coding/` | Findings coding of the Cursor reviews: coder batches, replies, judge (`j/`) prompts, collected codes, agreement and settled codes |
| `vault-assembly/assemble.ts` | Assembles the Cursor runs and their agent transcripts into a research-vault checkout |
| `paper-tools/` | One-off paper tools: `plain-words.mjs` (plain-wording pass over `main.tex`) and an earlier `figures/` pipeline |
| `cr-family-vault.bundle` | Git bundle of research-vault branch `cr-family` |
| `backups/` | Dated snapshots of `main.tex`, figures and the paper folder taken before each sync or rewrite. Kept for reference only; nothing reads them |

## Getting Started

Clone with the submodules (`research-vault` needs access to the private repository):

```
git clone --recurse-submodules https://github.com/wenhuizhang00/RoReviewTestPaper.git
```

or, in an existing clone:

```
git submodule update --init --recursive
```

To build the paper, from the paper folder:

```
cd Reviewer_effort__how_much_effort_does_an_AI_code_reviewer_need_
latexmk main.tex        # TeX Live
tectonic main.tex       # or Tectonic
node check.ts           # structural check of citations, figures and references
```

Regenerating the figures needs Node.js 24 and macOS; see the paper folder's README.

## Related

- Overleaf project of the paper (ask an author for access)
- v1 paper preprint: arXiv:2611.33639
- Ground truth: tag `ground-truth-v1.1` of trustmybot/research-artifacts, 51 wrong and 39 correct patches
