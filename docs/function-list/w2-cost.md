# W2 Costing and roll-up: Group H Library Core System

> **AI agents: do not read this file when you build** (screens, specs, diagrams, requirements). Read it only when the user asks for cost, effort, capacity or cash-flow work in so many words. See [AGENTS.md](../../AGENTS.md).

Fully derived from [W1](w1-function-list.md) (size, layer, EARS precision, hidden work of every L3 row), the effective priorities in [W4](w4-priorities.md) and the class Parameters. Nothing here is typed by hand except the parameters.

| Field | Value |
|---|---|
| Version | v1.5 · 07/12/2026 (priority changes of W4 DEC-06 and the new FR-04-24 and FR-04-25: every table recomputed, see DEC-04); v1.4 · 07/12/2026 (decision codes removed, Decisions section added; no figure changed); v1.3 · 06/12/2026 |
| Method from | Sheets Parameters, W2_Costing and W2_Rollup of [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx) (frozen). Recomputed for the 86 L2 / 145 L3 rows of W1 v1.6. |
| Money | VND. Hours are person-hours (p-h) unless written "base h". |

## Parameters

| Parameter | Value |
|---|---|
| Size to base hours | S = 4 · M = 8 · L = 16 (one L3 row at most 16 h) |
| AI leverage factor and band | FE 0.35, Junior · BE 0.70, Senior · INT 1.0, Senior |
| Hourly rate | Junior 200,000 · Senior 300,000 · Expert 400,000 VND (ITviec 2025-26 median × 1.35 overhead / 176 h) |
| Verification factor | 0.15 when the EARS criterion is precise · 0.40 when it is vague |
| Function point weights | EI 4 · EO 5 · EQ 4 · ILF 10 · EIF 7 · NC 0 · 3 h per unadjusted FP (cross-check only) |
| Team capacity | 360 p-h (6 people × 12 weeks × 5 h) |
| Thresholds | Must ≤ 60% of in-scope effort · Could target 20% · hidden work ≥ 10% · features 3 to 6 · FP variance ≤ 30% |

Formulas: person-hours = base h × AI leverage + base h × verification factor; cost = person-hours × hourly rate of the band.

## Cost per L3 work item

Risk order (used by the W5 task seed): 1 = INT, 2 = BE, 3 = FE.

| L3 ID | Feature | Layer | Size | Base h | EARS precise? | AI-adj. h | Verif. h | Person-hours | Band | Cost (VND) | Effective priority |
|---|---|---|---|---|---|---|---|---|---|---|---|
| FR-01-01-FE | F-01 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-01-01-BE | F-01 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-01-02-FE | F-01 | FE | L | 16 | Yes | 5.6 | 2.4 | 8 | Junior | 1,600,000 | Must |
| FR-01-02-BE | F-01 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-01-03-FE | F-01 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Could |
| FR-01-03-BE | F-01 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-01-04-FE | F-01 | FE | L | 16 | Yes | 5.6 | 2.4 | 8 | Junior | 1,600,000 | Must |
| FR-01-05-BE | F-01 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Should |
| FR-01-06-FE | F-01 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-01-07-FE | F-01 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-01-07-BE | F-01 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-01-09-FE | F-01 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-01-10-FE | F-01 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-01-11-FE | F-01 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-01-11-BE | F-01 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-01-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-01-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-02-FE | F-02 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Must |
| FR-02-02-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-03-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-02-03-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-02-04-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-02-04-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-02-05-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-05-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-06-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-02-07-BE | F-02 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Must |
| FR-02-08-FE | F-02 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Must |
| FR-02-08-BE | F-02 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Must |
| FR-02-09-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-02-09-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-02-10-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-02-10-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-02-11-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-11-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-12-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-13-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-14-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-02-14-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-02-15-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-16-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-16-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-17-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-18-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-02-18-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-19-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-02-20-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-02-20-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-02-21-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-02-21-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-02-22-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-02-22-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-02-23-FE | F-02 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Must |
| FR-02-23-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-02-24-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-02-24-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-02-25-FE | F-02 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-02-25-BE | F-02 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-03-01-FE | F-03 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Could |
| FR-03-01-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-02-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-03-BE | F-03 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Could |
| FR-03-04-FE | F-03 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Could |
| FR-03-04-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-05-FE | F-03 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Could |
| FR-03-05-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-06-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-03-06-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-03-07-FE | F-03 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Should |
| FR-03-07-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-03-08-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-03-08-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-03-09-FE | F-03 | FE | M | 8 | No | 2.8 | 3.2 | 6 | Junior | 1,200,000 | Could |
| FR-03-09-BE | F-03 | BE | L | 16 | No | 11.2 | 6.4 | 17.6 | Senior | 5,280,000 | Could |
| FR-03-09-INT | F-03 | INT | M | 8 | No | 8 | 3.2 | 11.2 | Senior | 3,360,000 | Could |
| FR-03-10-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-11-FE | F-03 | FE | M | 8 | No | 2.8 | 3.2 | 6 | Junior | 1,200,000 | Could |
| FR-03-11-BE | F-03 | BE | L | 16 | No | 11.2 | 6.4 | 17.6 | Senior | 5,280,000 | Could |
| FR-03-12-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-03-12-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-03-13-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-14-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Won't |
| FR-03-14-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Won't |
| FR-03-15-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Won't |
| FR-03-15-BE | F-03 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Won't |
| FR-03-15-INT | F-03 | INT | M | 8 | Yes | 8 | 1.2 | 9.2 | Senior | 2,760,000 | Won't |
| FR-03-16-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-17-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-03-17-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-18-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-03-19-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-03-19-BE | F-03 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Could |
| FR-03-20-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-21-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-03-22-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Could |
| FR-03-22-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Could |
| FR-03-23-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-03-24-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-03-24-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-03-25-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-03-26-FE | F-03 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-03-26-BE | F-03 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-04-01-FE | F-04 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Must |
| FR-04-01-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Must |
| FR-04-01-INT | F-04 | INT | M | 8 | Yes | 8 | 1.2 | 9.2 | Senior | 2,760,000 | Must |
| FR-04-02-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Won't |
| FR-04-02-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Won't |
| FR-04-03-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Won't |
| FR-04-03-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Won't |
| FR-04-03-INT | F-04 | INT | M | 8 | Yes | 8 | 1.2 | 9.2 | Senior | 2,760,000 | Won't |
| FR-04-04-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Must |
| FR-04-04-INT | F-04 | INT | M | 8 | Yes | 8 | 1.2 | 9.2 | Senior | 2,760,000 | Must |
| FR-04-05-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Won't |
| FR-04-05-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Won't |
| FR-04-06-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Won't |
| FR-04-07-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-04-07-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Must |
| FR-04-07-INT | F-04 | INT | M | 8 | Yes | 8 | 1.2 | 9.2 | Senior | 2,760,000 | Must |
| FR-04-08-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Must |
| FR-04-09-INT | F-04 | INT | L | 16 | Yes | 16 | 2.4 | 18.4 | Senior | 5,520,000 | Must |
| FR-04-10-INT | F-04 | INT | M | 8 | Yes | 8 | 1.2 | 9.2 | Senior | 2,760,000 | Could |
| FR-04-11-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Should |
| FR-04-12-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Must |
| FR-04-13-BE | F-04 | BE | L | 16 | Yes | 11.2 | 2.4 | 13.6 | Senior | 4,080,000 | Must |
| FR-04-14-BE | F-04 | BE | L | 16 | Yes | 11.2 | 2.4 | 13.6 | Senior | 4,080,000 | Must |
| FR-04-15-BE | F-04 | BE | M | 8 | Yes | 5.6 | 1.2 | 6.8 | Senior | 2,040,000 | Won't |
| FR-04-16-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-04-16-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-04-17-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-04-17-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-04-18-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-04-18-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-04-19-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-04-19-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-04-20-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-04-20-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-04-21-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Should |
| FR-04-21-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Should |
| FR-04-22-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-04-22-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-04-23-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |
| FR-04-23-INT | F-04 | INT | S | 4 | Yes | 4 | 0.6 | 4.6 | Senior | 1,380,000 | Must |
| FR-04-24-FE | F-04 | FE | M | 8 | Yes | 2.8 | 1.2 | 4 | Junior | 800,000 | Must |
| FR-04-25-FE | F-04 | FE | S | 4 | Yes | 1.4 | 0.6 | 2 | Junior | 400,000 | Must |
| FR-04-25-BE | F-04 | BE | S | 4 | Yes | 2.8 | 0.6 | 3.4 | Senior | 1,020,000 | Must |

All 145 rows, Won't included: base 804 h · 604 p-h · 164,200,000 VND.

## Cost per L2 function

| FR | Name | Effective priority | Person-hours | Cost (VND) |
|---|---|---|---|---|
| [FR-01-01](w1-function-list.md#fr-01-01) | View book shelf location | Must | 5.4 | 1,420,000 |
| [FR-01-02](w1-function-list.md#fr-01-02) | Browse the digital library map | Must | 11.4 | 2,620,000 |
| [FR-01-03](w1-function-list.md#fr-01-03) | Show a book's room on the map | Could | 7.4 | 1,820,000 |
| [FR-01-04](w1-function-list.md#fr-01-04) | Prepare the digital floor plan | Must | 8 | 1,600,000 |
| [FR-01-05](w1-function-list.md#fr-01-05) | Check room codes against the internal system | Should | 6.8 | 2,040,000 |
| [FR-01-06](w1-function-list.md#fr-01-06) | Show that an online-only book has no shelf location | Must | 2 | 400,000 |
| [FR-01-07](w1-function-list.md#fr-01-07) | Handle a missing or inconsistent shelf location | Must | 5.4 | 1,420,000 |
| [FR-01-09](w1-function-list.md#fr-01-09) | Handle a room not found on the floor plan | Could | 2 | 400,000 |
| [FR-01-10](w1-function-list.md#fr-01-10) | Handle an unavailable floor plan | Must | 2 | 400,000 |
| [FR-01-11](w1-function-list.md#fr-01-11) | Select a reading room on the map | Must | 5.4 | 1,420,000 |
| [FR-02-01](w1-function-list.md#fr-02-01) | Write a book review | Must | 5.4 | 1,420,000 |
| [FR-02-02](w1-function-list.md#fr-02-02) | View book reviews | Must | 7.4 | 1,820,000 |
| [FR-02-03](w1-function-list.md#fr-02-03) | Edit own review | Could | 5.4 | 1,420,000 |
| [FR-02-04](w1-function-list.md#fr-02-04) | Delete own review | Could | 5.4 | 1,420,000 |
| [FR-02-05](w1-function-list.md#fr-02-05) | Open book information and reviews via QR code | Must | 5.4 | 1,420,000 |
| [FR-02-06](w1-function-list.md#fr-02-06) | Count QR code scans | Could | 3.4 | 1,020,000 |
| [FR-02-07](w1-function-list.md#fr-02-07) | Generate QR codes for new physical books | Must | 6.8 | 2,040,000 |
| [FR-02-08](w1-function-list.md#fr-02-08) | Print QR code labels | Must | 10.8 | 2,840,000 |
| [FR-02-09](w1-function-list.md#fr-02-09) | Report a review that breaks the rules | Should | 5.4 | 1,420,000 |
| [FR-02-10](w1-function-list.md#fr-02-10) | Review and remove reported reviews | Should | 5.4 | 1,420,000 |
| [FR-02-11](w1-function-list.md#fr-02-11) | Reject invalid review actions | Must | 5.4 | 1,420,000 |
| [FR-02-12](w1-function-list.md#fr-02-12) | Confirm review changes | Must | 2 | 400,000 |
| [FR-02-13](w1-function-list.md#fr-02-13) | Hide removed reviews from the list | Must | 3.4 | 1,020,000 |
| [FR-02-14](w1-function-list.md#fr-02-14) | View the reported-reviews list | Should | 5.4 | 1,420,000 |
| [FR-02-15](w1-function-list.md#fr-02-15) | End a review request with nothing to show | Must | 2 | 400,000 |
| [FR-02-16](w1-function-list.md#fr-02-16) | Handle a QR code linked to no book | Must | 5.4 | 1,420,000 |
| [FR-02-17](w1-function-list.md#fr-02-17) | Require at least one book for label printing | Must | 2 | 400,000 |
| [FR-02-18](w1-function-list.md#fr-02-18) | Leave books without a QR code out of the label sheet | Must | 5.4 | 1,420,000 |
| [FR-02-19](w1-function-list.md#fr-02-19) | Show an empty reported-reviews list | Should | 2 | 400,000 |
| [FR-02-20](w1-function-list.md#fr-02-20) | Dismiss a report on a review that follows the rules | Should | 5.4 | 1,420,000 |
| [FR-02-21](w1-function-list.md#fr-02-21) | Reject a duplicate report | Could | 5.4 | 1,420,000 |
| [FR-02-22](w1-function-list.md#fr-02-22) | Post a review under the reader's name or anonymously | Could | 5.4 | 1,420,000 |
| [FR-02-23](w1-function-list.md#fr-02-23) | List physical books awaiting a QR label | Must | 7.4 | 1,820,000 |
| [FR-02-24](w1-function-list.md#fr-02-24) | Reject a report on the reader's own review | Could | 5.4 | 1,420,000 |
| [FR-02-25](w1-function-list.md#fr-02-25) | Reprint QR labels for labelled books | Should | 5.4 | 1,420,000 |
| [FR-03-01](w1-function-list.md#fr-03-01) | View reading history | Could | 7.4 | 1,820,000 |
| [FR-03-02](w1-function-list.md#fr-03-02) | Add a history entry when an online book is opened from this platform | Could | 3.4 | 1,020,000 |
| [FR-03-03](w1-function-list.md#fr-03-03) | Add history entries from borrowed physical books | Could | 6.8 | 2,040,000 |
| [FR-03-04](w1-function-list.md#fr-03-04) | Mark reading status and progress | Could | 7.4 | 1,820,000 |
| [FR-03-05](w1-function-list.md#fr-03-05) | Set reading preferences | Could | 7.4 | 1,820,000 |
| [FR-03-06](w1-function-list.md#fr-03-06) | Save a physical book to a personal list | Should | 5.4 | 1,420,000 |
| [FR-03-07](w1-function-list.md#fr-03-07) | View saved books with shelf locations | Should | 7.4 | 1,820,000 |
| [FR-03-08](w1-function-list.md#fr-03-08) | Remove a saved book | Should | 5.4 | 1,420,000 |
| [FR-03-09](w1-function-list.md#fr-03-09) | Search books by chatting with the AI chatbot | Could | 34.8 | 9,840,000 |
| [FR-03-10](w1-function-list.md#fr-03-10) | Save chatbot conversations per reader | Could | 3.4 | 1,020,000 |
| [FR-03-11](w1-function-list.md#fr-03-11) | Recommend books automatically | Could | 23.6 | 6,480,000 |
| [FR-03-12](w1-function-list.md#fr-03-12) | Filter books by access format | Should | 5.4 | 1,420,000 |
| [FR-03-13](w1-function-list.md#fr-03-13) | Log anonymous online-book reads | Could | 3.4 | 1,020,000 |
| [FR-03-14](w1-function-list.md#fr-03-14) | View access formats of a book | Won't | 5.4 | 1,420,000 |
| [FR-03-15](w1-function-list.md#fr-03-15) | Download the PDF of an online book | Won't | 18 | 5,200,000 |
| [FR-03-16](w1-function-list.md#fr-03-16) | Reply when the chatbot finds no books | Could | 3.4 | 1,020,000 |
| [FR-03-17](w1-function-list.md#fr-03-17) | Handle an unavailable AI service | Could | 5.4 | 1,420,000 |
| [FR-03-18](w1-function-list.md#fr-03-18) | Prompt sign-in before chatting | Could | 2 | 400,000 |
| [FR-03-19](w1-function-list.md#fr-03-19) | Recommend popular books when there is no reader data | Could | 8.8 | 2,440,000 |
| [FR-03-20](w1-function-list.md#fr-03-20) | Top up short recommendation lists | Could | 3.4 | 1,020,000 |
| [FR-03-21](w1-function-list.md#fr-03-21) | Prompt sign-in for recommendations | Could | 2 | 400,000 |
| [FR-03-22](w1-function-list.md#fr-03-22) | Reject invalid reading history or preference updates | Could | 5.4 | 1,420,000 |
| [FR-03-23](w1-function-list.md#fr-03-23) | Show no results for an access-format filter | Should | 2 | 400,000 |
| [FR-03-24](w1-function-list.md#fr-03-24) | Reject saving a book twice | Should | 5.4 | 1,420,000 |
| [FR-03-25](w1-function-list.md#fr-03-25) | Show an empty saved books list | Should | 2 | 400,000 |
| [FR-03-26](w1-function-list.md#fr-03-26) | Show a saved book that is no longer in the catalogue | Should | 5.4 | 1,420,000 |
| [FR-04-01](w1-function-list.md#fr-04-01) | Sign in with library card and email OTP | Must | 20 | 5,600,000 |
| [FR-04-02](w1-function-list.md#fr-04-02) | Register or sign in with email OTP | Won't | 8.8 | 2,440,000 |
| [FR-04-03](w1-function-list.md#fr-04-03) | Sign in with Google | Won't | 18 | 5,200,000 |
| [FR-04-04](w1-function-list.md#fr-04-04) | Send and verify email OTP | Must | 16 | 4,800,000 |
| [FR-04-05](w1-function-list.md#fr-04-05) | Link an online account to a library card | Won't | 8.8 | 2,440,000 |
| [FR-04-06](w1-function-list.md#fr-04-06) | Reject linking when both profiles hold data | Won't | 3.4 | 1,020,000 |
| [FR-04-07](w1-function-list.md#fr-04-07) | Sign in On-site Staff with internal library account | Must | 18 | 5,200,000 |
| [FR-04-08](w1-function-list.md#fr-04-08) | Enforce sign-in and staff access control | Must | 6.8 | 2,040,000 |
| [FR-04-09](w1-function-list.md#fr-04-09) | Sync catalogue, shelf placement and library layout | Must | 18.4 | 5,520,000 |
| [FR-04-10](w1-function-list.md#fr-04-10) | Sync loan records | Could | 9.2 | 2,760,000 |
| [FR-04-11](w1-function-list.md#fr-04-11) | Handle sync failures | Should | 6.8 | 2,040,000 |
| [FR-04-12](w1-function-list.md#fr-04-12) | Keep an audit log | Must | 6.8 | 2,040,000 |
| [FR-04-13](w1-function-list.md#fr-04-13) | Deploy automatically | Must | 13.6 | 4,080,000 |
| [FR-04-14](w1-function-list.md#fr-04-14) | Run automated tests on every change | Must | 13.6 | 4,080,000 |
| [FR-04-15](w1-function-list.md#fr-04-15) | Monitor errors and availability | Won't | 6.8 | 2,040,000 |
| [FR-04-16](w1-function-list.md#fr-04-16) | Handle a failed OTP email | Must | 5.4 | 1,420,000 |
| [FR-04-17](w1-function-list.md#fr-04-17) | Limit incorrect OTP attempts | Must | 5.4 | 1,420,000 |
| [FR-04-18](w1-function-list.md#fr-04-18) | Reject invalid staff sign-in | Must | 5.4 | 1,420,000 |
| [FR-04-19](w1-function-list.md#fr-04-19) | Show the remaining OTP attempts | Should | 5.4 | 1,420,000 |
| [FR-04-20](w1-function-list.md#fr-04-20) | Handle a network or loading error | Must | 5.4 | 1,420,000 |
| [FR-04-21](w1-function-list.md#fr-04-21) | Sign out of the staff page | Should | 5.4 | 1,420,000 |
| [FR-04-22](w1-function-list.md#fr-04-22) | Reject sign-in with a card that cannot be used | Must | 5.4 | 1,420,000 |
| [FR-04-23](w1-function-list.md#fr-04-23) | End the staff session when the staff role is withdrawn | Must | 8 | 2,400,000 |
| [FR-04-24](w1-function-list.md#fr-04-24) | Return to the starting screen and continue the pending action after sign-in | Must | 4 | 800,000 |
| [FR-04-25](w1-function-list.md#fr-04-25) | Limit the OTPs sent for one library card | Must | 5.4 | 1,420,000 |

## Roll-up per feature

| Feature | Name | L2 | L3 | Base h | Must p-h | Should p-h | Could p-h | Won't p-h | In-scope p-h | In-scope cost (VND) | Must share | Transactional FP | Base h per FP |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F-01 | Book Location & Library Map | 10 | 15 | 92 | 39.6 | 6.8 | 9.4 | 0 | 55.8 | 13,540,000 | 71.0% | 16 | 5.75 |
| F-02 | Reviews & QR | 25 | 43 | 192 | 68.8 | 29 | 30.4 | 0 | 128.2 | 33,460,000 | 53.7% | 48 | 4.00 |
| F-03 | Discovery, Reading History & Recommendation | 26 | 44 | 244 | 0 | 38.4 | 128 | 23.4 | 166.4 | 44,720,000 | 0.0% | 46 | 5.30 |
| F-04 | Platform, Access & Operations | 25 | 43 | 276 | 157.6 | 17.6 | 9.2 | 45.8 | 184.4 | 52,720,000 | 85.5% | 20 | 13.80 |
| **Project** | | **86** | **145** | **804** | **266** | **91.8** | **177** | **69.2** | **534.8** | **144,440,000** | **49.7%** | **130** | **6.18** |

Base h per FP compares the two sizing methods feature by feature; read it as a relative figure. F-04 sits far above the others because its NC rows (deployment, tests, sync, audit log, session checks) carry hours that function points cannot see. Data functions (W0 Table 4, 95 FP) are counted once for the whole product and are not in this column.

## The three headline figures

Always say which one you mean.

| Scenario | Scope | Person-hours | Cost (VND) | Meaning |
|---|---|---|---|---|
| Committed | Must only | 266 | 72,200,000 | What the team guarantees to deliver |
| Expected | Must + Should | 357.8 | 96,340,000 | The figure given to the client; the base cash flow in W6 |
| Ceiling | Must + Should + Could | 534.8 | 144,440,000 | If the Could pool is never consumed |

## Threshold check (after W4)

| Indicator | Value | Threshold | Verdict |
|---|---|---|---|
| Must share of in-scope effort | 49.7% | at most 60% | PASS |
| Could share (contingency pool) | 33.1% | target 20% | PASS |
| In-scope effort (Must + Should + Could) vs team capacity | 534.8 p-h | at most 360 p-h | OVER CAPACITY: accepted, see below |
| Committed + expected effort (Must + Should) vs team capacity | 357.8 p-h | at most 360 p-h | PASS |
| Hidden technical work, share of effort | 28.5% | at least 10% | PASS |
| L3 rows above 16 hours | 0 | 0 | PASS |
| Feature count | 4 | 3 to 6 | PASS |
| Function-point cross-check: 130 transactional FP × 3 h = 390 h vs 804 bottom-up base h | 51.5% apart | at most 30% | REVIEWED: the gap is the NC rows of F-04 (see roll-up) |

Three observations the team carries into W4 and W5:

1. The 360 p-h capacity covers Must + Should (357.8 p-h), not the Could pool. After the 03/12/2026 changes Must + Should rose to 374.4 p-h; three Should functions were lowered to Could to come back under the ceiling. On 07/12/2026 the review moderation core was raised to Should and two Must functions were added, paid for by lowering the reading history and the loan sync to Could ([W4 Priority changes](w4-priorities.md#priority-changes)). Only 2.2 p-h of headroom remains: any further rise needs a matching demotion.
2. Must sits at 49.7% of in-scope effort, well under 60%: there is room to raise a Should if the client insists, but only with a matching demotion.
3. Hidden technical work is 28.5%, inside the 20 to 30% real projects show; most of it is F-04 (sync, deployment, tests, audit, session checks).

## Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Team capacity for DBIZ3: 360 or 240 person-hours? | 360 person-hours (6 people × 12 weeks × 5 h, class Parameters). Replaces the 240 h of the 23/11 workbook. Decided by Chi. | 23/11/2026 | Parameters; Threshold check; [w5-handover.md](w5-handover.md) section 2 |
| DEC-02 | Does the 360 h team capacity cover Must + Should only, or also the Could pool? | Must + Should only; the Could pool is optional and is built only if hours remain. Must + Should stays at or under 360 p-h (353.6 p-h after the priority changes of 06/12/2026 in [W4](w4-priorities.md#decisions); 357.8 p-h after those of 07/12/2026, see DEC-04). Decided by Chi. | 23/11/2026 | Threshold check; [w5-handover.md](w5-handover.md) question 6; [w6-cash-flow.md](w6-cash-flow.md) Base scenario |
| DEC-03 | The six L3 rows added on 03/12/2026 (FR-03-26-FE/BE, FR-04-22-FE/BE, FR-04-23-BE/INT) had no size, so the totals were those of 23/11/2026. | All six rows are size S, and FR-03-26, FR-04-22 and FR-04-23 are function-point type NC. Every table of this file is recomputed for the 142 L3 rows. Computed by Claude, chosen by Chi. | 06/12/2026 | Cost per L3 work item; roll-up; [w1-function-list.md](w1-function-list.md) FR-03-26, FR-04-22, FR-04-23; [w5-handover.md](w5-handover.md); [w6-cash-flow.md](w6-cash-flow.md) |
| DEC-04 | W4 DEC-06 changed nine priorities (FR-02-09, FR-02-10, FR-02-14, FR-02-19, FR-02-20 to Should; FR-03-01, FR-03-03, FR-03-22, FR-04-10 to Could), and W1 added FR-04-24 (FE M) and FR-04-25 (FE S, BE S) as Must. Recompute? | Yes. Every table of this file is recomputed for the 145 L3 rows with the unchanged Parameters: Must 266 p-h, Must + Should 357.8 p-h (under the 360 p-h capacity), in-scope 534.8 p-h. Computed by Claude, chosen by Chi. | 07/12/2026 | Every table of this file; [w5-handover.md](w5-handover.md); [w6-cash-flow.md](w6-cash-flow.md) |
