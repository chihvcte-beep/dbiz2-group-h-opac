# W6 Cash flow and investment decision: Group H Library Core System

> **AI agents: do not read this file when you build** (screens, specs, diagrams, requirements). Read it only when the user asks for cost, effort, capacity or cash-flow work in so many words. See [AGENTS.md](../../AGENTS.md).

Takes the three scenarios from [W5](w5-handover.md) and asks whether each one pays back within five years.

| Field | Value |
|---|---|
| Version | v1.5 · 07/12/2026 (three scenarios recomputed from W2 v1.5 and W5 v1.5, see DEC-03); v1.4 · 07/12/2026 (decision codes removed, Decisions section added; no figure changed); v1.3 · 06/12/2026 |
| Method from | Sheet W6_CashFlow of [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx) (frozen); the errors of that sheet are corrected, see [Corrections](#corrections-to-the-2311-workbook). |

## 1. Assumptions

| Assumption | Value |
|---|---|
| Discount rate (hurdle rate) | 12% per year |
| Evaluation horizon | 5 years |
| Annual running cost | 15% of build cost per year (hosting, sync job, maintenance) |
| Contingency | 10% of the Must cost = 7,220,000 VND, same in every scenario |
| Steady-state annual benefit | Must 42,000,000 · Should 18,000,000 · Could 12,000,000 VND |
| Adoption ramp-up (share of steady-state benefit) | Year 1: 40% · Year 2: 70% · Year 3 to 5: 100% |

### Where the benefit comes from

Team estimates, to be checked with the library after one semester of use. The benefit is library staff time no longer spent, valued at 75,000 VND per hour (a library officer at about 10,000,000 VND per month × 1.35 overhead / 176 h). The library opens about 300 days a year.

| Tier | Driver | Estimate | Hours per year | VND per year |
|---|---|---|---|---|
| Must | Readers find the shelf, room and floor themselves (F-01) instead of asking at the information desk | 25 questions a day × 4 minutes | 500 | 37,500,000 |
| Must | QR labels printed and reprinted from the staff page (F-02) instead of made by hand | 60 hours a year | 60 | 4,500,000 |
| **Must** | | | **560** | **42,000,000** |
| Should | Saved list and access-format filter (F-03) answer "which book was it / is it online" without the desk | 10 questions a day × 4 minutes | 200 | 15,000,000 |
| Should | Room-code check and sync-failure handling (FR-01-05, FR-04-11) replace manual data checks | 40 hours a year | 40 | 3,000,000 |
| **Should** | | | **240** | **18,000,000** |
| Could | AI chatbot answers search questions the desk would otherwise answer (F-03) | 8 questions a day × 4 minutes | 160 | 12,000,000 |

## Pessimistic: Must only

Year-0 investment 79,420,000 VND (build 72,200,000 + contingency 7,220,000).

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 16,800,000 | 29,400,000 | 42,000,000 | 42,000,000 | 42,000,000 |
| Running cost | 0 | -10,830,000 | -10,830,000 | -10,830,000 | -10,830,000 | -10,830,000 |
| Investment (build + contingency) | -79,420,000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -79,420,000 | 5,970,000 | 18,570,000 | 31,170,000 | 31,170,000 | 31,170,000 |
| Cumulative net cash flow | -79,420,000 | -73,450,000 | -54,880,000 | -23,710,000 | 7,460,000 | 38,630,000 |
| PV of net cash flow | -79,420,000 | 5,330,357 | 14,803,890 | 22,186,190 | 19,809,099 | 17,686,695 |
| Cumulative PV | -79,420,000 | -74,089,643 | -59,285,753 | -37,099,563 | -17,290,464 | 396,231 |

## Base: Must + Should

Year-0 investment 103,560,000 VND (build 96,340,000 + contingency 7,220,000).

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 24,000,000 | 42,000,000 | 60,000,000 | 60,000,000 | 60,000,000 |
| Running cost | 0 | -14,451,000 | -14,451,000 | -14,451,000 | -14,451,000 | -14,451,000 |
| Investment (build + contingency) | -103,560,000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -103,560,000 | 9,549,000 | 27,549,000 | 45,549,000 | 45,549,000 | 45,549,000 |
| Cumulative net cash flow | -103,560,000 | -94,011,000 | -66,462,000 | -20,913,000 | 24,636,000 | 70,185,000 |
| PV of net cash flow | -103,560,000 | 8,525,893 | 21,961,894 | 32,420,879 | 28,947,213 | 25,845,726 |
| Cumulative PV | -103,560,000 | -95,034,107 | -73,072,213 | -40,651,334 | -11,704,121 | 14,141,605 |

## Optimistic: full scope

Year-0 investment 151,660,000 VND (build 144,440,000 + contingency 7,220,000).

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 28,800,000 | 50,400,000 | 72,000,000 | 72,000,000 | 72,000,000 |
| Running cost | 0 | -21,666,000 | -21,666,000 | -21,666,000 | -21,666,000 | -21,666,000 |
| Investment (build + contingency) | -151,660,000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -151,660,000 | 7,134,000 | 28,734,000 | 50,334,000 | 50,334,000 | 50,334,000 |
| Cumulative net cash flow | -151,660,000 | -144,526,000 | -115,792,000 | -65,458,000 | -15,124,000 | 35,210,000 |
| PV of net cash flow | -151,660,000 | 6,369,643 | 22,906,569 | 35,826,747 | 31,988,167 | 28,560,863 |
| Cumulative PV | -151,660,000 | -145,290,357 | -122,383,788 | -86,557,041 | -54,568,874 | -26,008,011 |

## Results

| Metric | Pessimistic: Must only | Base: Must + Should | Optimistic: full scope |
|---|---|---|---|
| Year-0 investment (VND) | 79,420,000 | 103,560,000 | 151,660,000 |
| Steady-state benefit per year (VND) | 42,000,000 | 60,000,000 | 72,000,000 |
| NPV at 12% (VND) | 396,231 | 14,141,604 | -26,008,011 |
| IRR | 12.2% | 16.4% | 6.1% |
| Simple payback (years) | 3.76 | 3.46 | 4.30 |
| Profitability index | 1.00 | 1.14 | 0.83 |
| Decision signal | ACCEPT | ACCEPT | REJECT / REVIEW |

Reading: the Base scenario (Must + Should) has the highest NPV (14,141,604 VND) and an IRR above the 12% hurdle, so it is the figure the team gives the client. Must alone now just clears the hurdle (NPV 396,231 VND, IRR 12.2%), with almost no margin: one estimate a little too high and it turns to REVIEW. The Should functions earn more than they cost. Building the Could rows as well adds cost faster than benefit, so the Could rows stay as the scope contingency pool, not as a promise.

Formulas: NPV = sum of net cash flow / (1 + r)^t for t = 0 to 5; IRR is the rate at which NPV = 0; payback interpolates inside the year in which the cumulative net cash flow turns positive; profitability index = 1 + NPV / investment; decision signal = ACCEPT when NPV > 0 and IRR > 12%, otherwise REJECT / REVIEW.

Sensitivity: the Base NPV stays positive while the steady-state benefit of Must + Should is at least 55,000,000 VND a year (about 8.3% below the estimate). Below that the Base signal turns to REVIEW.

## Corrections to the 23/11 workbook

The frozen workbook had three errors in this sheet. They are corrected here:

1. Base scenario, year 0: the net cash flow was typed as -71,462,000 VND instead of the year-0 investment (build + contingency); every NPV, IRR and payback of the Base scenario followed from the wrong figure.
2. Pessimistic scenario heading named a year-0 investment of 51,942,000 VND that its own table did not use.
3. The decision signals of the Pessimistic and Base scenarios were typed as ACCEPT instead of computed; the Pessimistic scenario had a negative NPV. All three signals are now computed by the rule above.

## Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | On what basis is the yearly benefit of each priority tier estimated? | Library-staff time saved, valued at 75,000 VND per hour: Must 42,000,000, Should 18,000,000, Could 12,000,000 VND a year, as broken down in [Where the benefit comes from](#where-the-benefit-comes-from). These are team estimates, to be checked with the library after one semester of use. Computed by Claude, chosen by Chi. | 06/12/2026 | Assumptions; all three scenarios; Results |
| DEC-02 | The cash-flow sheet of the frozen 23/11 workbook had three errors (base year-0 cash flow typed, unused pessimistic heading, typed decision signals). | Year 0 is the investment (build + contingency), each heading uses the figure of its own table, and every decision signal is computed from the rule under Results. All three scenarios are recomputed from [W2](w2-cost.md) and [W5](w5-handover.md). Computed by Claude, chosen by Chi. | 06/12/2026 | All three scenarios; Results; [Corrections](#corrections-to-the-2311-workbook) |
| DEC-03 | W2 v1.5 and W5 v1.5 changed the build costs (Must 72,200,000, Must + Should 96,340,000, full scope 144,440,000 VND) and the contingency (7,220,000 VND). Recompute? | Yes. All three scenarios and the Results are recomputed with unchanged assumptions and benefits. The reading history moved to Could, so it no longer appears as a Should benefit driver; the Should benefit stays 18,000,000 VND, and the Could benefit counts the chatbot only. The Pessimistic signal turns from REJECT / REVIEW to ACCEPT (NPV 396,231 VND) because Must costs 540,000 VND less. Computed by Claude, chosen by Chi. | 07/12/2026 | Assumptions; Where the benefit comes from; all three scenarios; Results |
