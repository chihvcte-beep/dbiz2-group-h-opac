# Wireframe notes: M-F02-03-01 QR label sheet preview

Actor: On-site Staff · Frame: 1280px (exported at 1x) · UI conventions: v0.16 (numbers match the [screen spec](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01), 06/12/2026) · Author: Ha

Source: [s-f02-03.html](../src/s-f02-03.html). Specification: [S-F02-03](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01).

## Elements

Numbers restart at 1 on each state image, in reading order, as in the modal states of [s-f02-03.html](../src/s-f02-03.html) and the [screen spec](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01) §3.1. The screen behind the overlay is not numbered.

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside (D104). | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line (D13) and «Quét để xem thông tin và đánh giá»; one label per title (D4). A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept (D12, D18, D96). | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry (D12, D32). | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself (D17). | FR-02-08 |

<details>
<summary>partial — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside (D104). | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «2 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | Left out | Banner | Warning: «1 sách chưa có mã QR nên chưa in được.» The title is named by its Row notice on S-F02-03. | FR-02-18 |
| 5 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line (D13) and «Quét để xem thông tin và đánh giá»; one label per title (D4). A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 6 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept (D12, D18, D96). | FR-02-08 |
| 7 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry (D12, D32). | FR-02-08, FR-04-12 |
| 8 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself (D17). | FR-02-08 |

</details>

<details>
<summary>modal-reprint — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside (D104). | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «1 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | Reprint: existing QR code, title and «Quét để xem thông tin và đánh giá»; no shelf location (D40). A4 portrait, 3 × 8 labels of 70 × 37 mm. | FR-02-25 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept (D12, D18, D96). | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry (D12, D32). | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself (D17). | FR-02-08 |

</details>

<details>
<summary>modal-multipage — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside (D104). | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 2»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «25 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line (D13) and «Quét để xem thông tin và đánh giá»; one label per title (D4). A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept (D12, D18, D96). | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry (D12, D32). | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself (D17). | FR-02-08 |

</details>

<details>
<summary>modal-multipage-page-2 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside (D104). | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 2 / 2»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «25 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line (D13) and «Quét để xem thông tin và đánh giá»; one label per title (D4). A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept (D12, D18, D96). | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry (D12, D32). | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself (D17). | FR-02-08 |

</details>

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| modal | Three first-print labels on A4; Page status «Trang 1 / 1» and Count text «3 nhãn» are separate; «Đóng» / «Đã in xong» / «In» actions. |
| partial | Three titles ticked, one without a QR code: two labels, warning Banner with the count; the omitted title keeps its Row notice on S-F02-03 (FR-02-18). Nothing is recorded yet. |
| modal-reprint | Existing QR and book title, no shelf location (D40). |
| modal-multipage | 25 labels; two actual A4 sheets with 24 + 1 filled slots; Trang 1 / 2 and 25 nhãn. |
| modal-multipage-page-2 | Same two-sheet preview scrolled to the second A4 page, containing the 25th label; Trang 2 / 2. |
| Empty | Not applicable: no sheet is produced without eligible selected books. |
| Loading / error | Sheet preparation is represented on the parent. A submitted confirmation uses a busy button and MSG-20 on failure; keep the sheet and ticks for retry. |

| State | Image files |
| --- | --- |
| partial | [m-f02-03-01-partial.png](../img/m-f02-03-01/m-f02-03-01-partial.png), [m-f02-03-01-partial-numbered.png](../img/m-f02-03-01/m-f02-03-01-partial-numbered.png) |
| modal | [m-f02-03-01.png](../img/m-f02-03-01/m-f02-03-01.png), [m-f02-03-01-numbered.png](../img/m-f02-03-01/m-f02-03-01-numbered.png) |
| modal-reprint | [m-f02-03-01-reprint.png](../img/m-f02-03-01/m-f02-03-01-reprint.png), [m-f02-03-01-reprint-numbered.png](../img/m-f02-03-01/m-f02-03-01-reprint-numbered.png) |
| modal-multipage | [m-f02-03-01-multipage.png](../img/m-f02-03-01/m-f02-03-01-multipage.png), [m-f02-03-01-multipage-numbered.png](../img/m-f02-03-01/m-f02-03-01-multipage-numbered.png) |
| modal-multipage-page-2 | [m-f02-03-01-multipage-page-2.png](../img/m-f02-03-01/m-f02-03-01-multipage-page-2.png), [m-f02-03-01-multipage-page-2-numbered.png](../img/m-f02-03-01/m-f02-03-01-multipage-page-2-numbered.png) |
| States overview | [m-f02-03-01-states.png](../img/m-f02-03-01/m-f02-03-01-states.png) |

## Actions and where they go

In opens the browser print dialog; it never records success by itself. Đã in xong records the titles on every A4 page and an audit entry; on first print they leave Chưa in nhãn, on reprint they stay in Đã in nhãn. Đóng/Esc records nothing and keeps the previous selection. Preview starts 32px from the top (D104) and scrolls internally; it is wider than the 540px staff modal because it shows an A4 page (ui-conventions §3 Modal, D97). See [ui-conventions.md](../../ui/ui-conventions.md#3-components-use-these-names-in-every-screen-spec). First-print labels show floor, then the unbroken room phrase on the next line; reprints omit location.

These files are design mockups. They call no backend; «In» opens the browser print dialog, «Đóng» and Esc close the preview.

## Sample and return checks

The 25-label fixture reuses 17 physical-book titles from the reader screens and eight existing Ha physical-book titles. It excludes online-only titles. Selected rows (20 + 5), all-page count (25), and printed label titles (24 + 1) agree.

Đóng and Esc restore the same filter, current list page and exact selection, including selections on other pages. Reprint confirmation stays on Đã in nhãn, keeps the book records and clears the ticks. For a partial first print, remove only titles actually on the sheet and retain the omitted selection; after all 25 labels are confirmed, show the empty awaiting-list state.

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#m-f02-03-01).
