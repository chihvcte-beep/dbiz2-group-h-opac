# Wireframe notes: M-F02-03-01 QR label sheet preview

Actor: On-site Staff · Frame: 1280px × DPR 1 · UI conventions: v0.16 · Author: Ha · Updated: 04/12/2026

Source: [s-f02-03.html](../src/s-f02-03.html). Specification: [S-F02-03](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01).

## Elements

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row). Match a number against the table for that same state. Repeated book rows reuse the first row’s component pattern; every distinct Row notice is numbered. The Password input includes its Hiện/Ẩn control, not a separate element.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Modal | Modal | Xem trước trang nhãn mã QR | Yes | none |
| 2 | Page status | Page status | Trang 1 / 1 | Yes | none |
| 3 | Count text | Count text | 3 nhãn | Yes | none |
| 4 | A4 preview | Label sheet | Book QR codes + catalogue title + primary shelf location; A4 3 × 8 slots, 70 × 37 mm each; one QR per title. Reprints omit location. Room phrase starts on a new line without breaking inside «Phòng R-101» / «Phòng R-204». | Yes | none |
| 5 | Secondary button | Secondary button | Đóng | Yes | none |
| 6 | Secondary button | Secondary button | Đã in xong | Yes | none |
| 7 | Primary button | Primary button | In | Yes | none |

<details>
<summary>partial — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Modal | Modal | Xem trước trang nhãn mã QR | Yes | none |
| 2 | Page status | Page status | Trang 1 / 1 | Yes | none |
| 3 | Count text | Count text | 2 nhãn | Yes | none |
| 4 | Banner | Banner | 1 sách chưa có mã QR nên chưa in được. | No | none |
| 5 | A4 preview | Label sheet | Book QR codes + catalogue title + primary shelf location; A4 3 × 8 slots, 70 × 37 mm each; one QR per title. Reprints omit location. Room phrase starts on a new line without breaking inside «Phòng R-101» / «Phòng R-204». | Yes | none |
| 6 | Secondary button | Secondary button | Đóng | Yes | none |
| 7 | Secondary button | Secondary button | Đã in xong | Yes | none |
| 8 | Primary button | Primary button | In | Yes | none |

</details>

<details>
<summary>modal-reprint — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Modal | Modal | Xem trước trang nhãn mã QR | Yes | none |
| 2 | Page status | Page status | Trang 1 / 1 | Yes | none |
| 3 | Count text | Count text | 1 nhãn | Yes | none |
| 4 | A4 preview | Label sheet | Book QR codes + catalogue title + primary shelf location; A4 3 × 8 slots, 70 × 37 mm each; one QR per title. Reprints omit location. Room phrase starts on a new line without breaking inside «Phòng R-101» / «Phòng R-204». | Yes | none |
| 5 | Secondary button | Secondary button | Đóng | Yes | none |
| 6 | Secondary button | Secondary button | Đã in xong | Yes | none |
| 7 | Primary button | Primary button | In | Yes | none |

</details>

<details>
<summary>modal-multipage — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Modal | Modal | Xem trước trang nhãn mã QR | Yes | none |
| 2 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 3 | Count text | Count text | 25 nhãn | Yes | none |
| 4 | A4 preview | Label sheet | Book QR codes + catalogue title + primary shelf location; A4 3 × 8 slots, 70 × 37 mm each; one QR per title. Reprints omit location. Room phrase starts on a new line without breaking inside «Phòng R-101» / «Phòng R-204». | Yes | none |
| 5 | Secondary button | Secondary button | Đóng | Yes | none |
| 6 | Secondary button | Secondary button | Đã in xong | Yes | none |
| 7 | Primary button | Primary button | In | Yes | none |

</details>

<details>
<summary>modal-multipage-page-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Modal | Modal | Xem trước trang nhãn mã QR | Yes | none |
| 2 | Page status | Page status | Trang 2 / 2 | Yes | none |
| 3 | Count text | Count text | 25 nhãn | Yes | none |
| 4 | A4 preview | Label sheet | Book QR codes + catalogue title + primary shelf location; A4 3 × 8 slots, 70 × 37 mm each; one QR per title. Reprints omit location. Room phrase starts on a new line without breaking inside «Phòng R-101» / «Phòng R-204». | Yes | none |
| 5 | Secondary button | Secondary button | Đóng | Yes | none |
| 6 | Secondary button | Secondary button | Đã in xong | Yes | none |
| 7 | Primary button | Primary button | In | Yes | none |

</details>

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| modal | Three first-print labels on A4; Page status and Count text are separate; Close / Printed / Print actions. |
| partial | Two labels, one omitted book; summary warning count; affected titles have Row notices on the parent. |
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

In opens the browser print dialog; it never records success by itself. Đã in xong records the titles on every A4 page and an audit entry; on first print they leave Chưa in nhãn, on reprint they stay in Đã in nhãn. Đóng/Esc records nothing and keeps the previous selection. Preview starts 32px from the top and scrolls internally, per [UI conventions v0.16 §3 Modal](../../ui-conventions.md#3-components-use-these-names-in-every-screen-spec). First-print labels show floor, then the unbroken room phrase on the next line; reprints omit location.

These files are design mockups. They store no real credentials, authenticate no user and call no backend. Accepted service responses and saved-origin continuation are specified for the later implementation; local validation, password visibility, selection and page scrolling are demonstrable.

## Sample and return checks

The 25-label fixture reuses 17 physical-book titles from the reader screens and eight existing Ha physical-book titles. It excludes online-only titles. Selected rows (20 + 5), all-page count (25), and printed label titles (24 + 1) agree.

Đóng and Esc restore the same filter, current list page and exact selection, including selections on other pages. Reprint confirmation stays on Đã in nhãn, keeps the book records and clears the ticks. For a partial first print, remove only titles actually on the sheet and retain the omitted selection; after all 25 labels are confirmed, show the empty awaiting-list state.

## Open questions

No new product decision is introduced. Shared v0.16 convention approval and the two staff-spec updates remain with Linh under [task assignment](../../../project/task-assignment-03-12.md).
