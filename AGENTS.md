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
3. **Refer by ID, never retell.** Write `FR-01-03`, `BR-02`, `S-F01-02`, `ADR-003`; do not copy the sentence. A retold
   sentence drifts from its source. Body text does not cite decision IDs (`DEC-nn`): it states the resulting
   requirement.
4. **Do not invent IDs.** A new item takes the next free number in its owning file. Never reuse or renumber an ID,
   even when the item is removed; mark it removed or "not used" instead (FR-01-08, S-F03-04, S-F03-05, StR-22).
5. **Stay inside scope.** Build or design only what [W1](docs/function-list/w1-function-list.md) lists. Everything in
   [W0 Table 3](docs/function-list/w0-scope.md#table-3-wont-have) (Won't have) stays out, even if it seems useful:
   borrowing and renewing, reading online inside the product, keyword search, online reader accounts. The priority
   that counts is the **effective priority** in [W4](docs/function-list/w4-priorities.md). Release 1 is Must + Should;
   Could functions are built only if hours remain, in the order recorded in
   [W4](docs/function-list/w4-priorities.md#decisions).
6. **When something is missing or unclear, ask; do not guess.** Add a row to the Open questions table of the file you
   are working on, written as `[NEEDS CLARIFICATION: <question>]`, and say whether it blocks the work. The answer is
   recorded as a new `DEC-nn` row in the Decisions section of that file. A guess written as a decision is the most
   expensive kind of error.
7. **Screens follow the external design exactly.** Elements, states and navigation come from the Screen Spec in
   [screens/specs/](docs/external-design/screens/specs/); colours, fonts, spacing, corners and frame widths come only
   from the design tokens in [ui-conventions.md](docs/external-design/ui/ui-conventions.md) section 6, copied in
   [ui-tokens.css](docs/external-design/ui/ui-tokens.css). The Element names in section 3 of a Screen Spec
   are the component names; the numbers on `*-numbered.png` match its `#` column and the notes.
8. **Do not edit history.** Accepted ADRs are not rewritten: a new ADR supersedes an old one. Change log rows,
   verification log rows and [ai-log.md](docs/project/ai-log.md) rows are only appended.
9. **Do not edit images by hand.** Every PNG in [screens/img/](docs/external-design/screens/img/) is exported from the
   screen's HTML file in [screens/src/](docs/external-design/screens/src/). To change an image, change the HTML and
   say which images must be exported again.
10. **Report what you changed and what you could not check**, file by file, at the end of the task.

## Group rules

- **Sources of truth.** FRs: [W1](docs/function-list/w1-function-list.md). Never create a separate file for new or
  changed FRs. Effective priorities: [W4](docs/function-list/w4-priorities.md).
- **Decisions.** The decision about a fact lives in the `## Decisions` section, the last section of the file that
  owns the fact ([README.md](README.md) section 3), as a row `| ID | Question | Decision | Date | Applies to |`. `DEC-nn`
  is local to that file and is never reused or renumbered; the Decision text says who decided. A changed decision may
  be edited in place or its old row removed; the earlier wording stays in Git history. Architecture decisions are
  written as ADRs in [adr/](docs/architecture/adr/). Never change a requirement in a document without its decision row.
- **After you change an FR or a priority,** tell the user that [W2](docs/function-list/w2-cost.md),
  [W5](docs/function-list/w5-handover.md) and [W6](docs/function-list/w6-cash-flow.md) must be recomputed by the cost
  owner. Do not update them yourself unless the user asks for that work in so many words.
- **Names.** Files and folders live inside `docs/`, in the teacher's folders (`project/`, `context/`, `use-case/`,
  `architecture/`, `activity/`, `function-list/`, `external-design/`), named in lower-case words joined by hyphens:
  `w1-function-list.md`, `ad-uc-01.md`, `screen-spec-s-f01-02.md`, `img/s-f01-02/s-f01-02-error.png`. IDs
  inside documents stay upper case (`AD-UC-01`, `S-F01-02`).
- **Links.** Every mention of another file in the repository is a relative Markdown link that resolves.
- **Language.** Documents are written in English; text on the screens is Vietnamese with full diacritics.

## What you may read

This rule is the group's own; the teacher's example has none.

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
  [.claude/settings.json](.claude/settings.json) blocks W2, W5 and W6 for Claude Code; `docs/archive/` no longer
  exists on disk, so it needs no block.

## Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Keep one decision index for the whole repository, or keep each decision with the fact it decides? | The single decision index is removed. Each decision lives in the Decisions section of the file that owns its fact, as a `DEC-nn` row; architecture decisions become ADRs. Superseded decisions were dropped and remain in Git history. Decided by Chi. | 07/12/2026 | [README.md](README.md) sections 1–5, 7, 8; every file with a Decisions section; [adr/](docs/architecture/adr/) |
| DEC-02 | File and folder names used underscores (`fr_list.md`); the teacher's example uses hyphens (`function-list/`, `usage-flow.md`). Follow it? | Yes. Every file and folder name in `docs/` is lower case with words joined by hyphens (`ad-uc-01.md`, `screen-spec-s-f00-01.md`, `external-design/`, `use-case/`, `function-list/`). Names stay lower case; IDs inside documents (AD-UC-01, S-F00-01) do not change. Every link was rewritten. Decided by Chi. | 24/11/2026 | [README.md](README.md) sections 2 and 4; the Names rule above |
| DEC-03 | The repository did not follow the teacher's map: other names for W0–W6, a separate sequence-diagram index, `system-architecture.md`, no `ai-log.md`, and a README of its own design. Follow the map? | Yes, with kept differences. Files follow the teacher's map: W0–W6 in [function-list/](docs/function-list/), [use-case-diagram.md](docs/use-case/use-case-diagram.md) with the sequence-diagram index as its section 5, [architecture.md](docs/architecture/architecture.md), [ai-log.md](docs/project/ai-log.md); the README has the teacher's eight sections. Kept: file names stay lower case (`ad-uc-01.md`, not `AD-UC-01.md`); the screens folder keeps `specs/`, `notes/`, `src/` and `img/<screen-id>/`. Decided by Chi. | 06/12/2026 | [README.md](README.md) sections 2 and 7 |
| DEC-04 | What replaces `scope.md`, `fr-list.md` and `cost.md`, and what may AI agents read? An agent that builds needs the effective priorities. | W0–W6 replace them: [w0-scope.md](docs/function-list/w0-scope.md), [w1-function-list.md](docs/function-list/w1-function-list.md) (source of truth for FRs), [w2-cost.md](docs/function-list/w2-cost.md), [w4-priorities.md](docs/function-list/w4-priorities.md) (source of truth for priorities), [w5-handover.md](docs/function-list/w5-handover.md), [w6-cash-flow.md](docs/function-list/w6-cash-flow.md); there is no W3, as in the teacher's set. AI agents never read `docs/archive/` and do not read W2, W5 and W6 when they build or analyse; W4 may be read. The only exception is a user who asks for cost, effort, capacity or cash-flow work in so many words. The local archive copy of the workbook was deleted; the workbook stays only in Git history at commit `cd61897`. Decided by Chi. | 06/12/2026 | [function-list/](docs/function-list/); [README.md](README.md); [.claude/settings.json](.claude/settings.json); the section "What you may read" above |
| DEC-05 | Rule 8 and the Decisions rule made Decisions sections append-only with "Superseded by" rows; the teacher's rule 8 covers only ADRs, change log, verification log and ai-log rows. Keep the stricter rule? | No. Rule 8 follows the teacher's wording. A decision row may be edited or removed; Git history keeps the earlier text. ADRs, change log, verification log and ai-log rows stay append-only. Decided by Chi. | 07/12/2026 | Rule 8 and the Decisions rule above |
