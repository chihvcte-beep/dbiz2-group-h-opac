# Group H Library Core System: design package (DBIZ2)

> Analysis and design documents of Group H, DBIZ2 Digital Business Project II. The product is not built yet.

The **Group H Library Core System** is an add-on to the existing OPAC catalogue of the National Library of Vietnam
([opac.nlv.gov.vn](https://opac.nlv.gov.vn)). Readers find the exact shelf of a book, browse a map of the library,
read and write book reviews, scan the QR label of a physical book, keep a reading history and a saved list, and get
AI search and recommendations. On-site Staff print the QR labels and remove reviews that break the rules. Catalogue,
shelf placement, loans and accounts stay in the Library Internal System; the product only reads them.

This repository holds the **design package only**: requirements, analysis and external design, written in DBIZ2.
There is no code. The screens are HTML mockups exported to PNG. In DBIZ3 the team and its AI coding agent build the
product from these files.

**This README is written for two readers.** People start at section 8 (reading order). AI agents read sections 1 to 7
before any task and follow them.

---

## 1. Rules for AI agents

The full rules are in [AGENTS.md](AGENTS.md); [CLAUDE.md](CLAUDE.md) loads them for Claude Code. Read AGENTS.md before
any task. In short:

1. The files are the source of truth, not your general knowledge. A fact that is not in this repository is not
   decided: ask, do not guess.
2. Every fact has one owning file (section 3). Refer to it by ID (section 4); never retell it and never invent an ID.
3. Build only what [W1](docs/function-list/w1-function-list.md) lists; the priority that counts is the effective
   priority in [W4](docs/function-list/w4-priorities.md). Nothing in W0 Table 3 (Won't have) is built.
4. **Group rule:** never read `docs/archive/`; do not read [W2](docs/function-list/w2-cost.md),
   [W5](docs/function-list/w5-handover.md) or [W6](docs/function-list/w6-cash-flow.md) unless the user asks for cost,
   effort, capacity or cash-flow work in so many words. W4 may be read.
5. A decision lives in the "Decisions" section of the file that owns its fact; architecture decisions are ADRs. A
   changed decision needs a new `DEC-nn` row there that supersedes the old one. Report what you changed and what you
   could not check, file by file.

## 2. Repository map

Each lesson writes into its own folder, as in the teacher's LabDesk example.

```text
README.md                    this file
AGENTS.md                    rules for AI agents
CLAUDE.md                    one line, @AGENTS.md, so Claude Code loads the rules
.claude/settings.json        blocks AI reads of W2, W5, W6 and docs/archive/
.github/CODEOWNERS           only the repository owner approves pull requests
docs/
  project/                   Lessons 1-2   project-brief.md, ai-log.md
  context/                   Lesson 3      cvca.md, context-diagram.md
  use-case/                  Lesson 4      use-case-diagram.md (section 5: index of the sequence
                                           diagrams), sd-uc-<nn>.md
  architecture/              Lesson 4      architecture.md, adr/adr-<nnn>-<title>.md
  function-list/             Lessons 5-6   w0-scope.md, w1-function-list.md, w2-cost.md,
                                           w4-priorities.md, w5-handover.md, w6-cash-flow.md
  activity/                  Lesson 7      activity-index.md, ad-uc-<nn>.md
  external-design/           Lesson 8      usage-flow.md, screen-list.md, screen-transition.md
    ui/                      Lesson 8      shared UI of every screen: ui-conventions.md, ui-tokens.css,
                                           ui-template.html, ui-components.html, ui-components.png,
                                           mockup-assets.js (puts the logo and covers into the
                                           exported mockups)
      assets/                Lesson 8      logo-nlv.png (client logo), covers/ (book covers),
                                           qr-sample.svg
    screens/
      specs/                 Lesson 8      screen-spec-<screen-id>.md (a modal is specified in the
                                           spec of its parent screen)
      notes/                 Lesson 8      <screen-id>-notes.md, for every screen and modal
      src/                   Lesson 8      <screen-id>.html (mockup source)
      img/                   Lesson 8      <screen-id>/<screen-id>.png, <screen-id>-numbered.png,
                                           <screen-id>-<state>.png, <screen-id>-states.png
```

Folders: [docs/project/](docs/project/), [docs/context/](docs/context/), [docs/use-case/](docs/use-case/),
[docs/architecture/](docs/architecture/) with [adr/](docs/architecture/adr/),
[docs/function-list/](docs/function-list/), [docs/activity/](docs/activity/),
[docs/external-design/](docs/external-design/) with [ui/](docs/external-design/ui/) and
[ui/assets/](docs/external-design/ui/assets/), [screens/specs/](docs/external-design/screens/specs/),
[screens/notes/](docs/external-design/screens/notes/), [screens/src/](docs/external-design/screens/src/) and
[screens/img/](docs/external-design/screens/img/). Settings: [.claude/settings.json](.claude/settings.json).

## 3. Which file owns which fact

| Fact | Owning file | Cited by |
|---|---|---|
| Product name, client, team, roles, milestones | [project-brief.md](docs/project/project-brief.md) | every file |
| Stakeholders, value flows, problems `P-n`, stakeholder requirements `StR-nn` | [cvca.md](docs/context/cvca.md), sections 3 and 4 | architecture |
| System boundary and external entities | [context-diagram.md](docs/context/context-diagram.md) | use case diagram, AD lanes |
| Actors, use cases and their relations; use case inventory `UC-nn` (W0 Table 1) | [use-case-diagram.md](docs/use-case/use-case-diagram.md), sections 1–4 | W0, AD, usage flow, screens |
| How the system's parts talk for one use case | `sd-uc-nn.md` in [use-case/](docs/use-case/), index in [use-case-diagram.md §5](docs/use-case/use-case-diagram.md#5-sequence-diagrams) | W1 source trace, AD |
| System requirements `SyR-nn`, functional and physical design | [architecture.md](docs/architecture/architecture.md) | ADRs, W1 |
| Technical decisions `ADR-nnn` | [adr/](docs/architecture/adr/) | W1, architecture |
| Features `F-nn` | [w0-scope.md](docs/function-list/w0-scope.md), Table 2 | W1, screen IDs |
| Won't have (out of scope) | [w0-scope.md](docs/function-list/w0-scope.md), Table 3 | everyone: never build these |
| Data groups (what is stored or only read) | [w0-scope.md](docs/function-list/w0-scope.md), Table 4 | Screen Spec data sources |
| Business rules `BR-nn` | [w0-scope.md](docs/function-list/w0-scope.md), "Business rules" | W1, AD, Screen Spec |
| Functions `FR-xx-yy` with the EARS criterion, work items and sizes | [w1-function-list.md](docs/function-list/w1-function-list.md) | AD, SD, Screen Spec, tests |
| Effective priority (Must, Should, Could, Won't) and every priority change | [w4-priorities.md](docs/function-list/w4-priorities.md) | screen list, build order |
| Cost, scenarios, baseline for DBIZ3, cash flow | [w2-cost.md](docs/function-list/w2-cost.md), [w5-handover.md](docs/function-list/w5-handover.md), [w6-cash-flow.md](docs/function-list/w6-cash-flow.md) | project decisions (not read by AI agents) |
| Behaviour of one use case, its branches, object states | `ad-uc-nn.md` in [activity/](docs/activity/) | Screen Spec states, tests |
| Which use cases have a diagram, and the object states | [activity-index.md](docs/activity/activity-index.md) | |
| Order in which an actor uses the use cases | [usage-flow.md](docs/external-design/usage-flow.md) | screen transitions |
| Screens `S-Fxx-nn` and modals `M-…` | [screen-list.md](docs/external-design/screen-list.md) | everything about screens |
| Navigation between screens | [screen-transition.md](docs/external-design/screen-transition.md) | Screen Spec section 5 |
| Language, formats, components, messages `MSG-nn`, design tokens, image rules | [ui-conventions.md](docs/external-design/ui/ui-conventions.md) (tokens copied exactly into [ui-tokens.css](docs/external-design/ui/ui-tokens.css)) | every screen |
| One screen: elements, states, interactions, rules `SR-…` | its spec in [screens/specs/](docs/external-design/screens/specs/) | build and test |
| The elements of each drawn state of a screen or modal | its notes in [screens/notes/](docs/external-design/screens/notes/) (same numbers as the spec) | mockup images |
| How a screen looks | its HTML in [screens/src/](docs/external-design/screens/src/), exported to [screens/img/](docs/external-design/screens/img/) | Screen Spec section 2 |
| The decision about a fact and the answer to an open question about it | the "Decisions" section at the end of the file that owns that fact (`DEC-nn` rows); architecture decisions live in [ADRs](docs/architecture/adr/) | not cited: body text states the result |
| Mistakes AI made and what the team decided | [ai-log.md](docs/project/ai-log.md) | |

## 4. IDs

| ID | Pattern | Example | Defined in |
|---|---|---|---|
| Stakeholder problem or opportunity | `P-n` | P-1 | [cvca.md §3](docs/context/cvca.md#3-problems-and-opportunities) |
| Stakeholder requirement | `StR-nn` | StR-01 | [cvca.md §4](docs/context/cvca.md#4-stakeholder-requirements) |
| System requirement | `SyR-nn` | SyR-01 | [architecture.md §1](docs/architecture/architecture.md#1-system-requirements) |
| Architecture decision | `ADR-nnn` | ADR-004 | [adr/](docs/architecture/adr/) |
| Use case | `UC-nn` | UC-01 | [use-case-diagram.md §3](docs/use-case/use-case-diagram.md#3-use-case-inventory-w0-table-1) |
| Feature | `F-nn` | F-01 | [w0-scope.md Table 2](docs/function-list/w0-scope.md#table-2-feature-list) |
| Business rule | `BR-nn` | BR-12 | [w0-scope.md](docs/function-list/w0-scope.md#business-rules) |
| Function (L2) | `FR-<feature>-<nn>` | FR-02-23 | [W1](docs/function-list/w1-function-list.md) |
| Work item (L3) | `FR-<feature>-<nn>-FE` / `-BE` / `-INT` | FR-02-23-FE | [W1](docs/function-list/w1-function-list.md) |
| Sequence diagram | `SD-<UC-ID>` | SD-UC-01 | [use-case/](docs/use-case/) |
| Activity diagram | `AD-<UC-ID>` | AD-UC-10 | [activity/](docs/activity/) |
| Screen | `S-F<feature>-<nn>`; `S-F00-nn` is the shared sign-in (part of F-04) | S-F01-02 | [screen-list.md](docs/external-design/screen-list.md) |
| Modal | `M-F00-<nn>` (shared) or `M-<screen>-<nn>` | M-F02-03-01 | [screen-list.md](docs/external-design/screen-list.md#modals-and-overlays) |
| Screen rule | `SR-…`, local to one Screen Spec | SR-F03-07-004 | Screen Spec section 6 |
| Standard message | `MSG-nn` | MSG-04 | [ui-conventions.md §4](docs/external-design/ui/ui-conventions.md#4-messages) |
| Decision | `DEC-nn`, local to one file | DEC-01 | the "Decisions" section of that file |

IDs keep their upper-case form inside documents. File names are the same ID in lower case, joined by hyphens:
`AD-UC-10` is in `ad-uc-10.md`, `S-F01-02` in `screen-spec-s-f01-02.md` and `img/s-f01-02/`. An ID is
never reused or renumbered; a removed item is marked instead (FR-01-08 "not used", S-F03-04 and S-F03-05 retired,
StR-22, StR-23, SyR-13 and SyR-14 retired). Decision IDs `DEC-nn` follow the same rule inside their file.

The chain that every change must keep intact:

```text
StR -> SyR -> UC -> F -> FR (EARS) -> AD (cites FR on each system action) -> S (cites UC and FR)
```

Stakeholder names and feature IDs are in the **From** and **Feature** columns of
[architecture.md §1](docs/architecture/architecture.md#1-system-requirements). Delivery functions FR-04-13 and
FR-04-14 have no stakeholder requirement.

## 5. How to do common tasks

**Before any task:** read this README, [AGENTS.md](AGENTS.md), [project-brief.md](docs/project/project-brief.md),
then the owning files of the facts the task touches (section 3).

**Change or add a function.** Edit [W1](docs/function-list/w1-function-list.md) (ID, EARS criterion, source trace,
work items and their sizes), then [W4](docs/function-list/w4-priorities.md) if the priority changes (rule and
justification), and add the decision row to the "Decisions" section of W1 (or of W4 for a priority) in the same
change. Then update every AD, SD and Screen Spec that cites the
FR. W2, W5 and W6 are recomputed by the cost owner; an AI agent tells the user they need it and does not do it.

**Add a use case.** Add it to [use-case-diagram.md](docs/use-case/use-case-diagram.md) (diagram, actors, inventory
with its feature), then its functions in W1, then its activity and sequence diagrams and a row in
[activity-index.md](docs/activity/activity-index.md), then its place in
[usage-flow.md](docs/external-design/usage-flow.md).

**Add or change a screen.** Add the row to [screen-list.md](docs/external-design/screen-list.md), the node and arrows
to [screen-transition.md](docs/external-design/screen-transition.md), the screen to the matching usage-flow step, and
the Screen ID to section 5 "Screens touched" of each AD it serves. Draw it in its HTML file in
[screens/src/](docs/external-design/screens/src/) with the classes of [ui-tokens.css](docs/external-design/ui/ui-tokens.css)
and [ui-components.html](docs/external-design/ui/ui-components.html), one `<section data-state="…">` per
state. Write the Screen Spec with [screen-spec-s-f01-02.md](docs/external-design/screens/specs/screen-spec-s-f01-02.md)
as the model, and the notes with the same numbered elements. List the images to export
([ui-conventions.md](docs/external-design/ui/ui-conventions.md) section 8).

**Change wording on a screen.** Change it in [ui-conventions.md](docs/external-design/ui/ui-conventions.md) section 4 if
it is a standard message, then in the spec, the notes and the HTML; re-export the images.

**Change a decision.** Add a new `DEC-nn` row to the "Decisions" section of the file that owns the fact and mark the
old row "Superseded by DEC-nn"; then change the documents that state the fact. An architecture decision is changed
by a new ADR that supersedes the old one. Never change a requirement without that row.

**Build a screen (DBIZ3).** Read in this order: the Screen Spec, the FRs in its section 7, the BRs its rules cite, the
AD whose actions it covers, [ui-conventions.md](docs/external-design/ui/ui-conventions.md), then the HTML source and the
images. Build every state in section 4. The acceptance tests are the EARS criteria of the FRs and the branches in
section 3 of the AD. Build Must and Should first; Could only in the order of
[W4](docs/function-list/w4-priorities.md#decisions).

**Check traceability.** Report five lists, with file and ID, and write "none" when a list is empty. Do not change
files while checking.

- A. FRs with a user-visible effect that no Screen Spec lists in section 7.
- B. Screens or elements that serve no FR.
- C. Actor actions in an AD with no Screen ID in its section 5.
- D. "Goes to" targets in a Screen Spec that are not in the transition diagram.
- E. Usage-flow steps with no screen, screens in no usage-flow step, usage-flow arrows with no path in the transition
  diagram.

Checks of this group on top of A–E: every number on a `-numbered` image matches a row of the spec's element table
and of the notes, with the same name and component type; every component type is one of
[ui-conventions.md](docs/external-design/ui/ui-conventions.md) section 3; every link in the repository resolves.

## 6. Notation

- Diagrams are Mermaid code blocks inside the `.md` files. The activity diagrams use `swimlane-beta`, which needs
  Mermaid 11.16 or later (checked with 12.3.0 in Chrome); if a block does not render, paste it into
  [mermaid.live](https://mermaid.live).
- Mermaid has no use case diagram type, so the Use Case Diagram is drawn as a flowchart; so are the CVCA and the
  Context Diagram.
- Documents are in English. Interface text is in Vietnamese with full diacritics; there is no language switch. Text on a screen is quoted as «…».
- Dates `dd/MM/yyyy`, times `HH:mm` (24-hour); numbers on screens use Vietnamese separators (`1.250`)
  ([ui-conventions.md](docs/external-design/ui/ui-conventions.md) section 2).
- Effort is in person-hours (p-h). Work-item sizes are S = 4, M = 8, L = 16 base hours (W1). Money is in VND. The
  benefit figures in W6 are team estimates.
- A mockup opens directly in a browser. Add `#<state>` to the URL to show one state and `#<state>-numbered` to show
  its numbers, for example `s-f02-01.html#empty-numbered`.

## 7. State of this project

The package is complete in structure. A few things are left open on purpose; an agent must not treat them as decided.

- **Technology is chosen at the start of DBIZ3
  ([ADR-009](docs/architecture/adr/adr-009-technology-choices-deferred-to-dbiz3.md)):** programming language and
  framework, database, hosting (with the test and deploy tool of FR-04-13 and FR-04-14), AI model, which email
  delivery provider sends the reader OTP, and how data is read from the Library Internal System
  ([ADR-006](docs/architecture/adr/adr-006-read-only-library-integration-and-daily-sync.md)).
- **Release 1 is Must + Should ([W4](docs/function-list/w4-priorities.md#decisions)).** Could functions are fully
  designed and are built only if hours remain, in the order UC-13, UC-14, UC-08, UC-09.
- **Every document is Reviewed by Chi.** [ui-conventions.md](docs/external-design/ui/ui-conventions.md) reaches v1.0
  after every PNG has been re-exported from its HTML.
- **Benefit estimates** in W6 are to be checked with the library after one semester of use.
- Every open question in the AD files, specs and notes is answered in the "Decisions" section of the file that owns
  the fact; none is open.

How this repository differs from the teacher's map:

- **File names are lower case**: `ad-uc-01.md`, `sd-uc-01.md`, `adr-001-one-web-app.md`,
  `screen-spec-s-f01-02.md`, where the example writes `AD-UC-01.md`. IDs inside documents stay upper case.
- **The screens folder is split** into `specs/`, `notes/`, `src/` and `img/<screen-id>/`: 15 screens and 5 modals have
  up to about 20 images each. `src/` keeps the HTML from which every image is exported; `notes/` lists the
  numbered elements of each drawn state.
- **Decisions sections.** Each file that owns a decided fact ends with a "Decisions" section of `DEC-nn` rows;
  architecture decisions are ADRs. Body text states the result and does not cite the `DEC-nn` IDs.
- **The use case inventory (W0 Table 1)** is section 3 of
  [use-case-diagram.md](docs/use-case/use-case-diagram.md); [w0-scope.md](docs/function-list/w0-scope.md) links to it.
  As in the example, there is no W3 file.
- **The AI rules live in [AGENTS.md](AGENTS.md)**, with a short version in section 1. The rule that agents do not
  read W2, W5 and W6 is the group's own; the example has no such rule.
- The architecture folder is included.

### Workbook labels

Until 23/11/2026 the FRs and costs lived in an Excel workbook, now frozen at commit
[cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/tree/cd61897/%5BDBIZ%202%5D%20GROUP%20H).
Older text cites its sheets. They now mean:

| Label in older text | Now in |
|---|---|
| W0 Table 1 (use case inventory) | [use-case-diagram.md §3](docs/use-case/use-case-diagram.md#3-use-case-inventory-w0-table-1) |
| W0 Tables 2, 3, 4, business rules | [w0-scope.md](docs/function-list/w0-scope.md) |
| W1_FunctionList | [w1-function-list.md](docs/function-list/w1-function-list.md) |
| W4_Prioritization | [w4-priorities.md](docs/function-list/w4-priorities.md) |
| Parameters, W2_Costing, W2_Rollup | [w2-cost.md](docs/function-list/w2-cost.md) |
| W5_Handover (scenarios, open questions) | [w5-handover.md](docs/function-list/w5-handover.md) |
| W6 (cash flow) | [w6-cash-flow.md](docs/function-list/w6-cash-flow.md) |

## 8. Reading order for people

| Step | Lesson | File | What it shows |
|---|---|---|---|
| 1 | L1-L2 | [project-brief.md](docs/project/project-brief.md) | Client, problem, goal, team roles, milestones |
| 2 | L3 | [cvca.md](docs/context/cvca.md) | Stakeholders, money and information flows, problems, stakeholder requirements |
| 3 | L3 | [context-diagram.md](docs/context/context-diagram.md) | The product as a black box and the entities around it |
| 4 | L4 | [use-case-diagram.md](docs/use-case/use-case-diagram.md) | Who wants the product to do what; list of sequence diagrams |
| 5 | L4 | [sd-uc-01.md](docs/use-case/sd-uc-01.md) … [sd-uc-15.md](docs/use-case/sd-uc-15.md) | How the parts of the product talk for one use case |
| 6 | L4 | [architecture.md](docs/architecture/architecture.md) and [adr/](docs/architecture/adr/) | System requirements, functional and physical design, decisions |
| 7 | L5 | [w0-scope.md](docs/function-list/w0-scope.md) | Features, Won't have, data, business rules |
| 8 | L5 | [w1-function-list.md](docs/function-list/w1-function-list.md) | Every function with its EARS criterion, split into work items |
| 9 | L5 | [w2-cost.md](docs/function-list/w2-cost.md), [w4-priorities.md](docs/function-list/w4-priorities.md), [w5-handover.md](docs/function-list/w5-handover.md) | Cost, priorities, threshold checks, three scenarios |
| 10 | L6 | [w6-cash-flow.md](docs/function-list/w6-cash-flow.md) | Cash flow, NPV, IRR, payback for the three scenarios |
| 11 | L7 | [activity-index.md](docs/activity/activity-index.md), [ad-uc-01.md](docs/activity/ad-uc-01.md) … [ad-uc-15.md](docs/activity/ad-uc-15.md) | Inputs check against L3-L4, then activity diagrams |
| 12 | L8 | [usage-flow.md](docs/external-design/usage-flow.md) | One usage flow per actor, linked to activity diagrams and screens |
| 13 | L8 | [screen-list.md](docs/external-design/screen-list.md), [screen-transition.md](docs/external-design/screen-transition.md), [ui-conventions.md](docs/external-design/ui/ui-conventions.md) | Screens, how users move, shared conventions and design tokens |
| 14 | L8 | [screens/specs/](docs/external-design/screens/specs/), for example [screen-spec-s-f01-02.md](docs/external-design/screens/specs/screen-spec-s-f01-02.md) | One Screen Spec per screen: one image per state, numbered images |
| all | all | The "Decisions" section at the end of each owning file, and [adr/](docs/architecture/adr/) | Why something was decided |
| all | all | [ai-log.md](docs/project/ai-log.md) | Where AI suggested something wrong, and what the team did |
