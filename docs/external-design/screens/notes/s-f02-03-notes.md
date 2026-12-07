# Wireframe notes: S-F02-03 QR code label printing

Actor: On-site Staff · Frame: 1280px (exported at 1x) · UI conventions: v1.5 (numbers match the [screen spec](../specs/screen-spec-s-f02-03.md), 06/12/2026) · Author: Hà

Source: [s-f02-03.html](../src/s-f02-03.html). Specification: [S-F02-03](../specs/screen-spec-s-f02-03.md).

## Elements

One number per element, the same on every state image of [s-f02-03.html](../src/s-f02-03.html) and in the [screen spec](../specs/screen-spec-s-f02-03.md) §3, which gives the text of each state. A repeated element is numbered on its first occurrence only: the first Book row and the first Row notice. The preview M-F02-03-01 has its own [notes](m-f02-03-01-notes.md).

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | — |
| 2 | Title | Screen header | «In nhãn mã QR» | FR-02-08 |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | FR-04-21 |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn». | FR-02-23, FR-02-25 |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | FR-02-08 |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title. One per row. | FR-02-08 |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». The same pattern repeats for every listed title. | FR-02-23 |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | FR-02-23 |
| 9 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page. | FR-02-23 |
| 10 | Page status | Page status | «Trang 1 / 2» | FR-02-23 |
| 11 | Selection counter | Selection counter | «Đã chọn <n> sách», ticks on all pages. | FR-02-08 |
| 12 | Print labels | Primary button | «In nhãn», or «In lại nhãn» under «Đã in nhãn»; «Đang gửi…» while the sheet request is sent. | FR-02-08, FR-02-25 |
| 13 | Message | Banner | No selection (error), books without a QR code (warning), MSG-20 or MSG-04 (error). | FR-02-17, FR-02-18, FR-04-20, FR-04-23 |
| 14 | Try again | Secondary button | «Thử lại» inside #13 after MSG-20 or MSG-04. | FR-04-20 |
| 15 | No QR code | Row notice | Warning «Sách này chưa có mã QR nên chưa in được.» in place of the Shelf location line of that row. | FR-02-18 |
| 16 | Empty list | Empty state | MSG-11, or the «Đã in nhãn» empty text. | FR-02-23, FR-02-25 |
| 17 | List loading | Skeleton | MSG-05: Book-row-shaped blocks, no text. | FR-02-23 |
| 18 | Done | Toast | Success «Đã ghi nhận in nhãn cho <n> sách.» or «Đã ghi nhận in lại nhãn cho <n> sách.» | FR-02-08, FR-02-25 |

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| default | Chưa in nhãn; Chọn cả trang; 20 physical-book rows in primary shelf order, shelf location per row, Pagination, all-page selection count, enabled In nhãn. |
| empty | No physical books awaiting a first label; explain that new books arrive after catalogue sync. |
| loading | Book-row shaped Skeleton while the list loads; not used for form sending. |
| error | No selected first-print book: Banner Hãy chọn ít nhất 1 sách bản giấy.; no sheet. |
| error-2 | All selected books lack a QR code: each affected title has the warning Row notice «Sách này chưa có mã QR nên chưa in được.» in place of its Shelf location line; the warning Banner gives only the count; no sheet (FR-02-18). |
| error-3 | Submitted sheet request failed: MSG-20 plus Thử lại; retain selections across all pages. |
| sending | After «In nhãn», while the sheet request is sent: «In nhãn» shows «Đang gửi…» and is disabled (busy button); the list, the ticks on all pages and «Đã chọn <n> sách» stay; no Skeleton (SR-018). |
| load-error | Opening/reloading the list failed, or the Library Internal System did not answer the staff-role check: MSG-04 plus Thử lại; keep known book data and selection; the session is kept (FR-04-20, FR-04-23). |
| warning | Some selected titles lack QR: per-book Row notices and summary warning count. The eligible books alone go to the preview. |
| page-2 | Last page of the sample (five rows); keep ticks from page 1 and count selections across both pages. |
| reprint | Đã in nhãn filter; select existing labelled titles for In lại nhãn; no new QR code. |
| reprint-empty | Chưa có sách nào được in nhãn. Hãy chọn Chưa in nhãn để in nhãn lần đầu. |
| reprint-error | In lại nhãn with no selected book: same selection Banner; stay on Đã in nhãn and produce no sheet (AD-UC-10 s19). |
| success | After Đã in xong, the three printed titles are removed from Chưa in nhãn, their ticks cleared, count zero, Toast Đã ghi nhận in nhãn cho 3 sách. |
| reprint-success | After confirming the reprint: keep Đã in nhãn and every existing book, clear ticks, show Đã ghi nhận in lại nhãn cho 1 sách. |
| partial-success | After confirming the partial two-label sheet: remove only the two printed titles; the omitted book and its Row notice remain, its tick is retained, selected count 1, success Toast for 2 books. |
| multipage-success | After confirming all 25 labels: no awaiting title remains in this sample; Empty state plus success Toast for 25 books, with no stale pagination or selection controls. |

| State | Image files |
| --- | --- |
| default | [s-f02-03.png](../img/s-f02-03/s-f02-03.png), [s-f02-03-numbered.png](../img/s-f02-03/s-f02-03-numbered.png) |
| empty | [s-f02-03-empty.png](../img/s-f02-03/s-f02-03-empty.png), [s-f02-03-empty-numbered.png](../img/s-f02-03/s-f02-03-empty-numbered.png) |
| loading | [s-f02-03-loading.png](../img/s-f02-03/s-f02-03-loading.png), [s-f02-03-loading-numbered.png](../img/s-f02-03/s-f02-03-loading-numbered.png) |
| error | [s-f02-03-error.png](../img/s-f02-03/s-f02-03-error.png), [s-f02-03-error-numbered.png](../img/s-f02-03/s-f02-03-error-numbered.png) |
| error-2 | [s-f02-03-error-2.png](../img/s-f02-03/s-f02-03-error-2.png), [s-f02-03-error-2-numbered.png](../img/s-f02-03/s-f02-03-error-2-numbered.png) |
| error-3 | [s-f02-03-error-3.png](../img/s-f02-03/s-f02-03-error-3.png), [s-f02-03-error-3-numbered.png](../img/s-f02-03/s-f02-03-error-3-numbered.png) |
| sending | [s-f02-03-sending.png](../img/s-f02-03/s-f02-03-sending.png), [s-f02-03-sending-numbered.png](../img/s-f02-03/s-f02-03-sending-numbered.png) |
| warning | [s-f02-03-warning.png](../img/s-f02-03/s-f02-03-warning.png), [s-f02-03-warning-numbered.png](../img/s-f02-03/s-f02-03-warning-numbered.png) |
| page-2 | [s-f02-03-page-2.png](../img/s-f02-03/s-f02-03-page-2.png), [s-f02-03-page-2-numbered.png](../img/s-f02-03/s-f02-03-page-2-numbered.png) |
| reprint | [s-f02-03-reprint.png](../img/s-f02-03/s-f02-03-reprint.png), [s-f02-03-reprint-numbered.png](../img/s-f02-03/s-f02-03-reprint-numbered.png) |
| reprint-empty | [s-f02-03-reprint-empty.png](../img/s-f02-03/s-f02-03-reprint-empty.png), [s-f02-03-reprint-empty-numbered.png](../img/s-f02-03/s-f02-03-reprint-empty-numbered.png) |
| success | [s-f02-03-success.png](../img/s-f02-03/s-f02-03-success.png), [s-f02-03-success-numbered.png](../img/s-f02-03/s-f02-03-success-numbered.png) |
| reprint-error | [s-f02-03-reprint-error.png](../img/s-f02-03/s-f02-03-reprint-error.png), [s-f02-03-reprint-error-numbered.png](../img/s-f02-03/s-f02-03-reprint-error-numbered.png) |
| load-error | [s-f02-03-load-error.png](../img/s-f02-03/s-f02-03-load-error.png), [s-f02-03-load-error-numbered.png](../img/s-f02-03/s-f02-03-load-error-numbered.png) |
| reprint-success | [s-f02-03-reprint-success.png](../img/s-f02-03/s-f02-03-reprint-success.png), [s-f02-03-reprint-success-numbered.png](../img/s-f02-03/s-f02-03-reprint-success-numbered.png) |
| partial-success | [s-f02-03-partial-success.png](../img/s-f02-03/s-f02-03-partial-success.png), [s-f02-03-partial-success-numbered.png](../img/s-f02-03/s-f02-03-partial-success-numbered.png) |
| multipage-success | [s-f02-03-multipage-success.png](../img/s-f02-03/s-f02-03-multipage-success.png), [s-f02-03-multipage-success-numbered.png](../img/s-f02-03/s-f02-03-multipage-success-numbered.png) |
| States overview | [s-f02-03-states.png](../img/s-f02-03/s-f02-03-states.png) |

## Actions and where they go

Chọn cả trang selects/deselects only the current page; preserve other-page ticks. Pagination shows 20 titles per page in primary floor → room → shelf order. Change filter → page 1, clear ticks. In nhãn / In lại nhãn require a selection and current staff role. Exclude and identify missing-QR titles using Row notices, then open M-F02-03-01 only if eligible labels remain. Back → S-F04-01; Đăng xuất/withdrawn staff role → S-F00-03 (FR-04-21, FR-04-23). A returning catalogue title keeps its QR/printed status.

These files are design mockups. They call no backend; selection, pagination, filter change and page scrolling are demonstrable.

## Sample and return checks

The 25-label fixture reuses 17 physical-book titles from the reader screens and eight existing Ha physical-book titles. It excludes online-only titles. Selected rows (20 + 5), all-page count (25), and printed label titles (24 + 1) agree.

Đóng and Esc restore the same filter, current list page and exact selection, including selections on other pages. Reprint confirmation stays on Đã in nhãn, keeps the book records and clears the ticks. For a partial first print, remove only titles actually on the sheet and retain the omitted selection; after all 25 labels are confirmed, show the empty awaiting-list state.

## Open questions

None.
