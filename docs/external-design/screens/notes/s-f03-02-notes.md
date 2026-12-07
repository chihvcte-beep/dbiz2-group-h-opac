# Wireframe notes: S-F03-02 Reading History and Preferences

Actor: Reader · Frame: 360px (export 3x = 1080px) · UI conventions: v1.6 (numbers, names and component types match the screen spec and the HTML, 06/12/2026) · Author: Triệu

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back navigation | Screen header | Returns to OPAC Personal Area (or S-F03-07 if invoked from recommendations prompt) | — |
| 2 | Screen title | Screen header | “Lịch sử đọc và sở thích” | — |
| 3 | History section title | Section title | “Lịch sử đọc”, with the Count text «3 cuốn» after it and the Hint text «Ghi nhận tự động từ sách mượn tại thư viện hoặc đọc trực tuyến.» under it | FR-03-01 |
| 4 | Reading history entry | Book row | Book catalogue › title, author, book cover image; loan/read timestamp (e.g. 12/10/2026), format label (“Bản giấy” / “Trực tuyến”) with icon, and reading status badge. Entries from opened online books (FR-03-02) are Could | FR-03-01, FR-03-02 (Could), FR-03-03 |
| 5 | Reading status badge | Status badge | Reading history & preferences › reading status; exactly two valid states: “Đang đọc” (info colours, clock icon) or “Đã đọc xong” (success colours, check icon); icon 20px | FR-03-04 (Could) |
| 6 | Progress indicator | Progress bar & label | Reading history & preferences › reading progress; numeric percentage (0–100%) and visual progress bar | FR-03-04 (Could) |
| 7 | Status selector | Select | Native select dropdown with two choices: “Đang đọc” (Reading) and “Đã đọc xong” (Finished) | FR-03-04 (Could) |
| 8 | Progress input | Number input | Integer field (0–100) with “%” suffix; defaults to current reading progress | FR-03-04 (Could) |
| 9 | Save progress button | Primary button | “Lưu thay đổi”; single primary button on screen; validates 0 <= progress <= 100% | FR-03-04 (Could) |
| 10 | Cancel edit button | Secondary button | “Huỷ”; collapses inline edit panel without changing saved values | — |
| 11 | Update progress trigger | Secondary button | “Cập nhật tiến độ” button on each history card; expands inline edit panel for status & progress | FR-03-04 (Could) |
| 12 | Preferences section title | Section title | “Sở thích đọc sách” with the Hint text “Chọn các chủ đề từ danh mục để hệ thống gợi ý sách phù hợp.” | FR-03-05 |
| 13 | Subject selector | Multi-select chips | One chip per synced catalogue subject: “Kinh tế”, “Marketing”, “Công nghệ thông tin”, “Kỹ năng mềm”, “Văn học”, “Khoa học”; selected chips show fill + check icon | FR-03-05 |
| 14 | Save preferences button | Secondary button | “Lưu thay đổi”; validates selected subjects against catalogue | FR-03-05 |
| 15 | Empty history message | Empty state | MSG-13: “Chưa có lịch sử đọc nào. Sách bạn mượn hoặc đọc trực tuyến sẽ tự động xuất hiện tại đây.” with clock icon | FR-03-01* |
| 16 | Invalid progress error | Inline error | 2px `colour/error-red` border on the progress field (#8), “!” icon and inline error message directly below input: “Tiến độ đọc phải từ 0% đến 100%. Dữ liệu đã lưu trước đó được giữ nguyên.” | FR-03-22 |
| 17 | Page-level load error | Banner | Error Banner MSG-04: “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” with “Thử lại” button | FR-04-20 |
| 18 | Success confirmation | Toast | Success Toast (check icon): “Đã cập nhật tiến độ đọc.” after #9, or “Đã lưu sở thích đọc.” after #14; the second text shares the one Toast image | FR-03-04 (Could), FR-03-05 |
| 19 | Loading placeholder | Skeleton | In the shape of the content: a title line, Book rows (48×72px cover block, two text lines, a thin progress line) and a preferences card with a chip-area block | MSG-05 |
| 20 | Sign-in required message | Empty state | MSG-01 body “Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.” with lock icon | FR-04-08 |
| 21 | Sign-in button | Primary button | «Đăng nhập» reopens the sign-in prompt M-F00-01 | FR-04-08 |
| 22 | Show more history | Load more button | «Xem thêm» appends the next 20 rows | FR-03-01 |
| 23 | Save failure | Banner | Error Banner MSG-20: “Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.” with Secondary button «Thử lại», which resends the same save using the retained draft | FR-04-20 |
| 24 | Invalid preferences error | Inline error | Directly under the subject chips (#13), “!” icon and text: «Có chủ đề không còn trong danh mục nên sở thích chưa được lưu. Bạn chọn lại rồi bấm Lưu thay đổi. Sở thích đã lưu trước đó được giữ nguyên.»; no red border, because the chips are a group, not one field | FR-03-22 |

## States drawn

| State | Image | Numbered image | What the user sees | FR |
|---|---|---|---|---|
| Default | [s-f03-02.png](../img/s-f03-02/s-f03-02.png) | [s-f03-02-numbered.png](../img/s-f03-02/s-f03-02-numbered.png) | Reading history list showing 3 books with format labels, status badges, progress bars, and update triggers. Below is the subject preferences section with subject chips. | FR-03-01, FR-03-04 (Could), FR-03-05 |
| Empty | [s-f03-02-empty.png](../img/s-f03-02/s-f03-02-empty.png) | [s-f03-02-empty-numbered.png](../img/s-f03-02/s-f03-02-empty-numbered.png) | Empty state for reading history with clock icon and MSG-13; preferences section remains visible and editable. | FR-03-01* |
| Loading | [s-f03-02-loading.png](../img/s-f03-02/s-f03-02-loading.png) | [s-f03-02-loading-numbered.png](../img/s-f03-02/s-f03-02-loading-numbered.png) | Skeleton (#19) in the shape of the history rows and the preferences card while data are being retrieved. | MSG-05 |
| Error — invalid progress | [s-f03-02-error.png](../img/s-f03-02/s-f03-02-error.png) | [s-f03-02-error-numbered.png](../img/s-f03-02/s-f03-02-error-numbered.png) | User entered invalid progress (e.g. 120%); 2px `colour/error-red` border on the input, Inline error with “!” directly under it, previous value (20%) is retained. | FR-03-22 |
| Error — page load (`MSG-04`) | [s-f03-02-error-2.png](../img/s-f03-02/s-f03-02-error-2.png) | [s-f03-02-error-2-numbered.png](../img/s-f03-02/s-f03-02-error-2-numbered.png) | Error Banner with MSG-04 and the “Thử lại” Secondary button. | FR-04-20 |
| Error — save failed (`MSG-20`) | [s-f03-02-error-3.png](../img/s-f03-02/s-f03-02-error-3.png) | [s-f03-02-error-3-numbered.png](../img/s-f03-02/s-f03-02-error-3-numbered.png) | Error Banner MSG-20 and «Thử lại» appear above the preserved edit. | FR-04-20 |
| Error — invalid preferences | [s-f03-02-error-4.png](../img/s-f03-02/s-f03-02-error-4.png) | [s-f03-02-error-4-numbered.png](../img/s-f03-02/s-f03-02-error-4-numbered.png) | The reader saved preferences with a subject that left the catalogue («Khoa học»): the subject list is read again, so «Khoa học» is gone; «Kinh tế» and «Marketing» stay selected; the Inline error (#24) shows under the chips; the saved preferences are unchanged. | FR-03-22 |
| Longer history | [s-f03-02-multipage.png](../img/s-f03-02/s-f03-02-multipage.png) | [s-f03-02-multipage-numbered.png](../img/s-f03-02/s-f03-02-multipage-numbered.png) | «Xem thêm» (#22) appears after the first batch of 20 history rows. | FR-03-01 |
| Sign-in required | [s-f03-02-sign-in-required.png](../img/s-f03-02/s-f03-02-sign-in-required.png) | [s-f03-02-sign-in-required-numbered.png](../img/s-f03-02/s-f03-02-sign-in-required-numbered.png) | Header #1–#2; MSG-01 body (#20) and «Đăng nhập» (#21), which reopens the sign-in prompt. | FR-04-08 |
| Success | [s-f03-02-success.png](../img/s-f03-02/s-f03-02-success.png) | [s-f03-02-success-numbered.png](../img/s-f03-02/s-f03-02-success-numbered.png) | Updated progress (e.g. 65%) reflected in list with floating Toast “Đã cập nhật tiến độ đọc.”. | FR-03-01, FR-03-04 (Could) |

## Actions and where they go

| Element / event | User action / system event | Result / destination |
|---|---|---|
| Open without session | Reader navigates to S-F03-02 without active session | M-F00-01 (Sign-in prompt modal with MSG-01: “Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.”); «Để sau» leaves the Sign-in required state |
| Back navigation | Tap `<` button | Existing OPAC personal area (or S-F03-07 if arrived from recommendations prompt) |
| Reading history card / Cập nhật tiến độ | Tap button | stays; expands inline status & progress edit panel on S-F03-02 |
| Lưu thay đổi (valid 0–100%) | Submit updated status & progress | stays; updates history entry, displays floating toast “Đã cập nhật tiến độ đọc.” on S-F03-02 |
| Lưu thay đổi (invalid >100% / <0%) | Submit invalid progress | stays; rejects update, retains saved data, displays inline error with “!” on S-F03-02 (FR-03-22) |
| Huỷ inline edit | Tap “Huỷ” button | stays; collapses edit panel on S-F03-02 with unchanged values |
| Subject chips | Tap a chip | stays; toggles the selected state of that subject on S-F03-02 |
| Lưu thay đổi (all subjects valid) | Submit selected subjects | stays; validates and saves preferences, displays floating toast on S-F03-02 (feeds future recommendations in S-F03-07) |
| Lưu thay đổi (a subject no longer in the catalogue) | Submit selected subjects | stays; rejects the update, keeps the saved preferences, reads the subject list again and displays the Inline error #24 (FR-03-22) |
| Thử lại (on MSG-04 error) | Tap “Thử lại” button | stays; retries loading reading history and preferences on S-F03-02 |
| Xem thêm (#22) | Tap while more history is available | stays; appends the next 20 rows and keeps the scroll position |
| Thử lại (on MSG-20 error) | Tap «Thử lại» after a save failure | stays; resends the same save using the retained draft |

## Display and retry rules

- Sort history by most recent date first. Show 20 rows per batch. «Xem thêm» appends the next batch and keeps the scroll position.
- Show «Vừa cập nhật» for one minute after saving progress, then show the date.
- A failed save shows MSG-20 and keeps the draft. «Thử lại» repeats the same save.
- The whole screen is Could since 07/12/2026 (UC-07: FR-03-01 to FR-03-05, FR-03-22); it is built only if hours remain, first in the order of the Could functions.

## Open questions

None.
