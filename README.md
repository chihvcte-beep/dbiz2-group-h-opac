# Group H Library Core System

Analysis and design documents of **Group H, course DBIZ2**. The product is an add-on to the library's existing
catalogue system (OPAC, [opac.nlv.gov.vn](https://opac.nlv.gov.vn)). It helps readers find the right shelf, browse a
map of the library, read and write book reviews, scan a QR code on a physical book and get book recommendations.

This repository holds documents only, no product code. The screens are mockups drawn in HTML and exported to PNG
(D67), the input for the build in DBIZ3.

## Status

Updated 03/12/2026 (decisions D60–D76).

| Item | Count | Status |
|---|---|---|
| Use cases, each with an activity and a sequence diagram | 15 | Draft |
| Screens, each with a screen spec | 15 | Draft |
| Modals (specified inside the spec of their parent screen) | 5 | Draft |
| Functional requirements (FR) | 81 | In [w1-function-list.md](docs/function-list/w1-function-list.md) |
| Effort and cost | | In [w2-cost.md](docs/function-list/w2-cost.md) |

Work still to be done, with owners, is tracked in one place:
[Pending tasks](docs/project/decision-index.md#pending-tasks).

## Product scope

Two groups of users: **Readers** and **On-site Staff**.

| ID | Feature | Users | Use cases | Screens |
|---|---|---|---|---|
| F-01 | Book location and library map | Reader | UC-01, 02 | S-F01-01, 02 |
| F-02 | Book reviews and QR codes | Reader, On-site Staff | UC-04, 05, 06, 10, 13, 14 | S-F02-01 to 04 |
| F-03 | Discovery, reading history and recommendations | Reader | UC-03, 07, 08, 09, 12 | S-F03-01, 02, 03, 06, 07 |
| F-04 | Sign-in, access and operations | All | UC-11, 15 | S-F00-01 to 03 (shared sign-in, numbered `F00`), S-F04-01 |

Use case priority:

- **Must:** UC-01, 02, 04, 05, 06, 10, 11, 15
- **Should:** UC-03, 07, 12
- **Could:** UC-08, 09, 13, 14

**Out of scope:** borrowing, returning and renewing books; reading books online inside the platform; keyword search
(the OPAC already has it); online reader accounts and Google sign-in; a full librarian workspace. The full list and
reasons: [w0-scope.md, Table 3](docs/function-list/w0-scope.md#table-3-wont-have).

## Documents

Folders follow the teacher's example
[LabDesk](https://github.com/chienact-code/dbiz2-labdesk-example/tree/main/docs), with lower-case names joined by hyphens like the example (D53, D54).
Three differences are on purpose: IDs in file names are lower case (`ad-uc-10.md`, the example uses `AD-UC-10.md`);
`external-design/screens/` is split into `specs/`, `notes/`, `img/<screen-id>/` and `src/` because the product has 20
screens and modals with up to 20 images each; and the W0 … W6 workbook sheets became `w0-scope.md`, `w1-function-list.md` and
`w2-cost.md` ([Workbook labels](#workbook-labels)).

| Folder | File | What it holds |
|---|---|---|
| [project/](docs/project/) | [project-brief.md](docs/project/project-brief.md) | Product, client, problem, goal, team and milestones |
| | [decision-index.md](docs/project/decision-index.md) | Every decision and the pending tasks |
| | [task-assignment-26-11.md](docs/project/task-assignment-26-11.md) | Tasks of 24/11/2026, in Vietnamese, due 26/11/2026 |
| | [task-assignment-28-11.md](docs/project/task-assignment-28-11.md) | Fixes after the check of 28/11/2026, in Vietnamese, due 29/11/2026 |
| [context/](docs/context/) | [cvca.md](docs/context/cvca.md) | Customer value chain: who pays whom and who gives what information |
| | [context-diagram.md](docs/context/context-diagram.md) | System boundary and the flows that cross it |
| [use-case/](docs/use-case/) | [use-case-diagram.md](docs/use-case/use-case-diagram.md) | Use case diagram and the list of all use cases |
| | [use-case-diagram.md#5-sequence-diagrams](docs/use-case/use-case-diagram.md#5-sequence-diagrams) | Index of the 15 sequence diagrams (`sd-uc-01.md` … `sd-uc-15.md`) |
| [architecture/](docs/architecture/) | [architecture.md](docs/architecture/architecture.md) | System requirements, functional and physical design, data stores, connections to outside systems |
| | [adr/](docs/architecture/adr/) | One file per architecture decision (`adr-001-….md` …) |
| [function-list/](docs/function-list/) | [w0-scope.md](docs/function-list/w0-scope.md) | W0: features, what is left out, data the system keeps or reads |
| | [w1-function-list.md](docs/function-list/w1-function-list.md) | All functional requirements, priorities and work items |
| | [w2-cost.md](docs/function-list/w2-cost.md) | Effort, cost and cash flow (kept apart from the FRs) |
| [activity/](docs/activity/) | [activity-index.md](docs/activity/activity-index.md) | Index of the 15 activity diagrams (`ad-uc-01.md` … `ad-uc-15.md`) |
| [external-design/](docs/external-design/) | [usage-flow.md](docs/external-design/usage-flow.md) | How a user moves through the product |
| | [screen-list.md](docs/external-design/screen-list.md) | All screens and modals, with links to their specs |
| | [screen-transition.md](docs/external-design/screen-transition.md) | Screen transition diagram |
| | [ui-conventions.md](docs/external-design/ui-conventions.md) | UI rules, standard messages and design tokens |
| | [screens/specs/](docs/external-design/screens/specs/) | One screen spec per screen, with its mock-up |
| | [screens/notes/](docs/external-design/screens/notes/) | Screen notes per screen and modal (elements, states, actions) |
| | [screens/img/](docs/external-design/screens/img/) | Mock-up images of every screen and state, one folder per screen; [ui-components.png](docs/external-design/screens/img/ui-components.png) shows every component; `brand/` holds the logo |
| | [screens/src/](docs/external-design/screens/src/) | Mock-up sources: one HTML file per screen, [ui-tokens.css](docs/external-design/screens/src/ui-tokens.css), [ui-template.html](docs/external-design/screens/src/ui-template.html), [ui-components.html](docs/external-design/screens/src/ui-components.html) |

## Reading order

1. **The problem:** [cvca.md](docs/context/cvca.md), [context-diagram.md](docs/context/context-diagram.md),
   [w0-scope.md](docs/function-list/w0-scope.md).
2. **Use cases and system:** [use-case-diagram.md](docs/use-case/use-case-diagram.md),
   [architecture.md](docs/architecture/architecture.md).
3. **Requirements:** [w1-function-list.md](docs/function-list/w1-function-list.md).
4. **Business flow of each use case:** [activity-index.md](docs/activity/activity-index.md), then
   [use-case-diagram.md#5-sequence-diagrams](docs/use-case/use-case-diagram.md#5-sequence-diagrams).
5. **How a user moves through the product:** [usage-flow.md](docs/external-design/usage-flow.md),
   [screen-list.md](docs/external-design/screen-list.md),
   [screen-transition.md](docs/external-design/screen-transition.md).
6. **Screen detail:** [ui-conventions.md](docs/external-design/ui-conventions.md), then the specs in
   [screens/specs/](docs/external-design/screens/specs/).
7. **Why something was decided:** [decision-index.md](docs/project/decision-index.md); search for the ID cited in
   the document, for example `D7` or `L8-01`.

## Which file owns which fact

Each fact is written in one place. Other files cite its ID and do not repeat it.

| Fact | Owner file |
|---|---|
| Who pays whom, stakeholder problems (P-n) and requirements (StR-nn) | [cvca.md](docs/context/cvca.md) |
| What crosses the system boundary | [context-diagram.md](docs/context/context-diagram.md) |
| Features, what is out of scope, data groups, business rules (BR-nn) | [w0-scope.md](docs/function-list/w0-scope.md) |
| Use cases, actors and their relations | [use-case-diagram.md](docs/use-case/use-case-diagram.md) |
| Functional requirements, priorities, work items | [w1-function-list.md](docs/function-list/w1-function-list.md) |
| Effort, cost and cash flow | [w2-cost.md](docs/function-list/w2-cost.md) |
| System requirements (SyR-nn), components, data stores | [architecture.md](docs/architecture/architecture.md) |
| Why an architecture choice was made | [adr/](docs/architecture/adr/) |
| The business flow of one use case | `ad-uc-nn.md` in [activity/](docs/activity/) |
| The messages between parts for one use case | `sd-uc-nn.md` in [use-case/](docs/use-case/) |
| Which screens exist and how a user moves between them | [screen-list.md](docs/external-design/screen-list.md), [screen-transition.md](docs/external-design/screen-transition.md), [usage-flow.md](docs/external-design/usage-flow.md) |
| Wording, formats, components, colours and sizes | [ui-conventions.md](docs/external-design/ui-conventions.md) (copied into [ui-tokens.css](docs/external-design/screens/src/ui-tokens.css)) |
| What one screen shows and does | its spec in [screens/specs/](docs/external-design/screens/specs/) |
| Every decision (D-n, UI Q-n, L8-nn) and the pending tasks | [decision-index.md](docs/project/decision-index.md) |

## How to do common tasks

| Task | Steps |
|---|---|
| Change a requirement | Edit the FR in [w1-function-list.md](docs/function-list/w1-function-list.md); add a decision row; update every AD, SD and spec that cites the FR; tell the cost owner to update [w2-cost.md](docs/function-list/w2-cost.md). |
| Add or change a screen state | Add the state to the screen's HTML in [screens/src/](docs/external-design/screens/src/); export its PNG (and a `-numbered` PNG if it adds elements, [ui-conventions.md](docs/external-design/ui-conventions.md) §8); add the element rows and the state row to the spec. |
| Change wording on a screen | Change it in [ui-conventions.md](docs/external-design/ui-conventions.md) §4 if it is a standard message, then in the spec, the notes and the HTML; re-export the images. |
| Remove an ID | Never delete it: mark it retired or "not used" where it is listed (for example FR-01-08 in [w1-function-list.md](docs/function-list/w1-function-list.md)). |

Traceability checks before a hand-in:

- **A. Use cases:** every UC in [use-case-diagram.md](docs/use-case/use-case-diagram.md) has an `ad-uc` and an `sd-uc` file.
- **B. FRs:** every action in an activity diagram cites one FR that exists; every FR that is not Won't appears in a diagram or a spec.
- **C. Screens:** every reader or staff action in an activity diagram happens on a screen in [screen-list.md](docs/external-design/screen-list.md) or a modal of one; every screen has a spec (modals: inside the parent spec) and images.
- **D. Images:** every row of a spec's element table has a number on a `-numbered` image, and the numbers match.
- **E. Decisions:** every changed rule has a row in [decision-index.md](docs/project/decision-index.md); the latest row wins.

## ID conventions

| ID | Meaning | Example |
|---|---|---|
| `F-nn` | Feature in [w0-scope.md Table 2](docs/function-list/w0-scope.md#table-2-feature-list) | `F-02` |
| `UC-nn` | Use case | `UC-04` |
| `FR-<feature>-<nn>` | Functional requirement | `FR-02-23` |
| `AD-UC-nn` / `SD-UC-nn` | Activity / sequence diagram of one use case | `AD-UC-10` |
| `S-F<feature>-<nn>` | Screen. `S-F00` is the shared sign-in (part of F-04) | `S-F01-02` |
| `SR-…` | Screen rule, inside one screen spec §6 | `SR-F03-07-004` |
| `M-F00-<nn>` | Modal shared by several screens | `M-F00-01` |
| `M-<screen>-<nn>` | Modal of one screen | `M-F02-03-01` |
| `MSG-nn` | Standard message in [ui-conventions.md](docs/external-design/ui-conventions.md) | `MSG-04` |
| `D<n>`, `UI Q<n>`, `L8-<nn>` | Decision in [decision-index.md](docs/project/decision-index.md) | `D12` |
| `P-n` | Stakeholder problem or opportunity in [cvca.md](docs/context/cvca.md#3-problems-and-opportunities) | `P-1` |
| `StR-nn` | Stakeholder requirement in [cvca.md](docs/context/cvca.md#4-stakeholder-requirements) | `StR-01` |
| `SyR-nn` | System requirement in [architecture.md](docs/architecture/architecture.md#1-system-requirements) | `SyR-01` |
| `BR-nn` | Business rule in [w0-scope.md](docs/function-list/w0-scope.md#business-rules) | `BR-12` |
| `ADR-nnn` | Architecture decision record in [adr/](docs/architecture/adr/) | `ADR-001` |

IDs keep their upper-case form inside documents. File names are the same ID in lower case, joined by hyphens:
`AD-UC-10` is in `ad-uc-10.md`, `S-F01-02` in `screen-spec-s-f01-02.md`.

## Traceability

Follow **StR** ([cvca.md §4](docs/context/cvca.md#4-stakeholder-requirements)) → **SyR** ([architecture.md §1](docs/architecture/architecture.md#1-system-requirements)) → **UC** ([use-case-diagram.md](docs/use-case/use-case-diagram.md)) → **F** ([w0-scope.md Table 2](docs/function-list/w0-scope.md#table-2-feature-list)) → **FR** ([w1-function-list.md](docs/function-list/w1-function-list.md)). Stakeholder names and feature IDs are in the architecture's **From** and **Feature** columns. StR-22, StR-23, SyR-13 and SyR-14 are retired under [D58](docs/project/decision-index.md#group-decisions-22112026); delivery FR-04-13 and FR-04-14 remain in F-04 without stakeholder requirements.

<a id="workbook-labels"></a>

## Workbook labels

Until 23/11/2026 the FRs and costs lived in an Excel workbook, now frozen at commit [cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/tree/cd61897/%5BDBIZ%202%5D%20GROUP%20H) (D51). Older
text still cites its sheets. They now mean:

| Label in older text | Now in |
|---|---|
| W0 Table 1 (use case inventory) | [use-case-diagram.md §3](docs/use-case/use-case-diagram.md#3-use-case-inventory-w0-table-1) |
| W0 Tables 2, 3, 4 (features, won't have, data functions) | [w0-scope.md](docs/function-list/w0-scope.md) |
| W1 (function list), W4 (priorities), W5 §4 (open questions) | [w1-function-list.md](docs/function-list/w1-function-list.md) |
| Parameters, W2_Costing, W2_Rollup, W5 §1–3, W6 | [w2-cost.md](docs/function-list/w2-cost.md) |

## Rules for updating documents

- **Changing a decision:** add a new row with a new ID to
  [decision-index.md](docs/project/decision-index.md) that supersedes the old one. Do not change a requirement
  in any document without that row.
- **Changing an FR:** edit [w1-function-list.md](docs/function-list/w1-function-list.md) directly (D51), then ask the cost owner to
  update [w2-cost.md](docs/function-list/w2-cost.md). Totals in w2-cost.md are not automatic.
- **UI values:** colours, font sizes and message wording are defined once in
  [ui-conventions.md](docs/external-design/ui-conventions.md).
  [ui-tokens.css](docs/external-design/screens/src/ui-tokens.css) copies its section 6 exactly.
- **Screens and states:** error messages, empty lists and confirmations are states of a screen, not new screens.
- **Retired IDs** are never reused, for example `S-F03-04` and `S-F03-05`.
- **Language:** documents in English; text on the screens in Vietnamese with diacritics.
- **File names:** lower-case words joined by hyphens (`w1-function-list.md`), inside `docs/` (D54). Every mention of another file is a clickable link.

## AI tools

AI assistants working in this repository follow [AGENTS.md](AGENTS.md). In short: they do not read
[w2-cost.md](docs/function-list/w2-cost.md) or the archived workbook unless asked for cost work in so many words.

## Viewing diagrams and wireframes

- Diagrams in `.md` files are written in Mermaid. Activity diagrams use `swimlane-beta`, checked with Mermaid 12.3.0
  in Chrome; older viewers may fail to draw them.
- `.html` files in [screens/src/](docs/external-design/screens/src/) open directly in a browser. Add `#<state>` to show
  one state and `#<state>-numbered` to show its numbers, for example `s-f02-01.html#empty-numbered`.
- Dates are written `dd/MM/yyyy` and numbers with Vietnamese separators; money is in VND
  ([ui-conventions.md](docs/external-design/ui-conventions.md) §2).
- The draw.io wireframe file was removed on 03/12/2026 (D67); it stays in Git history.
