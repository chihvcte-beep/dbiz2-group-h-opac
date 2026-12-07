# Screen Spec: S-F02-03 QR code label printing

| Field | Value |
| --- | --- |
| Screen ID | S-F02-03 |
| Screen name | QR code label printing |
| Actor | On-site Staff |
| Priority | Must |
| Feature | F-02 Reviews & QR |
| Activity diagrams | [AD-UC-10](../../../activity/ad-uc-10.md) |
| Mockup image | [s-f02-03.png](../img/s-f02-03/s-f02-03.png) |
| Status | Reviewed |
| Frame width | 1280px, export 1x |
| Wireframe source | [s-f02-03.html](../src/s-f02-03.html) · modal M-F02-03-01: states `#modal`, `#partial`, `#modal-reprint`, `#modal-multipage`, `#modal-multipage-page-2`, `#modal-sending`, `#modal-error`, `#modal-error-2` of the same file |
| Wireframe notes | [s-f02-03-notes.md](../notes/s-f02-03-notes.md), [m-f02-03-01-notes.md](../notes/m-f02-03-01-notes.md) (same element numbers as section 3) |
| Author | Hà |
| UI conventions | v0.16, 04/12/2026 |
| Sequence diagram | [SD-UC-10](../../../use-case/sd-uc-10.md) |
| Use case | UC-10, [use-case inventory](../../../use-case/use-case-diagram.md) |

## 1. Purpose

**Shown when:** Signed-in On-site Staff choose Print QR labels on S-F04-01. The screen opens on the filter «Chưa in nhãn»; «Đã in nhãn» lists the books whose label can be reprinted for another copy.

**The user leaves this screen when:** Back opens S-F04-01. «Đăng xuất» ends the staff session and opens S-F00-03 (FR-04-21). Producing a label sheet opens the existing M-F02-03-01 overlay; choosing «Đã in xong» or «Đóng» in it keeps staff on S-F02-03.

**Which books are listed:** the physical books in the synced catalogue that have never had a QR label printed. Books added since the last catalogue sync appear here and stay until their label is printed (FR-02-23). A book counts as label-printed only when staff choose «Đã in xong» in M-F02-03-01; «Đóng» or a failed print records nothing and the books stay listed.

**Which books are listed under «Đã in nhãn»:** the physical books already recorded as label-printed. All copies of a title share one QR code, so a reprint generates no new code and the label carries no shelf location (FR-02-07, FR-02-25).

**25-label sample fixture:** reuse all 17 physical-book titles available in the other screen fixtures, plus eight physical-book titles already present in Ha’s existing fixtures, to obtain 25 distinct titles. Online-only titles are excluded. All 20 rows on the first list page are ticked; the other five selected titles are stored on list page 2. The sheet contains exactly the same 25 titles, 24 on A4 page 1 and one on A4 page 2. These are design sample records, not a claim about the live library catalogue.

## 2. Mockup

![S-F02-03](../img/s-f02-03/s-f02-03.png)

![S-F02-03 numbered](../img/s-f02-03/s-f02-03-numbered.png)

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

### Modal images

![M-F02-03-01](../img/m-f02-03-01/m-f02-03-01.png)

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

## 3. Element inventory

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row); a floating Toast is numbered last. Match a number against the table for that same state; the same tables are in [s-f02-03-notes.md](../notes/s-f02-03-notes.md) and [m-f02-03-01-notes.md](../notes/m-f02-03-01-notes.md), and the circles in [s-f02-03.html](../src/s-f02-03.html). Only the first Book row is numbered; the other rows repeat its pattern. Every Row notice is numbered.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 9 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 10 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 11 | Selection counter | Selection counter | «Đã chọn 0 sách», ticks on all pages. | Yes | none |
| 12 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |

<details>
<summary>empty — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Empty list | Empty state | MSG-11: «Tất cả sách bản giấy đã được in nhãn. Sách mới sẽ hiện ở đây sau lần đồng bộ danh mục tiếp theo.» | Yes | none |

</details>

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | List loading | Skeleton | MSG-05: Book-row-shaped blocks (cover block + two lines), no text. | Yes | none |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Message | Banner | Error: «Hãy chọn ít nhất 1 sách bản giấy.» | No | none |
| 6 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 7 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 9 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 10 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 11 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 12 | Selection counter | Selection counter | «Đã chọn 0 sách», ticks on all pages. | Yes | none |
| 13 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Message | Banner | Warning: «2 sách chưa có mã QR nên chưa in được.» | No | none |
| 6 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 7 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 9 | No QR code | Row notice | Warning: «Sách này chưa có mã QR nên chưa in được.» In place of the Shelf location line of that row: 20px warning icon + small `colour/warning-text` text, no box. | No | none |
| 10 | No QR code | Row notice | Warning: «Sách này chưa có mã QR nên chưa in được.» In place of the Shelf location line of that row: 20px warning icon + small `colour/warning-text` text, no box. | No | none |
| 11 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 12 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 13 | Selection counter | Selection counter | «Đã chọn 2 sách», ticks on all pages. | Yes | none |
| 14 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Message | Banner | Error, MSG-20: «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» | No | none |
| 6 | Try again | Secondary button | «Thử lại» inside the Banner; repeats the same request. | Yes | none |
| 7 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 8 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 9 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 10 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 11 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 12 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 13 | Selection counter | Selection counter | «Đã chọn 2 sách», ticks on all pages. | Yes | none |
| 14 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>sending — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 9 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 10 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 11 | Selection counter | Selection counter | «Đã chọn 2 sách», ticks on all pages. | Yes | none |
| 12 | Print labels | Primary button | Busy button: «Đang gửi…», disabled while the sheet request is sent; no Skeleton. | Yes | none |

</details>

<details>
<summary>warning — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Message | Banner | Warning: «1 sách chưa có mã QR nên chưa in được.» | No | none |
| 6 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 7 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 9 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 10 | No QR code | Row notice | Warning: «Sách này chưa có mã QR nên chưa in được.» In place of the Shelf location line of that row: 20px warning icon + small `colour/warning-text` text, no box. | No | none |
| 11 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 12 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 13 | Selection counter | Selection counter | «Đã chọn 3 sách», ticks on all pages. | Yes | none |
| 14 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>page-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Good to Great». One per row. | Yes | Ticks are kept across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Good to Great» — «Jim Collins». The same pattern repeats for every listed title. | Yes | none |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 3 · Phòng R-301 · Kệ S-21». | Yes | none |
| 9 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 10 | Page status | Page status | «Trang 2 / 2» | Yes | none |
| 11 | Selection counter | Selection counter | «Đã chọn 2 sách», ticks on all pages. | Yes | none |
| 12 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>reprint — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Đã in nhãn» selected. | Yes | none |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Applied Corporate Finance». One per row. | Yes | Ticks are kept across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Applied Corporate Finance» — «Hoàng Văn Nam». The same pattern repeats for every listed title. | Yes | none |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 9 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 10 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 11 | Selection counter | Selection counter | «Đã chọn 1 sách», ticks on all pages. | Yes | none |
| 12 | Reprint labels | Primary button | «In lại nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>reprint-empty — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Đã in nhãn» selected. | Yes | none |
| 5 | Empty list | Empty state | «Chưa có sách nào được in nhãn. Hãy chọn Chưa in nhãn để in nhãn lần đầu.» | Yes | none |

</details>

<details>
<summary>success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 9 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 10 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 11 | Selection counter | Selection counter | «Đã chọn 0 sách», ticks on all pages. | Yes | none |
| 12 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |
| 13 | Done | Toast | Success: «Đã ghi nhận in nhãn cho 3 sách.» Floating, numbered last. | No | none |

</details>

<details>
<summary>reprint-error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Đã in nhãn» selected. | Yes | none |
| 5 | Message | Banner | Error: «Hãy chọn ít nhất 1 sách bản giấy.» | No | none |
| 6 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 7 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Applied Corporate Finance». One per row. | Yes | Ticks are kept across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Applied Corporate Finance» — «Hoàng Văn Nam». The same pattern repeats for every listed title. | Yes | none |
| 9 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 10 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 11 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 12 | Selection counter | Selection counter | «Đã chọn 1 sách», ticks on all pages. | Yes | none |
| 13 | Reprint labels | Primary button | «In lại nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>load-error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Message | Banner | Error, MSG-04: «Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.» | No | none |
| 6 | Try again | Secondary button | «Thử lại» inside the Banner; repeats the same request. | Yes | none |
| 7 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 8 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 9 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 10 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 11 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 12 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 13 | Selection counter | Selection counter | «Đã chọn 2 sách», ticks on all pages. | Yes | none |
| 14 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |

</details>

<details>
<summary>reprint-success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Đã in nhãn» selected. | Yes | none |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Applied Corporate Finance». One per row. | Yes | Ticks are kept across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Applied Corporate Finance» — «Hoàng Văn Nam». The same pattern repeats for every listed title. | Yes | none |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 9 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 10 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 11 | Selection counter | Selection counter | «Đã chọn 0 sách», ticks on all pages. | Yes | none |
| 12 | Reprint labels | Primary button | «In lại nhãn»; enabled even with no tick, checked on press. | Yes | none |
| 13 | Done | Toast | Success: «Đã ghi nhận in lại nhãn cho 1 sách.» Floating, numbered last. | No | none |

</details>

<details>
<summary>partial-success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Select page | Checkbox | «Chọn cả trang»: ticks or unticks the rows of the page shown only. | Yes | Affects only the page shown; ticks on other pages are kept. |
| 6 | Select book | Checkbox | Row checkbox; accessible name = book title, sample «Essentials of Library Science». One per row. | Yes | Ticks are kept across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label «Bản giấy». Sample «Essentials of Library Science» — «Đỗ Khánh Linh». The same pattern repeats for every listed title. | Yes | none |
| 8 | Shelf location | Shelf location line | Primary shelf location returned by the sync; sample «Tầng 1 · Phòng R-101 · Kệ S-05». | Yes | none |
| 9 | No QR code | Row notice | Warning: «Sách này chưa có mã QR nên chưa in được.» In place of the Shelf location line of that row: 20px warning icon + small `colour/warning-text` text, no box. | No | none |
| 10 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 rows per page; «Trang trước» disabled on page 1, «Trang sau» on the last page. | Yes | none |
| 11 | Page status | Page status | «Trang 1 / 2» | Yes | none |
| 12 | Selection counter | Selection counter | «Đã chọn 1 sách», ticks on all pages. | Yes | none |
| 13 | Print labels | Primary button | «In nhãn»; enabled even with no tick, checked on press. | Yes | none |
| 14 | Done | Toast | Success: «Đã ghi nhận in nhãn cho 2 sách.» Floating, numbered last. | No | none |

</details>

<details>
<summary>multipage-success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại»; opens S-F04-01. | Yes | none |
| 2 | Title | Screen header | «In nhãn mã QR» | Yes | none |
| 3 | Sign out | Secondary button | «Đăng xuất» on the right of the Screen header. | Yes | none |
| 4 | Label status filter | Segmented control | «Chưa in nhãn» / «Đã in nhãn»; «Chưa in nhãn» selected. | Yes | none |
| 5 | Empty list | Empty state | MSG-11: «Tất cả sách bản giấy đã được in nhãn. Sách mới sẽ hiện ở đây sau lần đồng bộ danh mục tiếp theo.» | Yes | none |
| 6 | Done | Toast | Success: «Đã ghi nhận in nhãn cho 25 sách.» Floating, numbered last. | No | none |

</details>

### 3.1 Modal M-F02-03-01

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | Yes | none |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. While the confirmation is sent it shows «Đang gửi…» and is disabled (`modal-sending`). | Yes | none |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

<details>
<summary>partial — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «2 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | Left out | Banner | Warning: «1 sách chưa có mã QR nên chưa in được.» The title is named by its Row notice on S-F02-03. | No | none |
| 5 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | Yes | none |
| 6 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 7 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | Yes | none |
| 8 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

</details>

<details>
<summary>modal-reprint — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «1 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | A4 preview | Label sheet | Reprint: existing QR code, title and «Quét để xem thông tin và đánh giá»; no shelf location. A4 portrait, 3 × 8 labels of 70 × 37 mm. | Yes | none |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | Yes | none |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

</details>

<details>
<summary>modal-multipage — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 1 / 2»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «25 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | Yes | none |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | Yes | none |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

</details>

<details>
<summary>modal-multipage-page-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 2 / 2»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «25 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | Yes | none |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 6 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | Yes | none |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

</details>

<details>
<summary>modal-sending — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. | Yes | none |
| 5 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 6 | Printed | Secondary button | Busy button: «Đang gửi…», disabled while «Đã in xong» is sent; no Skeleton. | Yes | none |
| 7 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

</details>

<details>
<summary>modal-error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | Not sent | Banner | Error, MSG-20: «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» Inside the preview, above the sheet. Nothing is recorded. | No | none |
| 5 | Try again | Secondary button | «Thử lại» inside the Banner; repeats the same «Đã in xong» send. | Yes | none |
| 6 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. The sheet stays as it was. | Yes | none |
| 7 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 8 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | Yes | none |
| 9 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

</details>

<details>
<summary>modal-error-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Xem trước trang nhãn mã QR»; staff modal 32px from the top, scrolls inside. | Yes | none |
| 2 | Sheet page | Page status | «Trang 1 / 1»: A4 page of the sheet shown. | Yes | none |
| 3 | Label count | Count text | «3 nhãn»: labels on the sheet, all A4 pages. | Yes | none |
| 4 | No answer | Banner | Error, MSG-04: «Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.» The Library Internal System did not answer the staff-role check at «Đã in xong»; the session is kept and nothing is recorded. | No | none |
| 5 | Try again | Secondary button | «Thử lại» inside the Banner; checks the staff role again and repeats «Đã in xong». | Yes | none |
| 6 | A4 preview | Label sheet | QR code, title (max 2 lines), primary Shelf location line and «Quét để xem thông tin và đánh giá»; one label per title. A4 portrait, 3 × 8 labels of 70 × 37 mm; the room phrase starts on a new line and «Phòng R-101» never breaks. The sheet stays as it was. | Yes | none |
| 7 | Close | Secondary button | «Đóng»; Esc does the same. Records nothing; ticks kept. | Yes | none |
| 8 | Printed | Secondary button | «Đã in xong»: records every book on the sheet and writes the audit entry. | Yes | none |
| 9 | Print | Primary button | «In»: opens the browser print dialog; records nothing by itself. | Yes | none |

</details>

Staff preview is 32px from the top, with internal scrolling and visible actions; it is wider than the 540px staff modal because it shows an A4 page ([UI conventions v0.16 §3 Modal](../../ui/ui-conventions.md#3-components-use-these-names-in-every-screen-spec)). QR images in this design are non-scannable sample placeholders.

## 4. States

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

### Modal states

| State | What the user sees / trigger |
| --- | --- |
| modal | Three first-print labels on A4; Page status «Trang 1 / 1» and Count text «3 nhãn» are separate; «Đóng» / «Đã in xong» / «In» actions. |
| partial | Three titles ticked, one without a QR code: two labels, warning Banner with the count; the omitted title keeps its Row notice on S-F02-03 (FR-02-18). Nothing is recorded yet. |
| modal-reprint | Existing QR and book title, no shelf location. |
| modal-multipage | 25 labels; two actual A4 sheets with 24 + 1 filled slots; Trang 1 / 2 and 25 nhãn. |
| modal-multipage-page-2 | Same two-sheet preview scrolled to the second A4 page, containing the 25th label; Trang 2 / 2. |
| Empty | Not applicable: no sheet is produced without eligible selected books. |
| modal-sending | After «Đã in xong», while the confirmation is sent: «Đã in xong» shows «Đang gửi…» and is disabled (busy button); the sheet, «Đóng» and «In» stay; no Skeleton (SR-018). |
| modal-error | «Đã in xong» could not be sent (network or server error): error Banner MSG-20 with «Thử lại» above the sheet, inside the preview; the sheet and the ticks on S-F02-03 are kept and no book is recorded as label-printed. «Thử lại» repeats the same send (FR-04-20). |
| modal-error-2 | The Library Internal System did not answer the staff-role check at «Đã in xong»: error Banner MSG-04 with «Thử lại» above the sheet; the staff session, the sheet and the ticks are kept and no book is recorded as label-printed. If the check finds the role withdrawn instead, no state is shown here: the session ends and S-F00-03 opens (FR-04-23, SR-011). |
| Loading | Sheet preparation is represented on the parent (`sending`). |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
| --- | --- | --- | --- | --- |
| 1 | S-F02-03 › Back | Return to the staff page. | Return to the linked preceding screen. | S-F04-01 |
| 2 | S-F02-03 › Select physical books | Check or uncheck books (AD-UC-10 a1). | Update the selected physical books, keep ticks made on other pages and update «Đã chọn <n> sách» with the total across all pages. | stays |
| 3 | S-F02-03 › Pagination | Move between pages of physical books. | Show the next or preceding 20 books awaiting a label, in floor → room → shelf order; keep all ticks (FR-02-23). | stays |
| 4 | S-F02-03 › Print labels | Build a sheet with Print labels (AD-UC-10 a2). Include only eligible checked books (from every page) and show omitted titles with Row notices. | Recheck the staff session/role. Require selection, omit books without QR codes and show their titles with Row notices. If eligible books remain, build the sheet (one label per book title) and open M-F02-03-01; otherwise stay. Nothing is recorded as label-printed and no audit entry is written at this point (FR-02-08). | M-F02-03-01 / stays |
| 5 | S-F02-03 › Print labels | Recheck staff session before creating a sheet (FR-04-08). | If the staff session is no longer valid, produce no sheet and open staff sign-in. | S-F00-03 |
| 6 | S-F02-03 › Try again | Retry after a network failure. | Retry the failed request while retaining displayed data and entered values (FR-04-20). | stays |
| 7 | M-F02-03-01 › Print | Open the browser print dialog (AD-UC-10 a5). | Open the browser print dialog for the A4 3 × 8 decal sheet (AD-UC-10 a5). | Browser print dialog (exit) |
| 8 | M-F02-03-01 › Close | Dismiss the preview without confirming, e.g. after a failed print (AD-UC-10 a9). | Dismiss the preview and restore the exact origin list, active filter, current page and all-page selection. Đóng and Esc have the same effect. Record nothing: the books on the sheet stay in the list, their ticks are kept and «Đã chọn <n> sách» is unchanged, so staff can print again. | S-F02-03 |
| 9 | S-F02-03 › Sign out | Choose «Đăng xuất» in the header. | End the staff session and open the staff sign-in screen (FR-04-21). | S-F00-03 |
| 10 | M-F02-03-01 › Printed | Choose «Đã in xong» after the labels came out of the printer (AD-UC-10 a8). | Record that a label has been printed for each book on the sheet, write the print audit entry (FR-04-12), close the preview and restore S-F02-03: those books no longer appear in the list, their ticks are cleared and «Đã chọn <n> sách» is updated (FR-02-08). On a reprint: write the audit entry only; the books stay in the «Đã in nhãn» list (FR-02-25). | S-F02-03 |
| 11 | S-F02-03 › Label status filter | Choose «Chưa in nhãn» or «Đã in nhãn» (AD-UC-10 d13, a11). | Show that list from page 1 and clear the ticks (FR-02-23, FR-02-25). | stays |
| 12 | S-F02-03 › In lại nhãn | Build a reprint sheet from the ticked labelled books (AD-UC-10 a13). | Recheck the staff session/role and require at least one book (FR-02-17). Build the sheet from the existing QR codes, with no new code and no shelf location, and open M-F02-03-01 (FR-02-25). | M-F02-03-01 / stays |
| 13 | S-F02-03 › Chọn cả trang | Tick or untick the current page. | Affect up to 20 physical books on this page only; preserve ticks on other pages and update the all-page count; mixed state if only some rows are selected. | stays |
| 14 | M-F02-03-01 › Try again | Choose «Thử lại» in the preview after MSG-20 or MSG-04. | Repeat the same «Đã in xong»: check the staff role again, then record the books on the sheet as in row 10. The sheet and the ticks stay until it succeeds (FR-04-20, FR-04-23). | S-F02-03 / stays |
| 15 | M-F02-03-01 › Printed | Choose «Đã in xong» when the staff role has been withdrawn. | Record nothing, end the staff session and open the staff sign-in screen (FR-04-23). | S-F00-03 |

## 6. Screen-level rules

| Rule ID | Rule | Source |
| --- | --- | --- |
| SR-001 | Check valid staff session and role when opening the screen and again before producing the sheet. Without them open S-F00-03. | FR-04-08; AD-UC-10 d0 |
| SR-002 | Print labels with no selection produces no sheet and shows “Hãy chọn ít nhất 1 sách bản giấy.” | FR-02-17 |
| SR-003 | List the title of every selected book without a QR code and omit it. If none are eligible, produce no sheet. | FR-02-18; AD-UC-10 d3, d4 |
| SR-004 | With three selected books and one missing QR code, the preview contains two labels and names the omitted book. | AD-UC-10 acceptance test d3 [No] → d4 [Yes] |
| SR-005 | Produce the printable sheet before the preview is shown. Producing the sheet does not record any book as label-printed and writes no audit entry. The audit entry (actor, action, time) is written when staff choose «Đã in xong» (see SR-012). | FR-02-08, FR-04-12; AD-UC-10 s4, s13, s5 |
| SR-006 | List only the physical books in the synced catalogue that have never had a QR label printed, 20 per page, ordered by floor, then room code, then shelf code (the walking order along the shelves). For a title whose copies sit on several shelves, use the book's primary shelf location returned by the sync — the same location shown on S-F01-01. Books new since the last sync stay listed until their label is recorded as printed. | FR-02-23 |
| SR-007 | Sheet: A4 portrait decal sheet, 3 columns × 8 rows = 24 labels of 70×37 mm. One label per book title, not per copy. Each label: QR code on the left; on the right the title (max 2 lines, cut with “…”), «Tầng n · Phòng code · Kệ code» (the book's primary shelf location returned by the sync) and the small line “Quét để xem thông tin và đánh giá”. | FR-02-08 |
| SR-008 | In in M-F02-03-01 opens the browser print dialog. «Đã in xong» and «Đóng» both return to the selection screen. «In» is the only Primary button in M-F02-03-01; «Đã in xong» and «Đóng» are Secondary buttons. | FR-02-08; AD-UC-10 a4, a5, a8, a9 |
| SR-009 | Keep existing selections and displayed book data when a request fails; offer retry. | FR-04-20 |
| SR-010 | Ticks are kept when staff change pages; «Đã chọn <n> sách» next to «In nhãn» shows the total ticked on all pages, and In nhãn uses all of them. | §10 Decisions |
| SR-011 | The staff session stays valid until the staff member chooses «Đăng xuất» (no time-out). «Đăng xuất» ends the session and opens S-F00-03. The role checks of SR-001 and of every print, reprint and «Đã in xong» ask the Library Internal System again: a withdrawn role produces no sheet and records nothing, ends the session and opens S-F00-03; no answer from the internal system does not perform the action, shows MSG-04 with «Thử lại» (as in load-error) and keeps the session, ticks and sheet (FR-04-23). A send that fails on the network (the request never reached the system) shows MSG-20 instead (FR-04-20). At «Đã in xong» both messages show inside M-F02-03-01 (`modal-error-2` for MSG-04, `modal-error` for MSG-20). | FR-04-20; FR-04-21; FR-04-23 |
| SR-012 | A book is recorded as label-printed only when staff choose «Đã in xong» in M-F02-03-01; the record covers each book on that sheet. «Đóng» — including after a failed print — records nothing: the books stay in the list with their ticks kept. | FR-02-08; AD-UC-10 d9, a8, s13 |
| SR-013 | One QR code per book title, shared by all its copies. A reprint uses the existing code, generates no new code, prints no shelf location and does not change the book's label status. Its «Đã in xong» writes the audit entry. | FR-02-07, FR-02-25, FR-04-12 |
| SR-014 | A sheet holds 24 labels per A4 page. More than 24 eligible books continue on further A4 pages; «Đã in xong» records every book on all pages. | FR-02-08 |
| SR-015 | A title removed from and later returned to the synced catalogue retains its QR code and label-printed status. It enters Chưa in nhãn only if it has never been printed. | ADR-004; BR-21 |
| SR-016 | Chọn cả trang affects only the page shown (up to 20 rows). Preserve all other-page selections. A filter change clears ticks and returns to page 1. | §10 Decisions |
| SR-017 | A no-QR Row notice replaces that title’s shelf-location line, using a warning triangle and no box/background. The warning Banner contains only the omitted count. If no eligible title remains, do not build a sheet. | FR-02-18 |
| SR-018 | Preparing/confirming a sheet is a submitted action: use a disabled busy Đang gửi… control and MSG-20 on send failure. MSG-04 is only a page/list-load failure. Preserve the selection/sheet for retry. Drawn as `sending` and `error-3` («In nhãn») and `modal-sending` and `modal-error` («Đã in xong»). | FR-04-20 |
| SR-019 | Start the room phrase on the next line in a first-print QR label; keep Phòng and its room code together. Keep title and scan hint readable, and use token line heights. | UI conventions §3 Label sheet; requested layout refinement |
| SR-020 | partial is an unconfirmed preview. success is the list after Đã in xong: remove printed titles, clear their ticks, update total and show a success Toast. A reprint confirmation keeps titles in Đã in nhãn and clears ticks. | FR-02-08, FR-02-25 |

## 7. Linked requirements

| FR ID | What this screen does for it |
| --- | --- |
| FR-02-08 | Select, prepare, preview and print QR labels; when staff confirm that the sheet was printed («Đã in xong»), record that a label has been printed for each book on the sheet. |
| FR-02-23 | List physical books awaiting a QR label, 20 per page, ordered by floor, room and shelf code of the book's primary shelf location returned by the sync (new FR). |
| FR-02-25 | List labelled books under «Đã in nhãn» and reprint their existing QR code with no shelf location (new FR). |
| FR-02-17 | Require selection. |
| FR-02-18 | Omit and list books without QR codes. |
| FR-04-08 | Staff role/session check. |
| FR-04-21 | «Đăng xuất» ends the staff session and opens S-F00-03; the session stays valid until then (new FR). |
| FR-04-23 | Staff role checked again before every print, reprint and «Đã in xong»; a withdrawn role ends the session (new FR); no answer from the Library Internal System shows MSG-04 and keeps the session (`load-error`; `modal-error-2` at «Đã in xong»). |
| FR-04-12 | Print audit entry, written when staff choose «Đã in xong». |
| FR-04-20 | MSG-04 when the list cannot load (`load-error`) and MSG-20 when «In nhãn» or «Đã in xong» could not be sent (`error-3`, `modal-error`), each with «Thử lại»; the ticks, the list and the sheet are kept. |

Trace: [UC-10](../../../use-case/use-case-diagram.md) → [AD-UC-10](../../../activity/ad-uc-10.md) → [SD-UC-10](../../../use-case/sd-uc-10.md). Navigation follows [screen-transition](../../screen-transition.md) and [usage-flow](../../usage-flow.md). Component types and messages follow [UI conventions v0.16](../../ui/ui-conventions.md); FR definitions remain in [fr-list](../../../function-list/w1-function-list.md).

## 8. Responsive and accessibility notes

- Staff screen: designed at 1280px. Staff screens are supported from 1280px, the design frame; narrower widths, tablets and phones are not supported ([ui-conventions.md](../../ui/ui-conventions.md), Responsive section).
- Use the shared token fonts with the staff sizes: inputs and controls 40px high, labels and button text 14px, body 16px, small text at least 12px ([ui-conventions.md](../../ui/ui-conventions.md) §6.1). Staff targets are at least 40 × 40px. Text contrast must meet ui-conventions §5.
- Error feedback has a message, icon and error styling. Use visible labels, keyboard focus rings and DOM order matching the inventory. Loading disables duplicate submissions.
- Modal focus enters the dialog, remains within it while open, and returns to its trigger on dismissal. Print is a browser-controlled exit. After closing the preview, return focus to In nhãn.

## 9. Open questions

None.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Which books does S-F02-03 list, in what order, and how are ticks kept? | The physical books in the synced catalogue that have never had a QR label printed; books new since the last sync appear and stay until printed. 20 rows per page, sorted floor → room → shelf (the walking order along the shelves). Ticks are kept across pages, and «Đã chọn <n> sách» next to «In nhãn» counts the ticks on all pages. Decided by the group. | 22/11/2026 | FR-02-23; [ad-uc-10.md](../../../activity/ad-uc-10.md); [s-f02-03-notes.md](../notes/s-f02-03-notes.md) |
| DEC-02 | Are the ticks kept after «Đóng» in M-F02-03-01? | Yes, so staff can print again straight away. Decided by the group. | 22/11/2026 | [m-f02-03-01-notes.md](../notes/m-f02-03-01-notes.md) |
| DEC-03 | Printing a full page needs one tick per book, and the list is sorted by shelf location without showing it. | The Checkbox «Chọn cả trang» above the list ticks or unticks the 20 rows of the page shown (ticks on other pages are kept), and each row shows the book's primary Shelf location line. Proposed by Claude, chosen by Chi. | 03/12/2026 | FR-02-23, FR-02-08; [ad-uc-10.md](../../../activity/ad-uc-10.md) `a1`, `a12` |
| DEC-04 | When staff switch the label filter between «Chưa in nhãn» and «Đã in nhãn», are the ticks kept? | No. Switching either way clears all ticks and returns to page 1: the two lists hold different books, and a kept tick risks printing the wrong label. Ticks are still kept across pages of the same list. Decided by Chi. | 07/12/2026 | [ad-uc-10.md](../../../activity/ad-uc-10.md) (`s11`, `s17`, `d13`, `d17`, `d18`, `d19`); [sd-uc-10.md](../../../use-case/sd-uc-10.md) |
