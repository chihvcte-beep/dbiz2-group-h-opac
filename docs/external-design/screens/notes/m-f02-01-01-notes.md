# Wireframe notes: M-F02-01-01 Delete your review?

Actor: Reader · Frame: 360px · UI conventions: v0.16 · Author: Hoa

HTML source: state `m-f02-01-01` of [s-f02-01.html](../src/s-f02-01.html). Spec: [screen-spec-s-f02-01.md](../specs/screen-spec-s-f02-01.md) §3.1.

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Confirmation dialog | Modal | “Xoá đánh giá?” · Short confirmation of the removal of the reader’s own review from public display; the review text is not quoted, it stays visible behind the dimmed overlay (D22) | FR-02-04 |
| 2 | Confirm deletion | Destructive button | “Xoá đánh giá”; trash icon before label | FR-02-04 |
| 3 | Cancel deletion | Secondary button | “Huỷ”; closes modal without changing review | FR-02-04 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| Default | [m-f02-01-01.png](../img/m-f02-01-01/m-f02-01-01.png) · [m-f02-01-01-numbered.png](../img/m-f02-01-01/m-f02-01-01-numbered.png) | Confirmation modal (328px wide, centred horizontally, 32px below the top edge, D104) over dimmed S-F02-01 parent showing the reader’s own review behind; Destructive button on top, «Huỷ» below; also reused from S-F02-02 | FR-02-04 |
| Empty | Not applicable: a confirmation modal has no list | — | — |
| Loading | Not applicable: no loading state is defined for this confirmation modal | — | — |
| Error | Not applicable: no modal-level error state is defined; a failed send (MSG-20) or a review already removed by the library (MSG-19) shows on the parent screen | — | FR-04-20, FR-02-11 |
| Success | Not applicable: confirmation closes the modal and the Toast «Đã xoá đánh giá.» appears on the parent screen | — | FR-02-12 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Xoá đánh giá | confirm | stays on S-F02-01 or S-F02-02; review removed from public display and list refreshed |
| Huỷ | cancel | stays on S-F02-01 or S-F02-02; review remains visible |

## Keyboard and focus behavior

- When the dialog opens, focus starts on «Huỷ» rather than the destructive «Xoá đánh giá» action (D96).
- Pressing Esc closes the dialog in the same way as «Huỷ»; the review remains visible (D96).

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#m-f02-01-01).