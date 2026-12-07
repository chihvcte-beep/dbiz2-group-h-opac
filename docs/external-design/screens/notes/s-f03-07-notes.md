# Wireframe notes: S-F03-07 Book Recommendations

Actor: Reader · Frame: 360px (export 3x = 1080px) · UI conventions: v1.2 (numbers, names and component types match the screen spec and the HTML, 06/12/2026) · Author: Triệu

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back navigation | Screen header | Returns to existing OPAC main menu | — |
| 2 | Screen title | Screen header | “Sách gợi ý cho bạn” | — |
| 3 | Preferences shortcut | Secondary button | “Sở thích” at the right of the header, in every signed-in state (Default, Cold-start, Topped-up, Loading, Error, Empty); opens S-F03-02 any time | — |
| 4 | Section subtitle | Hint text | Small muted text: “Gợi ý được cá nhân hoá dựa trên lịch sử đọc và chủ đề bạn quan tâm.” (displayed in Default and Topped-up states) | FR-03-11 |
| 5 | Recommended book row | Book row | Book catalogue › title, author, book cover image; format label (“Bản giấy” / “Trực tuyến”) with icon. Tapping entire row opens Book Detail on OPAC | FR-01-01, FR-03-11 |
| 6 | Cold-start notice banner | Banner | Info Banner: “Bạn chưa có lịch sử đọc hoặc sở thích. Dưới đây là các sách được bạn đọc quan tâm nhiều nhất qua mã QR.” | FR-03-19 |
| 7 | Set preferences CTA | Text link | “Thiết lập sở thích đọc ngay”; styled as text link with a target at least 44px high inside the cold-start banner leading to S-F03-02 | FR-03-19 |
| 8 | Popular books section title | Section title | “Sách phổ biến” | FR-03-19 |
| 9 | Popular book row | Book row | Most popular books still in the library catalogue, ranked by QR scan count; tapping row opens OPAC Book Detail | FR-03-19 |
| 10 | Supplemented trending books | Book row | Trending books still in the library catalogue, in the same subject category from the last 30 days, integrated into list when personalized matches < 3; each carries the Trend tag #11 | FR-03-20 |
| 11 | Trending mark | Trend tag | «Xu hướng» with trending icon, below the format label, only on books added from trending titles; no recommendation-reason text on any row | FR-03-20 |
| 12 | Loading placeholder | Skeleton | Five Book-row-shaped placeholders (a 48×72px cover block and two text lines each) preserving layout during recommendation computation | MSG-05 |
| 13 | Page-level load error | Banner | Error Banner MSG-04: “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” with “Thử lại” button | FR-04-20 |
| 14 | Sign-in required message | Empty state | MSG-03 body “Gợi ý riêng cho bạn cần tài khoản thẻ thư viện. Hãy đăng nhập để xem.” with lock icon | FR-03-21 |
| 15 | Sign-in button | Primary button | «Đăng nhập» reopens the sign-in prompt M-F00-01 | FR-03-21 |
| 16 | No recommendation message | Empty state | Book icon and «Chưa có sách nào để gợi ý cho bạn lúc này. Bạn chọn chủ đề quan tâm ở nút Sở thích hoặc quay lại sau nhé.»; the next step is the «Sở thích» button (#3) | FR-03-19, FR-03-20 |

## States drawn

| State | Image | Numbered image | What the user sees | FR |
|---|---|---|---|---|
| Default | [s-f03-07.png](../img/s-f03-07/s-f03-07.png) | [s-f03-07-numbered.png](../img/s-f03-07/s-f03-07-numbered.png) | Header with «Sở thích» button; personalised recommendation list (displays up to 10 books; wireframe illustrates representative sample) with format labels. Entire book row is tappable. Numbered image shows #1–#5. | FR-03-11 |
| Cold-start | [s-f03-07-cold-start.png](../img/s-f03-07/s-f03-07-cold-start.png) | [s-f03-07-cold-start-numbered.png](../img/s-f03-07/s-f03-07-cold-start-numbered.png) | Reader has no history/preferences: header with «Sở thích» button, info Banner with “Thiết lập sở thích đọc ngay” text link, followed by popular books list. | FR-03-19 |
| Topped-up | [s-f03-07-topped-up.png](../img/s-f03-07/s-f03-07-topped-up.png) | [s-f03-07-topped-up-numbered.png](../img/s-f03-07/s-f03-07-topped-up-numbered.png) | Fewer than 3 personalised matches: shows personalized books supplemented by trending books in the same subject from the last 30 days; each trending book carries the Trend tag «Xu hướng». When too few trending books exist, only the books found are shown, even 1 or 2. | FR-03-20 |
| Loading | [s-f03-07-loading.png](../img/s-f03-07/s-f03-07-loading.png) | [s-f03-07-loading-numbered.png](../img/s-f03-07/s-f03-07-loading-numbered.png) | Header with «Sở thích» button; Book-row-shaped Skeleton (#12) during recommendation calculation; no loading text. | MSG-05 |
| Error — load failed (`MSG-04`) | [s-f03-07-error.png](../img/s-f03-07/s-f03-07-error.png) | [s-f03-07-error-numbered.png](../img/s-f03-07/s-f03-07-error-numbered.png) | Header with «Sở thích» button; MSG-04 error Banner with “Thử lại” action button. | FR-04-20 |
| Sign-in required | [s-f03-07-sign-in-required.png](../img/s-f03-07/s-f03-07-sign-in-required.png) | [s-f03-07-sign-in-required-numbered.png](../img/s-f03-07/s-f03-07-sign-in-required-numbered.png) | Header has only Back and title. The body shows MSG-03 (#14) and «Đăng nhập» (#15). | FR-03-21 |
| Empty | [s-f03-07-empty.png](../img/s-f03-07/s-f03-07-empty.png) | [s-f03-07-empty-numbered.png](../img/s-f03-07/s-f03-07-empty-numbered.png) | The built list holds no book (no personalised match and no trending book, or no popular book with a QR scan): header with «Sở thích» (#3) and the Empty state (#16) in place of the list. | FR-03-19, FR-03-20 |
| Success | *Not applicable* | — | The screen shows the result list directly; there is no confirmation Toast. | FR-03-11 |

## Actions and where they go

| Element / event | User action / system event | Result / destination |
|---|---|---|
| Open without session | Reader opens S-F03-07 without active session | M-F00-01 (Sign-in prompt modal with MSG-03: “Gợi ý riêng cho bạn cần tài khoản thẻ thư viện. Hãy đăng nhập để xem.”); after sign-in returns to S-F03-07 (FR-03-21) |
| Back navigation | Tap `<` button | Existing OPAC main menu (exit) |
| Sở thích (header Secondary button) | Tap, in any signed-in state | S-F03-02 (Reading history and preferences screen, UC-07), any time |
| Thiết lập sở thích đọc ngay | Tap text link in cold-start banner | S-F03-02 (UC-07) to set preferences; returning rebuilds recommendations |
| Book row (any recommended/popular/trending title) | Tap entire book row | OPAC Book Detail › leads to shelf location S-F01-01 (UC-01) |
| Thử lại (on MSG-04 error) | Tap “Thử lại” button | stays; retries loading recommendations on S-F03-07 |

## Open questions

None.
