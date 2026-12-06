# Wireframe notes: M-F02-01-02 Report this review?

Actor: Reader · Frame: 360px · UI conventions: v0.16 · Author: Hoa

HTML source: state `m-f02-01-02` of [s-f02-01.html](../src/s-f02-01.html). Spec: [screen-spec-s-f02-01.md](../specs/screen-spec-s-f02-01.md) §3.2.

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Report confirmation dialog | Modal | “Báo cáo đánh giá?” · “Bạn muốn báo cáo đánh giá này với thư viện?”, no reason field; the review text is not quoted, it stays visible behind the dimmed overlay (D22) | FR-02-09 |
| 2 | Submit report | Primary button | “Báo cáo đánh giá” | FR-02-09, FR-02-21 |
| 3 | Cancel report | Secondary button | “Huỷ”; closes modal without saving report | FR-02-09 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| Default | [m-f02-01-02.png](../img/m-f02-01-02/m-f02-01-02.png) · [m-f02-01-02-numbered.png](../img/m-f02-01-02/m-f02-01-02-numbered.png) | Confirmation modal (328px wide, centred horizontally, 32px below the top edge, D104) over dimmed S-F02-01 parent showing another reader’s review behind; Primary button on top, «Huỷ» below; no reason input | FR-02-09 |
| Empty | Not applicable: confirmation modal has no list | — | — |
| Loading | Not applicable: no modal-level loading state is specified | — | — |
| Error | Not applicable: the informational Toast «Bạn đã báo cáo đánh giá này.» (D95) or a failed send (MSG-20) is shown on parent S-F02-01 | — | FR-02-21, FR-04-20 |
| Success | Not applicable: the Toast «Đã gửi báo cáo.» appears on parent S-F02-01 after the modal closes | — | FR-02-09 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Báo cáo đánh giá | confirm report | stays on S-F02-01; report saved and Toast «Đã gửi báo cáo.» shown, or the informational Toast «Bạn đã báo cáo đánh giá này.» if already reported |
| Huỷ | cancel | stays on S-F02-01; no report saved |

## Keyboard behavior

- Pressing Esc closes the dialog in the same way as «Huỷ»; no report is saved (ui-conventions §3 Modal).

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#m-f02-01-02).