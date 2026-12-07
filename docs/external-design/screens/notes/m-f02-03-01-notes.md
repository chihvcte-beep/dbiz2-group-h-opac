# Wireframe notes: M-F02-03-01 QR label sheet preview

Actor: On-site Staff · Frame: 1280px (exported at 1x) · UI conventions: v1.2 (numbers match the [screen spec](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01), 06/12/2026) · Author: Hà

Source: [s-f02-03.html](../src/s-f02-03.html). Specification: [S-F02-03](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01).

## Elements

One number per element, the same on every modal state image of [s-f02-03.html](../src/s-f02-03.html) and in the [screen spec](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01) §3.1, which gives the text of each state. The screen behind the overlay is not numbered.

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm. A reprint shows no shelf location. | FR-02-08, FR-02-25 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry; «Đang gửi…» while it is sent. | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |
| 8 | Message | Banner | Warning count of books left out (`partial`); MSG-20 (`modal-error`) or MSG-04 (`modal-error-2`). | FR-02-18, FR-04-20, FR-04-23 |
| 9 | Try again | Secondary button | «Thử lại» inside #8; repeats «Đã in xong». | FR-04-20, FR-04-23 |

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| modal | Three first-print labels on A4; Page status «Trang 1 / 1» and Count text «3 nhãn» are separate; «Đóng» / «Đã in xong» / «In» actions. |
| partial | Three titles ticked, one without a QR code: two labels, warning Banner with the count; the omitted title keeps its Row notice on S-F02-03 (FR-02-18). Nothing is recorded yet. |
| modal-reprint | Existing QR and book title, no shelf location. |
| modal-multipage | 25 labels; two actual A4 sheets with 24 + 1 filled slots; Trang 1 / 2 and 25 nhãn. |
| modal-multipage-page-2 | Same two-sheet preview scrolled to the second A4 page, containing the 25th label; Trang 2 / 2. |
| Empty | Not applicable: no sheet is produced without eligible selected books. |
| modal-sending | After «Đã in xong», while the confirmation is sent: «Đã in xong» shows «Đang gửi…» and is disabled (busy button); the sheet, «Đóng» and «In» stay; no Skeleton. |
| modal-error | «Đã in xong» could not be sent (network or server error): error Banner MSG-20 with «Thử lại» above the sheet; the sheet and the ticks on S-F02-03 are kept and no book is recorded as label-printed. «Thử lại» repeats the same send (FR-04-20). |
| modal-error-2 | The Library Internal System did not answer the staff-role check at «Đã in xong»: error Banner MSG-04 with «Thử lại» above the sheet; the staff session, the sheet and the ticks are kept and no book is recorded as label-printed. A withdrawn role shows no state here: the session ends and S-F00-03 opens (FR-04-23). |
| Loading | Sheet preparation is represented on the parent S-F02-03 (state `sending`). |

| State | Image files |
| --- | --- |
| partial | [m-f02-03-01-partial.png](../img/m-f02-03-01/m-f02-03-01-partial.png), [m-f02-03-01-partial-numbered.png](../img/m-f02-03-01/m-f02-03-01-partial-numbered.png) |
| modal | [m-f02-03-01.png](../img/m-f02-03-01/m-f02-03-01.png), [m-f02-03-01-numbered.png](../img/m-f02-03-01/m-f02-03-01-numbered.png) |
| modal-reprint | [m-f02-03-01-reprint.png](../img/m-f02-03-01/m-f02-03-01-reprint.png), [m-f02-03-01-reprint-numbered.png](../img/m-f02-03-01/m-f02-03-01-reprint-numbered.png) |
| modal-multipage | [m-f02-03-01-multipage.png](../img/m-f02-03-01/m-f02-03-01-multipage.png), [m-f02-03-01-multipage-numbered.png](../img/m-f02-03-01/m-f02-03-01-multipage-numbered.png) |
| modal-multipage-page-2 | [m-f02-03-01-multipage-page-2.png](../img/m-f02-03-01/m-f02-03-01-multipage-page-2.png), [m-f02-03-01-multipage-page-2-numbered.png](../img/m-f02-03-01/m-f02-03-01-multipage-page-2-numbered.png) |
| modal-sending | [m-f02-03-01-sending.png](../img/m-f02-03-01/m-f02-03-01-sending.png), [m-f02-03-01-sending-numbered.png](../img/m-f02-03-01/m-f02-03-01-sending-numbered.png) |
| modal-error | [m-f02-03-01-error.png](../img/m-f02-03-01/m-f02-03-01-error.png), [m-f02-03-01-error-numbered.png](../img/m-f02-03-01/m-f02-03-01-error-numbered.png) |
| modal-error-2 | [m-f02-03-01-error-2.png](../img/m-f02-03-01/m-f02-03-01-error-2.png), [m-f02-03-01-error-2-numbered.png](../img/m-f02-03-01/m-f02-03-01-error-2-numbered.png) |
| States overview | [m-f02-03-01-states.png](../img/m-f02-03-01/m-f02-03-01-states.png) |

## Actions and where they go

In opens the browser print dialog; it never records success by itself. Đã in xong records the titles on every A4 page and an audit entry; on first print they leave Chưa in nhãn, on reprint they stay in Đã in nhãn. Đóng/Esc records nothing and keeps the previous selection. While Đã in xong is sent it shows «Đang gửi…»; if it cannot be sent (MSG-20) or the internal system does not answer the role check (MSG-04), the error Banner shows inside the preview with «Thử lại», which repeats Đã in xong; a withdrawn role opens S-F00-03. Preview starts 32px from the top and scrolls internally; it is wider than the 540px staff modal because it shows an A4 page (ui-conventions §3 Modal). See [ui-conventions.md](../../ui/ui-conventions.md#3-components-use-these-names-in-every-screen-spec). First-print labels show floor, then the unbroken room phrase on the next line; reprints omit location.

These files are design mockups. They call no backend; «In» opens the browser print dialog, «Đóng» and Esc close the preview.

## Sample and return checks

The 25-label fixture reuses 17 physical-book titles from the reader screens and eight existing Ha physical-book titles. It excludes online-only titles. Selected rows (20 + 5), all-page count (25), and printed label titles (24 + 1) agree.

Đóng and Esc restore the same filter, current list page and exact selection, including selections on other pages. Reprint confirmation stays on Đã in nhãn, keeps the book records and clears the ticks. For a partial first print, remove only titles actually on the sheet and retain the omitted selection; after all 25 labels are confirmed, show the empty awaiting-list state.

## Open questions

None.
