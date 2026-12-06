# Wireframe notes: M-F02-04-01 Remove this review?

Actor: On-site Staff · Frame: 1280px · UI conventions: v0.16 · Author: Hoa

HTML source: state `modal` of [s-f02-04.html](../src/s-f02-04.html). Spec: [screen-spec-s-f02-04.md](../specs/screen-spec-s-f02-04.md) §3.1.

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Removal confirmation dialog | Modal | “Gỡ đánh giá?” · Short text explaining the selected review will no longer be publicly displayed; the review text is not quoted, it stays visible behind the dimmed overlay (D22) | FR-02-10 |
| 2 | Cancel removal | Secondary button | “Huỷ”; leaves review public and report Open | FR-02-10 |
| 3 | Confirm removal | Destructive button | “Gỡ đánh giá”; trash icon before label | FR-02-10, FR-04-12 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| Default | [m-f02-04-01.png](../img/m-f02-04-01/m-f02-04-01.png) · [m-f02-04-01-numbered.png](../img/m-f02-04-01/m-f02-04-01-numbered.png) | Confirmation modal (540px, centred horizontally, 32px below the top edge, D104) over dimmed S-F02-04 parent showing selected review #91 and the header «Đăng xuất» button behind (D7); «Huỷ» left, «Gỡ đánh giá» right (#1–#3) | FR-02-10 |
| Empty | Not applicable: confirmation modal has no list | — | — |
| Loading | Not applicable: no modal-level loading state is specified | — | — |
| Error | Not applicable: a removal that could not be sent shows MSG-20 on parent S-F02-04 | — | FR-04-20 |
| Success | Not applicable: parent S-F02-04 refreshes after confirmation and shows «Đã gỡ đánh giá.»; audit entry is written | — | FR-02-10, FR-04-12 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Gỡ đánh giá | confirm | stays on S-F02-04; review removed from public display, report Upheld, audit entry written |
| Huỷ | cancel | stays on S-F02-04; review stays public and remains in the open queue |

## Keyboard and focus behavior

- The staff dialog is 540px wide (D97), centred horizontally and placed 32px below the top edge of the dimmed S-F02-04 screen (D104).
- When the dialog opens, focus starts on «Huỷ» rather than the destructive «Gỡ đánh giá» action (D96).
- Pressing Esc closes the dialog in the same way as «Huỷ»; the review remains public and the report stays Open (D96).
- Focus stays within the modal until it closes, then returns to the control that opened it (ui-conventions §3 Modal).

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#m-f02-04-01).