# Wireframe notes: S-F03-02 Reading History and Preferences

Actor: Reader · Frame: 360px (export 3x = 1080px) · UI conventions: v0.16 · Author: Trieu

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back navigation | Screen header | Returns to OPAC Personal Area (or S-F03-07 if invoked from recommendations prompt) | — |
| 2 | Screen title | Screen header | “Lịch sử đọc và sở thích” | — |
| 3 | History section title | Section title | “Lịch sử đọc” with count badge (e.g. “3 cuốn”) and subtext | FR-03-01 |
| 4 | Reading history entry | Book row | Book catalogue › title, author, book cover image (D67); loan/read timestamp (e.g. 12/10/2026), format label (“Bản giấy” / “Trực tuyến”) with icon, and reading status badge | FR-03-01, FR-03-02, FR-03-03 |
| 5 | Reading status badge | Status badge | Reading history & preferences › reading status; exactly two valid states: “Đang đọc” (info style, clock icon) or “Đã đọc xong” (success style, check icon) | FR-03-04 |
| 6 | Progress indicator | Progress bar & label | Reading history & preferences › reading progress; numeric percentage (0–100%) and visual progress bar | FR-03-04 |
| 7 | Status selector | Select | Native select dropdown with two choices: “Đang đọc” (Reading) and “Đã đọc xong” (Finished) | FR-03-04 |
| 8 | Progress input | Number input | Integer field (0–100) with “%” suffix; defaults to current reading progress | FR-03-04 |
| 9 | Save progress button | Primary button | “Lưu thay đổi”; single primary button on screen; validates 0 <= progress <= 100% | FR-03-04 |
| 10 | Cancel edit button | Secondary button | “Huỷ”; collapses inline edit panel without changing saved values | — |
| 11 | Update progress trigger | Secondary button | “Cập nhật tiến độ” button on each history card; expands inline edit panel for status & progress | FR-03-04 |
| 12 | Preferences section title | Section title | “Sở thích đọc sách” with subtext “Chọn các chủ đề từ danh mục để hệ thống gợi ý sách phù hợp.” | FR-03-05 |
| 13 | Subject selector | Multi-select chips | One chip per synced catalogue subject: “Kinh tế”, “Marketing”, “Công nghệ thông tin”, “Kỹ năng mềm”, “Văn học”, “Khoa học”; selected chips show fill + check icon (S-F03-02 Q5) | FR-03-05 |
| 14 | Save preferences button | Secondary button | “Lưu thay đổi”; validates selected subjects against catalogue | FR-03-05 |
| 15 | Empty history message | Empty state | MSG-13: “Chưa có lịch sử đọc nào. Sách bạn mượn hoặc đọc trực tuyến sẽ tự động xuất hiện tại đây.” with clock icon (D24) | FR-03-01* |
| 16 | Invalid progress error | Inline error | 2px red border, “!” icon and inline error message directly below input: “Tiến độ đọc phải từ 0% đến 100%. Dữ liệu đã lưu trước đó được giữ nguyên.” | FR-03-22 |
| 17 | Page-level load error | Banner | MSG-04 — “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” with “Thử lại” button | FR-04-20 |
| 18 | Success confirmation | Toast | MSG text: “Đã cập nhật tiến độ đọc.” / “Đã lưu sở thích đọc.” | FR-03-01, FR-03-05 |
| 19 | Loading placeholder | Skeleton | Skeleton cards and lines for reading history entries and subject chips | MSG-05 |
| 20 | Sign-in required message | Empty state | MSG-01 with lock icon | FR-04-08 |
| 21 | Sign-in button | Primary button | «Đăng nhập» reopens the sign-in prompt | FR-04-08 |
| 22 | Show more history | Load more button | «Xem thêm» appends the next 20 rows | FR-03-01 |
| 23 | Save failure | Banner | MSG-20 with «Thử lại», which resends the same save using the retained draft | FR-04-20 |

## States drawn

| State | Image | What the user sees | FR |
|---|---|---|---|
| Default | [s-f03-02.png](../img/s-f03-02/s-f03-02.png), [s-f03-02-numbered.png](../img/s-f03-02/s-f03-02-numbered.png) | Reading history list showing 3 books with format labels, status badges, progress bars, and update triggers. Below is the subject preferences section with subject chips. | FR-03-01, FR-03-04, FR-03-05 |
| Empty | [s-f03-02-empty.png](../img/s-f03-02/s-f03-02-empty.png) | Empty state for reading history with clock icon and guidance; preferences section remains visible and editable. | FR-03-01* |
| Loading | [s-f03-02-loading.png](../img/s-f03-02/s-f03-02-loading.png) | Skeleton cards and lines while history and preferences are being retrieved. | MSG-05 |
| Error (Inline) | [s-f03-02-error.png](../img/s-f03-02/s-f03-02-error.png), [s-f03-02-error-numbered.png](../img/s-f03-02/s-f03-02-error-numbered.png) | User entered invalid progress (e.g. 120%); 2px red border on input, inline error with “!” appears directly under input, previous value (20%) is retained. Also handles invalid subject preferences (AD-UC-07 d4 [No]). | FR-03-22 |
| Error (Page load) | [s-f03-02-error-2.png](../img/s-f03-02/s-f03-02-error-2.png) | Page-level system/network error banner with MSG-04 and “Thử lại” secondary button. | FR-04-20 |
| Success | [s-f03-02-success.png](../img/s-f03-02/s-f03-02-success.png) | Updated progress (e.g. 65%) reflected in list with floating toast notification “Đã cập nhật tiến độ đọc.”. | FR-03-01, FR-03-04 |
| Sign-in required | [s-f03-02-sign-in-required.png](../img/s-f03-02/s-f03-02-sign-in-required.png) | The reader can reopen the sign-in prompt with «Đăng nhập». | FR-04-08 |
| Save failed | [s-f03-02-error-3.png](../img/s-f03-02/s-f03-02-error-3.png) | MSG-20 and «Thử lại» appear above the preserved edit. | FR-04-20 |
| Longer history | [s-f03-02-multipage.png](../img/s-f03-02/s-f03-02-multipage.png) | «Xem thêm» appears after the first batch of history rows. | FR-03-01 |

## Actions and where they go

| Element / event | User action / system event | Result / destination |
|---|---|---|
| Open without session | Reader navigates to S-F03-02 without active session | M-F00-01 (Sign-in prompt modal with MSG-01: “Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.” (was: “Bạn cần đăng nhập bằng thẻ thư viện để xem và quản lý lịch sử đọc.”) |
| Back navigation | Tap `<` button | Existing OPAC personal area (or S-F03-07 if arrived from recommendations prompt) |
| Reading history card / Cập nhật tiến độ | Tap button | stays; expands inline status & progress edit panel on S-F03-02 |
| Lưu thay đổi (valid 0–100%) | Submit updated status & progress | stays; updates history entry, displays floating toast “Đã cập nhật tiến độ đọc.” on S-F03-02 |
| Lưu thay đổi (invalid >100% / <0%) | Submit invalid progress | stays; rejects update, retains saved data, displays inline error with “!” on S-F03-02 (FR-03-22) |
| Huỷ inline edit | Tap “Huỷ” button | stays; collapses edit panel on S-F03-02 with unchanged values |
| Subject chips | Tap a chip | stays; toggles the selected state of that subject on S-F03-02 |
| Lưu thay đổi | Submit selected subjects | stays; validates and saves preferences, displays floating toast on S-F03-02 (feeds future recommendations in S-F03-07) |
| Thử lại (on MSG-04 error) | Tap “Thử lại” button | stays; retries loading reading history and preferences on S-F03-02 |

## Display and retry rules

- Sort history by most recent date first. Show 20 rows per batch. «Xem thêm» appends the next batch and keeps the scroll position (D99).
- Show «Vừa cập nhật» for one minute after saving progress, then show the date (D100).
- A failed save shows MSG-20 and keeps the draft. «Thử lại» repeats the same save (D92).

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f03-02).
