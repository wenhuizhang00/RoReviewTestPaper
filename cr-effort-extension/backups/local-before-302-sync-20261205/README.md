# cr-effort Paper With the Cross-Family Extension, in LaTeX

LaTeX version of the cr-effort paper with the cross-family extension (RQ7) added, in the ACM `acmart` class, `sigconf` format, with BibTeX and the `ACM-Reference-Format` style (numeric citations, sorted by first author). This is the layout of ICSE and FSE.

The main study's text, tables and figures follow `papers/cr-effort/latex/main.tex`, `paper.md` and `supplement.md` on the `dev` branch of trustmybot/research, released as tag `cr-effort-v1.4` of trustmybot/research-artifacts. Third-pass detail (full procedure, every test, per-arm tables, spending record) lives in that release's `papers/cr-effort/supplement.md`, which the paper links to.

## This Copy

This folder adds to the main paper:

- The cross-family extension (RQ7): its Method subsection, its Results subsection with Table `tab:families`, and its text in the abstract, introduction, discussion, threats, conclusion, data availability and acknowledgments. Its numbers come from `papers/cr-effort/cross-family/outputs/cross-family.json`, scored on Ground Truth v1.1 like the main study (see [Ground Truth v1.1](#ground-truth-v11)).
- A statement in the abstract, and a citation in the introduction, that the paper extends the main paper's preprint, arXiv:2611.33639 (`shen2026effort`, with the preprint's three authors).
- Wenhui Zhang as third author (fourth in the main paper), and the title *More Effort or a Different Model? How AI Code Reviewers Handle Plausible-but-Wrong Patches*.
- A title, abstract, introduction, discussion and conclusion that cover both reasoning effort and the model family, in plainer wording: *decision* for verdict, *invalid decision* for malformed verdict, *agent tool* or *experiment software* for harness, *pre-merge review* for review gate, *reject* for catch, *spending* for spend, and so on. Code names, file names and URLs are unchanged.
- Figures 1, 3, 5 and 7 with the cross-family extension, drawn by `extension-figures/` (see [Figures](#figures)). The captions of Figures 2, 4 and 6 say why the extension cannot appear in them.
- Every reviewer setting in Tables 3, 5, 6, 7 and 9 (see [Tables](#tables)). The captions of the spending, hypothesis-test and finding-type tables say why the extension cannot appear in them.
- The RQ6 coding of the extension's 561 reviews of the wrong patches, by the main study's frozen codebook, prompts and coder models, in `papers/cr-effort/cross-family/findings/`; Table 7, Figure 7 and the RQ6, RQ7 and discussion text report it.

Everything else, from the label method to the RQ1 to RQ6 results, the robustness checks and the threats, is the main paper's text on Ground Truth v1.1, merged in from `dev` and reworded only where the plainer wording above applies.

This paper's releases are tagged `cr-effort-v2.x` in trustmybot/research-artifacts, starting at `cr-effort-v2.0`. The paper is on the `dev` branch of trustmybot/research under `papers/cr-effort/cross-family/latex/`, with its build as `papers/cr-effort/cross-family/paper.pdf`: trustmybot/research#299 added it through #291 and #300 cited the preprint; trustmybot/research-artifacts#13 and #14 exported them, tagged `cr-effort-v2.0` and `cr-effort-v2.1`. This version adds the RQ6 coding of the extension's reviews (Table 7 and Figure 7) in `papers/cr-effort/cross-family/findings/`; its release is `cr-effort-v2.2`. The copy there differs from this folder only in its README, in having no `extension-figures/data/` (it reads the released files instead) and in leaving out the unused root-level PDFs and `figures.ts`.

## Files

| File | Purpose |
|---|---|
| `main.tex` | The manuscript |
| `references.bib` | References in BibTeX form: the main paper's, plus Cursor's subagent documentation and the main paper's preprint |
| `latexmkrc` | latexmk settings: pdfLaTeX and BibTeX |
| `figures/*.pdf` | Figures 2, 4 and 6, copied from `papers/cr-effort/latex/figures/` at `cr-effort-v1.4`; Figures 1, 3, 5 and 7, drawn with the cross-family extension by `extension-figures/` |
| `figures.ts` | Converts the main study's SVG figures to PDF |
| `extension-figures/` | Draws Figures 1, 3, 5 and 7 with the cross-family extension, prints the rows that add every setting to Tables 3, 5, 6, 7 and 9, and prints the numbers of the RQ6 and RQ7 text, from frozen copies of their inputs in `data/` |
| `check.ts` | Structural check of the class, citations, graphics, cross-references and internal IDs |
| `main.pdf` | The compiled paper, built locally with Tectonic (see [Build](#build)); ignored by git |

## Build

Locally, with TeX Live (which ships `acmart` and `ACM-Reference-Format.bst`):

```
latexmk main.tex
```

On Overleaf, upload this folder (or link it), set the compiler to pdfLaTeX and the main document to `main.tex`. Overleaf runs BibTeX by itself; BibTeX is fast enough for the free plan's compile timeout, so no prebuilt `.bbl` is committed.

Without TeX Live, [Tectonic](https://tectonic-typesetting.github.io/) builds it too, downloading the packages it needs on first use and running BibTeX by itself:

```
tectonic main.tex
```

Tectonic typesets with XeTeX, so line breaks can differ slightly from a pdfLaTeX build. The current `main.pdf` came from Tectonic 0.17.0: 23 pages, no undefined reference or citation, and no overfull line in the text. The log reports two overfull boxes, of 4.6 pt and 4.2 pt, at `\end{document}`; they hold no text.

## Preprint and Submission Modes

The class options in the first line of `main.tex` set the mode:

| Mode | Options |
|---|---|
| Preprint (current) | `sigconf,nonacm`: no ACM copyright block or conference footer |
| Double-blind submission | `sigconf,review,anonymous`: line numbers, authors hidden |
| Camera-ready | `sigconf`, plus the `\acmConference`, `\acmDOI` and rights commands ACM sends |

For a double-blind submission, also remove the repository links and the Trust My Bot name from the text, or replace them with an anonymized artifact link.

## Figures

The main study's figures are drawn as SVG by `figures.ts`, `models-figure.ts`, `flowchart.ts` and `thinking-figure.ts` in `papers/cr-effort/claude/5.5/analysis/`, and Figure 7 by `figures.ts` in `papers/cr-effort/claude/5.5/findings/analysis/`, at `cr-effort-v1.4`. They span both columns (`figure*` at `\textwidth`) so their 11 px labels stay readable. Figures 2, 4 and 6 are that release's PDFs, unchanged; Figure 7 is redrawn here with the extension.

Figures 1, 3, 5 and 7 (`figures/fig0-reviewer-flowchart.pdf`, `fig1-error-rates.pdf`, `fig5-models-cost-agreement.pdf` and `fig7-right-reason.pdf`) are drawn by `extension-figures/build.ts` with the cross-family extension added, in the paper's terms:

- Figure 1 adds a row for the extension's 990 reviews to each count, and a footer that breaks those counts down by model. Its labels also match the text: "Checked Little or Failed" for "Went Shallow or Failed", "4. Decision Read Strictly" for "4. Strictly Decoded Verdict", "Pass, fail or no decision" for "Pass, fail or no verdict" and "Invalid Decision" for "Malformed Verdict".
- Figure 3 lists the eleven extension settings below the nine main-study settings and adds a third panel, the difference in Youden's J from Opus at medium. The panel subtitles take the numbers of wrong and correct patches from the data, and the script stops if two settings differ in them.
- Figure 5 adds a side panel that places each extension setting by its balanced agreement alone, because Cursor reports no cost.
- Figure 7 adds the eleven extension settings below the nine main-study bars, from the extension's RQ6 coding in `cross-family/findings/outputs/findings.json`. Its main-study bars equal the main paper's Figure 7; its bars are thinner, so that all twenty fit on one page.

The other figures cannot include the extension: Cursor reports no thinking tokens (Figure 2) or cost (Figure 4), and no recall test was run for its models (Figure 6).

`extension-figures/inputs.ts` names the eight inputs. At `papers/cr-effort/cross-family/latex/` in trustmybot/research or research-artifacts it reads the released files under `papers/cr-effort/`; in this folder, outside both repositories, it reads the frozen copies in `extension-figures/data/`, each byte-identical to its source in trustmybot/research-artifacts. `labels-first-check.csv` is kept for reference and read by no script.

| File | Source |
|---|---|
| `models.json`, `shallow-pass.json` | `papers/cr-effort/claude/5.5/outputs/` at `cr-effort-v1.4` |
| `labels.csv` | `papers/cr-effort/claude/5.5/data/labels.csv` at `cr-effort-v1.4`, the same file as `labels.csv` at `ground-truth-v1.1` |
| `main-reviews.csv` | `papers/cr-effort/claude/5.5/haiku-vs-opus/data/reviews.csv` at `cr-effort-v1.4` |
| `cross-family.json` | `papers/cr-effort/cross-family/outputs/cross-family.json` as rescored on Ground Truth v1.1 by trustmybot/research#291, for release at `cr-effort-v2.0` |
| `cross-family-reviews.csv` | `papers/cr-effort/cross-family/data/reviews.csv` at `cr-effort-v1.4`, unchanged since `cr-effort-v1.3` |
| `main-findings.json` | `papers/cr-effort/claude/5.5/findings/outputs/findings.json` at `cr-effort-v1.5`, the main study's RQ6 coding |
| `cross-family-findings.json` | `papers/cr-effort/cross-family/findings/outputs/findings.json`, the extension's RQ6 coding, for release at `cr-effort-v2.2` |
| `labels-first-check.csv` | `papers/cr-effort-claude-5.5/artifact/data/labels.csv` at `cr-effort-v1.0`: the first label check (55 wrong, 35 correct) that earlier versions of this paper used |

`svg.ts`, `lib.ts` and `stats.ts` are unchanged copies of the main study's analysis code. To regenerate, from this folder (needs Node.js 24 and macOS):

```
node extension-figures/build.ts
sh extension-figures/convert.sh
```

`build.ts` writes the SVGs to `extension-figures/svg/`. Because `rsvg-convert` was not installed, `convert.sh` converts them to `figures/*.pdf` with macOS's own SVG renderer (AppKit), in the system font like the other figures and with headings at regular weight as `rsvg-convert` draws them.

## Tables

Every reviewer setting appears in the tables whose measures exist for it:

- Table 3 (`tab:results`) adds the eleven extension settings. Cursor reports no cost, tokens or thinking for a subagent, so those cells hold a dash.
- Table 5 (`tab:robust`) adds a lower part with the checks that apply to the extension: its rates under the original labels and its four invalid decisions counted as acceptances.
- Table 6 (`tab:requires`) adds the extension settings and spans both columns to fit their names.
- Table 7 (`tab:rq6`) adds the eleven extension settings, from `cross-family/findings/outputs/findings.json`; `tables.ts` also prints the nine main-study rows from the main study's `findings.json`, and they match.
- Table 9 (`tab:families`) lists all nine main-study settings and all eleven extension settings.

`node extension-figures/tables.ts` prints those rows from the frozen inputs, scoring invalid decisions with the corrected labels as the extension's analysis does. Before it prints, it checks that the extension's reviews reproduce every count in `cross-family.json`, that the main study's reviews reproduce every rate in `models.json`, and that the recomputed H1 and H2 p values and Holm decisions match `models.json`; it stops on any difference. Every row it prints appears verbatim in `main.tex`. The other tables cannot include the extension: Cursor reports no cost (Table 1), the hypothesis tests compare efforts within one model (Table 4), the plan deviations belong to the main study's plans (Table 2), and the finding types of the extension's reviews were not coded (Table 8).

`node extension-figures/facts.ts` prints the numbers of the RQ7 text from the same inputs: the counts by family, the comparisons with Opus at medium, the issue-requirement split, the effect of the label correction, the panel of eleven and the setting run in both tools.

## Ground Truth v1.1

Every result is scored on Ground Truth v1.1, the labels of trustmybot/research#278 as merged, released as tag `ground-truth-v1.1` of trustmybot/research-artifacts: 51 wrong and 39 correct patches. Against the original SWE-ABS labels (60 wrong, 30 correct), 23 changed: 16 wrong patches became correct and 7 correct patches became wrong. The main study was rescored on them by trustmybot/research#287 and released as `cr-effort-v1.4`, and the cross-family extension by trustmybot/research#291. The extension's reviews did not change; only their scoring did.

Earlier versions of this copy scored every result on the first label check (55 wrong, 35 correct), with Ground Truth v1.0 as a robustness check. On the corrected labels, two hypothesis decisions differ from those on the original labels, as the main paper reports: Opus's H2 misses its Holm threshold (p = .0134 against .0125, with its interval inside the margin), and Sonnet's H1 passes narrowly (p = .0112 against .0125). For the extension, Gemini 4 Neon at high effort still agrees best with the labels (.784) without a resolved margin over Opus at medium, Opus at high (.768) now agrees more than Opus at max effort (.743), and only Composer 2.5's interval against Opus at medium excludes zero. The correction did not single out the stricter reviewers: of the 23 relabelled patches, it turned 16 of Gemini 4 Neon's decisions into agreements and 17 of Opus's at medium.

## Check

```
node check.ts
```

It exits 1 when:

- `main.tex` does not use `acmart` with `\bibliographystyle{ACM-Reference-Format}` and `\bibliography{references}`, or still uses a biblatex command;
- a citation key is missing from `references.bib`, or a bib entry is never cited (the numbers in `paper.md` assume every entry is cited);
- a bib entry uses a biblatex-only field such as `date` or `journaltitle`;
- an `\includegraphics` file is missing, or a `\ref` points to an undefined label;
- an internal study ID appears in the text outside a repository path or link (see `research/NAMING.md`).

It does not compile the document; the LaTeX build does.

## Links

No `TODO(authors)` or `TODO(refs)` marker remains.

The main study's links point to tag `cr-effort-v1.4`, with its folder layout `papers/cr-effort/claude/5.5/`; the label rules and labels point to `ground-truth-v1.1`; and the extension's links point to `papers/cr-effort/cross-family/` at `cr-effort-v2.2`, the release of this version; they resolve once that tag exists. Every `cr-effort-v1.4` link in `main.tex` was checked against that release's tree.
