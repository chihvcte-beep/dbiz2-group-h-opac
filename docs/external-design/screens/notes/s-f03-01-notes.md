# Wireframe notes: S-F03-01 Access-format filter and results

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v1.6 (numbers, names and component types match the screen spec, 06/12/2026) · Author: Nhi

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back navigation | Screen header | Accessible name: “Quay lại”. Return to where the reader opened the filter: the existing OPAC catalogue / search results, or `S-F03-06`. | — |
| 2 | Screen title | Screen header | “Lọc theo hình thức”. | — |
| 3 | Access-format selector | Segmented control | Control label «Chọn hình thức truy cập» above it. Exactly three choices: “Trực tuyến”, “Bản giấy”, “Cả hai”. “Cả hai” means books that have both a physical copy and an online version. | FR-03-12 |
| 4 | Matching book results | Book row | Book cover, title, author and the Format label(s) (icon + word, never colour alone); matching books from the whole synced catalogue. | FR-03-12 |
| 5 | No-results message | Empty state | “Không tìm thấy sách. Hãy chọn hình thức khác.” Keep the selector available so the reader can choose another format. | FR-03-23 |
| 6 | Online-book link | Text link | «Mở trên OPAC»; opens the online book on the existing OPAC with the link returned in the results. The anonymous log (FR-03-13) and the reading-history entry (FR-03-02) are Could and run in the background only when built. | FR-03-12 |
| 7 | Page status | Page status | «Trang n / m» between the Pagination buttons. | FR-03-12 |
| 8 | Load error | Banner | MSG-04: “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” Keep data already shown. | FR-04-20 |
| 9 | Try again | Secondary button | “Thử lại”. Retry the request that failed for the selected access format; after a failed «Trang sau» / «Trang trước», load the page the reader asked for while the page shown stays. | FR-04-20 |
| 10 | Pagination | Pagination | «Trang trước» / «Trang sau», 20 results per page. | FR-03-12 |
| 11 | Loading results | Skeleton | Book-row-shaped placeholders: a 48×72px cover block and two text lines per row; no loading text (MSG-05). | FR-03-12 |

## States drawn

| State | Image | Numbered image | What the user sees | Source / FR |
|---|---|---|---|---|
| Default | [s-f03-01.png](../img/s-f03-01/s-f03-01.png) | [s-f03-01-numbered.png](../img/s-f03-01/s-f03-01-numbered.png) | The three access-format choices are visible. No option is selected on first entry; matching results appear after the reader chooses a format. | UC-03 · FR-03-12 |
| Empty (no data) | [s-f03-01-empty.png](../img/s-f03-01/s-f03-01-empty.png) | [s-f03-01-empty-numbered.png](../img/s-f03-01/s-f03-01-empty-numbered.png) | No matching books are found. Show the empty-state sentence once and keep the selector available for another choice. | AD-UC-03 d1 [No], s3 · FR-03-23 |
| Loading | [s-f03-01-loading.png](../img/s-f03-01/s-f03-01-loading.png) | [s-f03-01-loading-numbered.png](../img/s-f03-01/s-f03-01-loading-numbered.png) | Skeleton (`#11`) in the shape of Book rows while the system retrieves books for the selected access format. No loading text. | System step s1 · FR-03-12; MSG-05 |
| Error | [s-f03-01-error.png](../img/s-f03-01/s-f03-01-error.png) | [s-f03-01-error-numbered.png](../img/s-f03-01/s-f03-01-error-numbered.png) | Shared MSG-04 banner and “Thử lại” action. Retain the selected format and any data already shown. | FR-04-20 |
| Success / confirmation (results) | [s-f03-01-success.png](../img/s-f03-01/s-f03-01-success.png) | [s-f03-01-success-numbered.png](../img/s-f03-01/s-f03-01-success-numbered.png) | Matching books appear on S-F03-01 with format labels. The example shows one physical book and one online book. The result list stays on this screen while the reader changes the format or finishes filtering. The mockup shows a shortened sample of 4 rows per page; the product shows 20 rows per page. | AD-UC-03 d1 [Yes], s2 · FR-03-12 |
| Next page | [s-f03-01-page-2.png](../img/s-f03-01/s-f03-01-page-2.png) | [s-f03-01-page-2-numbered.png](../img/s-f03-01/s-f03-01-page-2-numbered.png) | The next 20 matching books for the same format; the selector stays as chosen; «Trang n / m» (`#7`) shows the page. The mockup shows a shortened sample of 4 rows per page; the product shows 20 rows per page. | FR-03-12 |

## Actions and where they go

| Element / event | User action / system event | Result / destination |
|---|---|---|
| Back button | Reader taps Back | Existing OPAC catalogue / search results (exit destination), or `S-F03-06` when opened from the chatbot. |
| Access-format selector | Reader chooses “Trực tuyến”, “Bản giấy” or “Cả hai” | System retrieves matching books from the whole synced catalogue; results update on S-F03-01. |
| Choose another format | Reader changes the selected format after an empty state or results | Stay on S-F03-01; retrieve and display the new matching results from page 1. A request of the previous format still loading, also one started by “Thử lại”, is ignored. |
| Physical book row | Reader opens a physical book result | Existing OPAC Book Detail (exit destination); the current project does not create another book-detail screen here. |
| Online book row | Reader opens an online book result | Current OPAC online-book page (existing destination; no new viewer or download function is built here). |
| Online book opened | System records the book and time without reader identity | Background action s4 · FR-03-13 (Could, only when built). |
| Library-card sign-in check | System checks whether the reader is signed in with a library card | If Yes, add the book to reading history (s5 · FR-03-02); if No, do not add a history entry. These are background actions, not visible UI elements. |
| Retry | Reader taps “Thử lại” | Retry the request that failed for the selected format (after a failed page change, the page the reader asked for); stay on S-F03-01. |

## Open questions

None.
