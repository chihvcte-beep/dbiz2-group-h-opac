# W5 Baseline and handover: Group H Library Core System

> **AI agents: do not read this file when you build** (screens, specs, diagrams, requirements). Read it only when the user asks for cost, effort, capacity or cash-flow work in so many words. See [AGENTS.md](../../AGENTS.md).

The baseline every later document and DBIZ3 refer to: three scenarios, the assumptions behind them, the first tasks of DBIZ3 and the questions put to the client.

| Field | Value |
|---|---|
| Version | v1.5 · 07/12/2026 (scenarios, contingency and task seed follow W2 v1.5, see DEC-03); v1.4 · 07/12/2026 (decision codes removed, question 4 follows ADR-006, Decisions section added; no figure changed); v1.3 · 06/12/2026 |
| Method from | Sheet W5_Handover of [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx) (frozen). |

## 1. Three scenarios

The three MoSCoW tiers are the three scenarios; no invented plus or minus 20%.

| Scenario | Person-hours | Cost (VND) | Role in the cash-flow analysis (W6) |
|---|---|---|---|
| Pessimistic: Must only | 266 | 72,200,000 | Lowest investment, lowest benefit |
| Base: Must + Should | 357.8 | 96,340,000 | The client figure; base cash flow |
| Optimistic: full scope | 534.8 | 144,440,000 | If the Could pool is never consumed |

## 2. Assumptions

| Assumption | Value | Source |
|---|---|---|
| Junior / Senior / Expert rate | 200,000 / 300,000 / 400,000 VND per hour | Class Parameters (ITviec 2025-26 salary report) |
| AI leverage FE / BE / INT | 0.35 / 0.7 / 1.0 | Class Parameters, recalibrated each cohort |
| Verification factor precise / vague | 0.15 / 0.4 | Class Parameters |
| Hours per function point (cross-check only) | 3 | Class Parameters |
| Team capacity | 360 person-hours (6 people × 12 weeks × 5 h) | Class Parameters |
| Money contingency on the Must set | 10% = 7,220,000 VND | Covers estimation error only. No extra 20% on top of the Could pool: that would count the same buffer twice. |
| Sizes of the six L3 rows added on 03/12/2026 | FR-03-26-FE/BE, FR-04-22-FE/BE, FR-04-23-BE/INT: all S | Team estimate, 06/12/2026 ([W2 Decisions](w2-cost.md#decisions)) |
| Sizes of the three L3 rows added on 07/12/2026 | FR-04-24-FE: M · FR-04-25-FE/BE: S | Team estimate, 07/12/2026 ([W1](w1-function-list.md#fr-04-24), [W2 Decisions](w2-cost.md#decisions)) |

## 3. tasks.md seed (effective priority Must)

Risk order: 1 = INT (external systems), 2 = BE, 3 = FE. DBIZ3 starts with the riskiest rows.

| # | L3 ID | Layer | Person-hours | Risk order |
|---|---|---|---|---|
| 1 | FR-04-01-INT | INT | 9.2 | 1 |
| 2 | FR-04-04-INT | INT | 9.2 | 1 |
| 3 | FR-04-07-INT | INT | 9.2 | 1 |
| 4 | FR-04-09-INT | INT | 18.4 | 1 |
| 5 | FR-04-23-INT | INT | 4.6 | 1 |
| 6 | FR-01-01-BE | BE | 3.4 | 2 |
| 7 | FR-01-02-BE | BE | 3.4 | 2 |
| 8 | FR-01-07-BE | BE | 3.4 | 2 |
| 9 | FR-01-11-BE | BE | 3.4 | 2 |
| 10 | FR-02-01-BE | BE | 3.4 | 2 |
| 11 | FR-02-02-BE | BE | 3.4 | 2 |
| 12 | FR-02-05-BE | BE | 3.4 | 2 |
| 13 | FR-02-07-BE | BE | 6.8 | 2 |
| 14 | FR-02-08-BE | BE | 6.8 | 2 |
| 15 | FR-02-11-BE | BE | 3.4 | 2 |
| 16 | FR-02-13-BE | BE | 3.4 | 2 |
| 17 | FR-02-16-BE | BE | 3.4 | 2 |
| 18 | FR-02-18-BE | BE | 3.4 | 2 |
| 19 | FR-02-23-BE | BE | 3.4 | 2 |
| 20 | FR-04-01-BE | BE | 6.8 | 2 |
| 21 | FR-04-04-BE | BE | 6.8 | 2 |
| 22 | FR-04-07-BE | BE | 6.8 | 2 |
| 23 | FR-04-08-BE | BE | 6.8 | 2 |
| 24 | FR-04-12-BE | BE | 6.8 | 2 |
| 25 | FR-04-13-BE | BE | 13.6 | 2 |
| 26 | FR-04-14-BE | BE | 13.6 | 2 |
| 27 | FR-04-16-BE | BE | 3.4 | 2 |
| 28 | FR-04-17-BE | BE | 3.4 | 2 |
| 29 | FR-04-18-BE | BE | 3.4 | 2 |
| 30 | FR-04-20-BE | BE | 3.4 | 2 |
| 31 | FR-04-22-BE | BE | 3.4 | 2 |
| 32 | FR-04-23-BE | BE | 3.4 | 2 |
| 33 | FR-04-25-BE | BE | 3.4 | 2 |
| 34 | FR-01-01-FE | FE | 2 | 3 |
| 35 | FR-01-02-FE | FE | 8 | 3 |
| 36 | FR-01-04-FE | FE | 8 | 3 |
| 37 | FR-01-06-FE | FE | 2 | 3 |
| 38 | FR-01-07-FE | FE | 2 | 3 |
| 39 | FR-01-10-FE | FE | 2 | 3 |
| 40 | FR-01-11-FE | FE | 2 | 3 |
| 41 | FR-02-01-FE | FE | 2 | 3 |
| 42 | FR-02-02-FE | FE | 4 | 3 |
| 43 | FR-02-05-FE | FE | 2 | 3 |
| 44 | FR-02-08-FE | FE | 4 | 3 |
| 45 | FR-02-11-FE | FE | 2 | 3 |
| 46 | FR-02-12-FE | FE | 2 | 3 |
| 47 | FR-02-15-FE | FE | 2 | 3 |
| 48 | FR-02-16-FE | FE | 2 | 3 |
| 49 | FR-02-17-FE | FE | 2 | 3 |
| 50 | FR-02-18-FE | FE | 2 | 3 |
| 51 | FR-02-23-FE | FE | 4 | 3 |
| 52 | FR-04-01-FE | FE | 4 | 3 |
| 53 | FR-04-07-FE | FE | 2 | 3 |
| 54 | FR-04-16-FE | FE | 2 | 3 |
| 55 | FR-04-17-FE | FE | 2 | 3 |
| 56 | FR-04-18-FE | FE | 2 | 3 |
| 57 | FR-04-20-FE | FE | 2 | 3 |
| 58 | FR-04-22-FE | FE | 2 | 3 |
| 59 | FR-04-24-FE | FE | 4 | 3 |
| 60 | FR-04-25-FE | FE | 2 | 3 |

60 rows, 266 p-h. Integrations come first: the unknowns are touched early, not at the end.

## 4. Open questions

Every question raised during the analysis, with its answer. None is open.

| # | Question | Blocking? | Feature | Default applied |
|---|---|---|---|---|
| 1 | Resolved 23/11/2026: the platform records the event when a reader selects an online book in its own results («Mở trên OPAC»); what the reader then reads or downloads on the existing OPAC is not seen. | No | F-03 | FR-03-02 and FR-03-13 record the selection, not the download |
| 2 | Resolved 23/11/2026: the internal library system holds the access format (online, physical or both) of every book. | No | F-03 | FR-03-12 filters on the synced access format |
| 3 | Resolved 23/11/2026: library staff tell the team when a room is added, renamed or removed. | No | F-01 | Library staff report room changes; FR-01-05 checks the codes after each sync |
| 4 | Resolved 07/12/2026: the team, not library staff, checks errors and availability by hand after release ([W0 Table 3](w0-scope.md#table-3-wont-have), [ADR-006](../architecture/adr/adr-006-read-only-library-integration-and-daily-sync.md)); no uptime report is needed in release 1. | No | F-04 | The team checks the system by hand in release 1; FR-04-15 stays Won't |
| 5 | Resolved 03/12/2026: the anonymous read log needs no privacy notice, because it holds no reader identity; the product deletes no entries and the library applies its own record-keeping policy. | No | F-03 | FR-03-13 stores only the book ID and the time |
| 6 | Resolved 23/11/2026 ([W2 Decisions](w2-cost.md#decisions)): the 360 h team capacity covers Must + Should; the Could pool is optional. | No | All | Must + Should = 357.8 p-h, within 360 p-h |

## Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Answers from the library to questions 2, 3 and 4. | (a) The internal system holds the access format of every book. (b) The library agrees to the new links on its existing OPAC pages. (c) Library staff tell the team when a room is added, renamed or removed. (d) Library staff watch errors and availability after release: superseded by DEC-02. Reported by Chi. | 23/11/2026 | Questions 2, 3, 4; FR-03-12, FR-01-05, FR-04-15 |
| DEC-02 | Part (d) of DEC-01 said library staff watch errors and availability, while W0 Table 3 and ADR-006 say the team checks the system by hand. Who checks? | The team, as [W0 Table 3](w0-scope.md#table-3-wont-have) and [ADR-006](../architecture/adr/adr-006-read-only-library-integration-and-daily-sync.md) state. Decided by Chi. | 07/12/2026 | Question 4; FR-04-15 |
| DEC-03 | W2 v1.5 recomputed the figures after the priority changes of 07/12/2026 ([W4 Decisions](w4-priorities.md#decisions)) and the new Must functions FR-04-24 and FR-04-25. Follow? | Yes. The three scenarios, the 10% money contingency and question 6 take the W2 v1.5 figures. The task seed lists the effective-priority Must rows again: FR-04-10-INT leaves it (now Could), FR-04-24-FE, FR-04-25-FE and FR-04-25-BE join it. Computed by Claude, chosen by Chi. | 07/12/2026 | Sections 1, 2 and 3; question 6 |
