# Wireframe notes: M-F02-03-01 QR label sheet preview

Actor: On-site Staff · Frame: 1280px (exported at 1x) · UI conventions: v0.16 (numbers match the [screen spec](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01), 06/12/2026) · Author: Hà

Source: [s-f02-03.html](../src/s-f02-03.html). Specification: [S-F02-03](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01).

## Elements

Numbers restart at 1 on each state image, in reading order, as in the modal states of [s-f02-03.html](../src/s-f02-03.html) and the [screen spec](../specs/screen-spec-s-f02-03.md#31-modal-m-f02-03-01) §3.1. The screen behind the overlay is not numbered.

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. While the confirmation is sent it shows «Đang gửi…» and is disabled (`modal-sending`). | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

<details>
<summary>partial — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «2 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | Left out | Banner | Warning: «1 sách chưa có mã QR nên chưa in được.» The title is named by its Row notice on S-F02-03. | FR-02-18 |
| 5 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 6 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 7 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | FR-02-08, FR-04-12 |
| 8 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

</details>

<details>
<summary>modal-reprint — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «1 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | Reprint: existing QR code, title and «Quét để xem thông tin và đánh giá»; no shelf location. A4 portrait, 3 × 8 labels of 70 × 37 mm. | FR-02-25 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

</details>

<details>
<summary>modal-multipage — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 2»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «25 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

</details>

<details>
<summary>modal-multipage-page-2 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 2 / 2»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «25 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | FR-02-08, FR-04-12 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

</details>

<details>
<summary>modal-sending — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | FR-02-08 |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 6 | Printed | Secondary button | Busy button: «Đang gửi…», disabled while «Đã in xong» is sent; no Skeleton. | FR-02-08, FR-04-20 |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

</details>

<details>
<summary>modal-error — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | Not sent | Banner | Error, MSG-20: «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» Inside the preview, above the sheet. Nothing is recorded. | FR-04-20 |
| 5 | Try again | Secondary button | «Thử lại» inside the Banner; repeats the same «Đã in xong» send. | FR-04-20 |
| 6 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. The sheet stays as it was. | FR-02-08 |
| 7 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 8 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | FR-02-08, FR-04-12 |
| 9 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

</details>

<details>
<summary>modal-error-2 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | FR-02-08 |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | FR-02-08 |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | FR-02-08 |
| 4 | No answer | Banner | Error, MSG-04: «Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.» The Library Internal System did not answer the staff-role check at «Đã in xong»; the session is kept and nothing is recorded. | FR-04-23 |
| 5 | Try again | Secondary button | «Thử lại» inside the Banner; checks the staff role again and repeats «Đã in xong». | FR-04-20, FR-04-23 |
| 6 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. The sheet stays as it was. | FR-02-08 |
| 7 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | FR-02-08 |
| 8 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | FR-02-08, FR-04-12 |
| 9 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | FR-02-08 |

</details>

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
