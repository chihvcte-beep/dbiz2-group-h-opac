# W6 Cash flow and investment decision: Group H Library Core System

> **AI agents: do not read this file when you build** (screens, specs, diagrams, requirements). Read it only when the user asks for cost, effort, capacity or cash-flow work in so many words. See [AGENTS.md](../../AGENTS.md).

Takes the three scenarios from [W5](w5-handover.md) and asks whether each one pays back within five years.

| Field | Value |
|---|---|
| Version | v1.4 · 07/12/2026 (decision codes removed, Decisions section added; no figure changed); v1.3 · 06/12/2026 |
| Method from | Sheet W6_CashFlow of [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx) (frozen); the errors of that sheet are corrected, see [Corrections](#corrections-to-the-2311-workbook). |

## 1. Assumptions

| Assumption | Value |
|---|---|
| Discount rate (hurdle rate) | 12% per year |
| Evaluation horizon | 5 years |
| Annual running cost | 15% of build cost per year (hosting, sync job, maintenance) |
| Contingency | 10% of the Must cost = 7,274,000 VND, same in every scenario |
| Steady-state annual benefit | Must 42,000,000 · Should 18,000,000 · Could 12,000,000 VND |
| Adoption ramp-up (share of steady-state benefit) | Year 1: 40% · Year 2: 70% · Year 3 to 5: 100% |

### Where the benefit comes from

Team estimates, to be checked with the library after one semester of use. The benefit is library staff time no longer spent, valued at 75,000 VND per hour (a library officer at about 10,000,000 VND per month × 1.35 overhead / 176 h). The library opens about 300 days a year.

| Tier | Driver | Estimate | Hours per year | VND per year |
|---|---|---|---|---|
| Must | Readers find the shelf, room and floor themselves (F-01) instead of asking at the information desk | 25 questions a day × 4 minutes | 500 | 37,500,000 |
| Must | QR labels printed and reprinted from the staff page (F-02) instead of made by hand | 60 hours a year | 60 | 4,500,000 |
| **Must** | | | **560** | **42,000,000** |
| Should | Saved list, reading history and access-format filter (F-03) answer "which book was it / is it online" without the desk | 10 questions a day × 4 minutes | 200 | 15,000,000 |
| Should | Room-code check and sync-failure handling (FR-01-05, FR-04-11) replace manual data checks | 40 hours a year | 40 | 3,000,000 |
| **Should** | | | **240** | **18,000,000** |
| Could | AI chatbot answers search questions the desk would otherwise answer (F-03) | 8 questions a day × 4 minutes | 160 | 12,000,000 |

## Pessimistic: Must only

Year-0 investment 80,014,000 VND (build 72,740,000 + contingency 7,274,000).

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 16,800,000 | 29,400,000 | 42,000,000 | 42,000,000 | 42,000,000 |
| Running cost | 0 | -10,911,000 | -10,911,000 | -10,911,000 | -10,911,000 | -10,911,000 |
| Investment (build + contingency) | -80,014,000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -80,014,000 | 5,889,000 | 18,489,000 | 31,089,000 | 31,089,000 | 31,089,000 |
| Cumulative net cash flow | -80,014,000 | -74,125,000 | -55,636,000 | -24,547,000 | 6,542,000 | 37,631,000 |
| PV of net cash flow | -80,014,000 | 5,258,036 | 14,739,318 | 22,128,536 | 19,757,622 | 17,640,734 |
| Cumulative PV | -80,014,000 | -74,755,964 | -60,016,646 | -37,888,110 | -18,130,488 | -489,754 |

## Base: Must + Should

Year-0 investment 103,354,000 VND (build 96,080,000 + contingency 7,274,000).

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 24,000,000 | 42,000,000 | 60,000,000 | 60,000,000 | 60,000,000 |
| Running cost | 0 | -14,412,000 | -14,412,000 | -14,412,000 | -14,412,000 | -14,412,000 |
| Investment (build + contingency) | -103,354,000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -103,354,000 | 9,588,000 | 27,588,000 | 45,588,000 | 45,588,000 | 45,588,000 |
| Cumulative net cash flow | -103,354,000 | -93,766,000 | -66,178,000 | -20,590,000 | 24,998,000 | 70,586,000 |
| PV of net cash flow | -103,354,000 | 8,560,714 | 21,992,985 | 32,448,638 | 28,971,998 | 25,867,855 |
| Cumulative PV | -103,354,000 | -94,793,286 | -72,800,301 | -40,351,663 | -11,379,665 | 14,488,190 |

## Optimistic: full scope

Year-0 investment 149,494,000 VND (build 142,220,000 + contingency 7,274,000).

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 28,800,000 | 50,400,000 | 72,000,000 | 72,000,000 | 72,000,000 |
| Running cost | 0 | -21,333,000 | -21,333,000 | -21,333,000 | -21,333,000 | -21,333,000 |
| Investment (build + contingency) | -149,494,000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -149,494,000 | 7,467,000 | 29,067,000 | 50,667,000 | 50,667,000 | 50,667,000 |
| Cumulative net cash flow | -149,494,000 | -142,027,000 | -112,960,000 | -62,293,000 | -11,626,000 | 39,041,000 |
| PV of net cash flow | -149,494,000 | 6,666,964 | 23,172,034 | 36,063,770 | 32,199,794 | 28,749,816 |
| Cumulative PV | -149,494,000 | -142,827,036 | -119,655,002 | -83,591,232 | -51,391,438 | -22,641,622 |

## Results

| Metric | Pessimistic: Must only | Base: Must + Should | Optimistic: full scope |
|---|---|---|---|
| Year-0 investment (VND) | 80,014,000 | 103,354,000 | 149,494,000 |
| Steady-state benefit per year (VND) | 42,000,000 | 60,000,000 | 72,000,000 |
| NPV at 12% (VND) | -489,756 | 14,488,191 | -22,641,620 |
| IRR | 11.8% | 16.5% | 6.8% |
| Simple payback (years) | 3.79 | 3.45 | 4.23 |
| Profitability index | 0.99 | 1.14 | 0.85 |
| Decision signal | REJECT / REVIEW | ACCEPT | REJECT / REVIEW |

Reading: the Base scenario (Must + Should) is the only one with a positive NPV (14,488,191 VND) and an IRR above the 12% hurdle, so it is the figure the team gives the client. Must alone falls just short (NPV -489,756 VND): the Should functions earn more than they cost. Building the Could rows as well adds cost faster than benefit, so the Could rows stay as the scope contingency pool, not as a promise.

Formulas: NPV = sum of net cash flow / (1 + r)^t for t = 0 to 5; IRR is the rate at which NPV = 0; payback interpolates inside the year in which the cumulative net cash flow turns positive; profitability index = 1 + NPV / investment; decision signal = ACCEPT when NPV > 0 and IRR > 12%, otherwise REJECT / REVIEW.

Sensitivity: the Base NPV stays positive while the steady-state benefit of Must + Should is at least 54,880,000 VND a year (about 8.5% below the estimate). Below that the Base signal turns to REVIEW.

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
