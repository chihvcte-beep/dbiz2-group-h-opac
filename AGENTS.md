# Rules for AI agents

This repository is the design package of the Group H Library Core System, an add-on to the OPAC of the National
Library of Vietnam. It holds documents and HTML mockups, no product code. Read [README.md](README.md) sections 1 to 7
before any task; section 3 says which file owns which fact and section 4 lists the IDs. [CLAUDE.md](CLAUDE.md) only
loads this file.

## Rules from the teacher's example, for this product

1. **The files are the source of truth, not your general knowledge.** If a fact is not in this repository, it is not
   decided. Do not fill the gap with a typical library system or a typical solution.
2. **Every fact has one owning file** ([README.md](README.md) section 3). Read the owner before you use a fact. To
   change a fact, change it in the owner first, then update the files that cite it.
3. **Refer by ID, never retell.** Write `FR-01-03`, `BR-02`, `S-F01-02`, `D84`; do not copy the sentence. A retold
   sentence drifts from its source.
4. **Do not invent IDs.** A new item takes the next free number in its owning file. Never reuse or renumber an ID,
   even when the item is removed; mark it removed or "not used" instead (FR-01-08, S-F03-04, S-F03-05, StR-22).
5. **Stay inside scope.** Build or design only what [W1](docs/function-list/w1-function-list.md) lists. Everything in
   [W0 Table 3](docs/function-list/w0-scope.md#table-3-wont-have) (Won't have) stays out, even if it seems useful:
   borrowing and renewing, reading online inside the product, keyword search, online reader accounts. The priority
   that counts is the **effective priority** in [W4](docs/function-list/w4-priorities.md). Release 1 is Must + Should;
   Could functions are built only if hours remain, in the order of D109.
6. **When something is missing or unclear, ask; do not guess.** Add a row to the Open questions table of the file you
   are working on, written as `[NEEDS CLARIFICATION: <question>]`, and say whether it blocks the work. The answer is
   recorded in [decision-index.md](docs/project/decision-index.md). A guess written as a decision is the most
   expensive kind of error.
7. **Screens follow the external design exactly.** Elements, states and navigation come from the Screen Spec in
   [screens/specs/](docs/external-design/screens/specs/); colours, fonts, spacing, corners and frame widths come only
   from the design tokens in [ui-conventions.md](docs/external-design/ui-conventions.md) section 6, copied in
   [ui-tokens.css](docs/external-design/screens/src/ui-tokens.css). The Element names in section 3 of a Screen Spec
   are the component names; the numbers on `*-numbered.png` match its `#` column and the notes.
8. **Do not edit history.** Accepted ADRs are not rewritten: a new ADR supersedes an old one. A decision is changed
   by a new row in [decision-index.md](docs/project/decision-index.md) that supersedes the old row. Change log rows,
   verification log rows and [ai-log.md](docs/project/ai-log.md) rows are only appended.
9. **Do not edit images by hand.** Every PNG in [screens/img/](docs/external-design/screens/img/) is exported from the
   screen's HTML file in [screens/src/](docs/external-design/screens/src/). To change an image, change the HTML and
   say which images must be exported again.
10. **Report what you changed and what you could not check**, file by file, at the end of the task.

## Group rules

- **Sources of truth.** FRs: [W1](docs/function-list/w1-function-list.md). Never create a separate file for new or
  changed FRs. Effective priorities: [W4](docs/function-list/w4-priorities.md).
- **Decisions.** A changed decision needs a new row in [decision-index.md](docs/project/decision-index.md), with the
  question, the decision, who decided and the documents it applies to. Never change a requirement in a document
  without that row.
- **After you change an FR or a priority,** tell the user that [W2](docs/function-list/w2-cost.md),
  [W5](docs/function-list/w5-handover.md) and [W6](docs/function-list/w6-cash-flow.md) must be recomputed by the cost
  owner. Do not update them yourself unless the user asks for that work in so many words.
- **Names.** Files and folders live inside `docs/`, in the teacher's folders (`project/`, `context/`, `use-case/`,
  `architecture/`, `activity/`, `function-list/`, `external-design/`), named in lower-case words joined by hyphens:
  `w1-function-list.md`, `ad-uc-01.md`, `screen-spec-s-f01-02.md`, `img/s-f01-02/s-f01-02-error.png` (D54, D105). IDs
  inside documents stay upper case (`AD-UC-01`, `S-F01-02`).
- **Links.** Every mention of another file in the repository is a relative Markdown link that resolves.
- **Language.** Documents are written in English; text on the screens is Vietnamese with full diacritics.

## What you may read

This rule is the group's own (D110); the teacher's example has none.

- **Never read** anything under `docs/archive/`. The folder no longer exists on the team's machines; the frozen
  workbook lives only in Git history at commit `cd61897`. Do not extract it from there.
- **Do not read** [w2-cost.md](docs/function-list/w2-cost.md) (cost), [w5-handover.md](docs/function-list/w5-handover.md)
  (handover scenarios) or [w6-cash-flow.md](docs/function-list/w6-cash-flow.md) (cash flow) when you build, design or
  analyse: do not open, search, quote or summarise them. Requirements, priorities, diagrams, screens and decisions
  never need them.
- **You may read** [w0-scope.md](docs/function-list/w0-scope.md), [w1-function-list.md](docs/function-list/w1-function-list.md)
  and [w4-priorities.md](docs/function-list/w4-priorities.md). W1 holds sizes but no hours or money; W4 holds
  priorities and reasons only.
- **Exception:** the user asks for cost, effort, capacity or cash-flow work in so many words. Then read only the part
  of W2, W5 or W6 the task needs.
- **When you search the repository,** exclude these paths, for example with ripgrep:
  `--glob '!docs/function-list/w2-cost.md' --glob '!docs/function-list/w5-handover.md'
  --glob '!docs/function-list/w6-cash-flow.md' --glob '!docs/archive/**'`.
  [.claude/settings.json](.claude/settings.json) blocks the same paths for Claude Code.
