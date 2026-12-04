# Wireframe notes: S-F02-03 QR code label printing

Actor: On-site Staff · Frame: 1280px × DPR 1 · UI conventions: v0.16 · Author: Ha · Updated: 04/12/2026

Source: [s-f02-03.html](../src/s-f02-03.html). Specification: [S-F02-03](../specs/screen-spec-s-f02-03.md).

## Elements

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row). Match a number against the table for that same state. Repeated book rows reuse the first row’s component pattern; every distinct Row notice is numbered. The Password input includes its Hiện/Ẩn control, not a separate element.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 6 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 8 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 9 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 10 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 11 | Selection counter | Selection counter | Đã chọn 0 sách | Yes | none |
| 12 | Primary button | Primary button | In nhãn | Yes | none |

<details>
<summary>empty — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Empty state | Empty state | Tất cả sách bản giấy đã được in nhãn. Sách mới sẽ hiện ở đây sau lần đồng bộ danh mục tiếp theo. | Yes | none |

</details>

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Skeleton | Skeleton | Grey placeholders shaped like the page/list content being loaded; no text request indicator. | Yes | none |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Banner | Banner | Hãy chọn ít nhất 1 sách bản giấy. | No | none |
| 6 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 7 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 9 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 10 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 11 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 12 | Selection counter | Selection counter | Đã chọn 0 sách | Yes | none |
| 13 | Primary button | Primary button | In nhãn | Yes | none |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Banner | Banner | 2 sách chưa có mã QR nên chưa in được. | No | none |
| 6 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 7 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 9 | Row notice | Row notice | Sách này chưa có mã QR nên chưa in được. | Yes | none |
| 10 | Row notice | Row notice | Sách này chưa có mã QR nên chưa in được. | Yes | none |
| 11 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 12 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 13 | Selection counter | Selection counter | Đã chọn 2 sách | Yes | none |
| 14 | Primary button | Primary button | In nhãn | Yes | none |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Banner | Banner | Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.Thử lại | No | none |
| 6 | Secondary button | Secondary button | Thử lại | Yes | none |
| 7 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 8 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 9 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 10 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 11 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 12 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 13 | Selection counter | Selection counter | Đã chọn 2 sách | Yes | none |
| 14 | Primary button | Primary button | In nhãn | Yes | none |

</details>

<details>
<summary>warning — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Banner | Banner | 1 sách chưa có mã QR nên chưa in được. | No | none |
| 6 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 7 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 9 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 10 | Row notice | Row notice | Sách này chưa có mã QR nên chưa in được. | Yes | none |
| 11 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 12 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 13 | Selection counter | Selection counter | Đã chọn 3 sách | Yes | none |
| 14 | Primary button | Primary button | In nhãn | Yes | none |

</details>

<details>
<summary>page-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 6 | Checkbox | Checkbox | Chọn Good to Great | Yes | Select only a listed physical book; preserve across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Good to GreatJim Collins. Repeated for every listed title. | Yes | none |
| 8 | Shelf location line | Shelf location line | Tầng 3 · Phòng R-301 · Kệ S-21 | Yes | none |
| 9 | Pagination | Pagination | Trang trước Trang 2 / 2 Trang sau | Yes | none |
| 10 | Page status | Page status | Trang 2 / 2 | Yes | none |
| 11 | Selection counter | Selection counter | Đã chọn 2 sách | Yes | none |
| 12 | Primary button | Primary button | In nhãn | Yes | none |

</details>

<details>
<summary>reprint — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 6 | Checkbox | Checkbox | Chọn Applied Corporate Finance | Yes | Select only a listed physical book; preserve across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Applied Corporate FinanceHoàng Văn Nam. Repeated for every listed title. | Yes | none |
| 8 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 9 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 10 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 11 | Selection counter | Selection counter | Đã chọn 1 sách | Yes | none |
| 12 | Primary button | Primary button | In lại nhãn | Yes | none |

</details>

<details>
<summary>reprint-empty — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Empty state | Empty state | Chưa có sách nào được in nhãn. Hãy chọn Chưa in nhãn để in nhãn lần đầu. | Yes | none |

</details>

<details>
<summary>success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 6 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 8 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 9 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 10 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 11 | Selection counter | Selection counter | Đã chọn 0 sách | Yes | none |
| 12 | Primary button | Primary button | In nhãn | Yes | none |
| 13 | Toast | Toast | Đã ghi nhận in nhãn cho 3 sách. | No | none |

</details>

<details>
<summary>reprint-error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Banner | Banner | Hãy chọn ít nhất 1 sách bản giấy. | No | none |
| 6 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 7 | Checkbox | Checkbox | Chọn Applied Corporate Finance | Yes | Select only a listed physical book; preserve across pages. |
| 8 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Applied Corporate FinanceHoàng Văn Nam. Repeated for every listed title. | Yes | none |
| 9 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 10 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 11 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 12 | Selection counter | Selection counter | Đã chọn 1 sách | Yes | none |
| 13 | Primary button | Primary button | In lại nhãn | Yes | none |

</details>

<details>
<summary>load-error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Banner | Banner | Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.Thử lại | No | none |
| 6 | Secondary button | Secondary button | Thử lại | Yes | none |
| 7 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 8 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 9 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 10 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 11 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 12 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 13 | Selection counter | Selection counter | Đã chọn 2 sách | Yes | none |
| 14 | Primary button | Primary button | In nhãn | Yes | none |

</details>

<details>
<summary>reprint-success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 6 | Checkbox | Checkbox | Chọn Applied Corporate Finance | Yes | Select only a listed physical book; preserve across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Applied Corporate FinanceHoàng Văn Nam. Repeated for every listed title. | Yes | none |
| 8 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 9 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 10 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 11 | Selection counter | Selection counter | Đã chọn 0 sách | Yes | none |
| 12 | Primary button | Primary button | In lại nhãn | Yes | none |
| 13 | Toast | Toast | Đã ghi nhận in lại nhãn cho 1 sách. | No | none |

</details>

<details>
<summary>partial-success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Checkbox | Checkbox | Chọn cả trang | Yes | Current-page bulk checkbox affects only that page; keep other-page ticks. |
| 6 | Checkbox | Checkbox | Chọn Essentials of Library Science | Yes | Select only a listed physical book; preserve across pages. |
| 7 | Physical book | Book row | Book catalogue › cover, title, author, Format label. Sample: Essentials of Library ScienceĐỗ Khánh Linh. Repeated for every listed title. | Yes | none |
| 8 | Shelf location line | Shelf location line | Tầng 1 · Phòng R-101 · Kệ S-05 | Yes | none |
| 9 | Row notice | Row notice | Sách này chưa có mã QR nên chưa in được. | Yes | none |
| 10 | Pagination | Pagination | Trang trước Trang 1 / 2 Trang sau | Yes | none |
| 11 | Page status | Page status | Trang 1 / 2 | Yes | none |
| 12 | Selection counter | Selection counter | Đã chọn 1 sách | Yes | none |
| 13 | Primary button | Primary button | In nhãn | Yes | none |
| 14 | Toast | Toast | Đã ghi nhận in nhãn cho 2 sách. | No | none |

</details>

<details>
<summary>multipage-success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | In nhãn mã QR | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Segmented control | Segmented control | Chưa in nhãnĐã in nhãn | Yes | none |
| 5 | Empty state | Empty state | Tất cả sách bản giấy đã được in nhãn. Sách mới sẽ hiện ở đây sau lần đồng bộ danh mục tiếp theo. | Yes | none |
| 6 | Toast | Toast | Đã ghi nhận in nhãn cho 25 sách. | No | none |

</details>

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| default | Chưa in nhãn; Chọn cả trang; 20 physical-book rows in primary shelf order, shelf location per row, Pagination, all-page selection count, enabled In nhãn. |
| empty | No physical books awaiting a first label; explain that new books arrive after catalogue sync. |
| loading | Book-row shaped Skeleton while the list loads; not used for form sending. |
| error | No selected first-print book: Banner Hãy chọn ít nhất 1 sách bản giấy.; no sheet. |
| error-2 | All selected books lack QR: each affected title has a warning Row notice in place of shelf location; summary count in Banner; no sheet. |
| error-3 | Submitted sheet request failed: MSG-20 plus Thử lại; retain selections across all pages. |
| load-error | Opening/reloading the list failed: MSG-04 plus Thử lại; keep known book data and selection. |
| warning | Some selected titles lack QR: per-book Row notices and summary warning count. The eligible books alone go to the preview. |
| partial | M-F02-03-01 with two labels from three selected titles and one omitted title. No printed status is recorded yet. |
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
| warning | [s-f02-03-warning.png](../img/s-f02-03/s-f02-03-warning.png), [s-f02-03-warning-numbered.png](../img/s-f02-03/s-f02-03-warning-numbered.png) |
| page-2 | [s-f02-03-page-2.png](../img/s-f02-03/s-f02-03-page-2.png), [s-f02-03-page-2-numbered.png](../img/s-f02-03/s-f02-03-page-2-numbered.png) |
| partial | [s-f02-03-partial.png](../img/s-f02-03/s-f02-03-partial.png), [s-f02-03-partial-numbered.png](../img/s-f02-03/s-f02-03-partial-numbered.png) |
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

Chọn cả trang selects/deselects only the current page; preserve other-page ticks. Pagination shows 20 titles per page in primary floor → room → shelf order. Change filter → page 1, clear ticks. In nhãn / In lại nhãn require a selection and current staff role. Exclude and identify missing-QR titles using Row notices, then open M-F02-03-01 only if eligible labels remain. Back → S-F04-01; Đăng xuất/withdrawn staff role → S-F00-03. D83: a returning catalogue title keeps its QR/printed status.

These files are design mockups. They store no real credentials, authenticate no user and call no backend. Accepted service responses and saved-origin continuation are specified for the later implementation; local validation, password visibility, selection and page scrolling are demonstrable.

## Sample and return checks

The 25-label fixture reuses 17 physical-book titles from the reader screens and eight existing Ha physical-book titles. It excludes online-only titles. Selected rows (20 + 5), all-page count (25), and printed label titles (24 + 1) agree.

Đóng and Esc restore the same filter, current list page and exact selection, including selections on other pages. Reprint confirmation stays on Đã in nhãn, keeps the book records and clears the ticks. For a partial first print, remove only titles actually on the sheet and retain the omitted selection; after all 25 labels are confirmed, show the empty awaiting-list state.

## Open questions

No new product decision is introduced. Shared v0.16 convention approval and the two staff-spec updates remain with Linh under [task assignment](../../../project/task-assignment-03-12.md).
