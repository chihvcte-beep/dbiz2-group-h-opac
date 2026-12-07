# Screen Spec: S-F03-02 Reading history and preferences

| Field | Value |
|---|---|
| Screen ID | `S-F03-02` |
| Screen name | Reading history and preferences |
| Vietnamese title | Lịch sử đọc và sở thích |
| Frame width | 360px (export 3x = 1080px) |
| Actor | Reader |
| Priority | Could (every function of the screen is Could since 07/12/2026: UC-07 is built only if hours remain, first in the order of the Could functions) |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Activity diagrams | `AD-UC-07` |
| Wireframe source | [s-f03-02.html](../src/s-f03-02.html) (updated 07/12/2026: state `error-4`, Inline error #24 for rejected preferences) |
| Wireframe notes | [s-f03-02-notes.md](../notes/s-f03-02-notes.md) (same element numbers as section 3) |
| Mockup image | [s-f03-02.png](../img/s-f03-02/s-f03-02.png) |
| Author | Triệu |
| Status | Reviewed |
| UI conventions | v1.2 |

---

## 1. Purpose

**Shown when:**
- A signed-in reader selects "Lịch sử đọc" (Reading history) from the existing OPAC Personal Area (`AD-UC-07` action `r1`).
- Or a reader taps the «Sở thích» button in the `S-F03-07` (Book recommendations) header, at any time, or the "Thiết lập sở thích đọc ngay" prompt link on `S-F03-07` when no reading data is available yet.
- Or returns directly from `S-F00-02` after completing reader sign-in (if the screen was initially opened without an active session).

**The user leaves this screen when:**
- The reader taps the Back navigation button (`<`) in the screen header, returning to the existing OPAC Personal Area (or back to `S-F03-07` if originally invoked from the recommendations prompt).

---

## 2. Mockup

![S-F03-02](../img/s-f03-02/s-f03-02.png)

### State Mockup Inventory

| State | Image | Numbered image |
|---|---|---|
| Default | [s-f03-02.png](../img/s-f03-02/s-f03-02.png) | [s-f03-02-numbered.png](../img/s-f03-02/s-f03-02-numbered.png) |
| Empty | [s-f03-02-empty.png](../img/s-f03-02/s-f03-02-empty.png) | [s-f03-02-empty-numbered.png](../img/s-f03-02/s-f03-02-empty-numbered.png) |
| Loading | [s-f03-02-loading.png](../img/s-f03-02/s-f03-02-loading.png) | [s-f03-02-loading-numbered.png](../img/s-f03-02/s-f03-02-loading-numbered.png) |
| Error — invalid progress | [s-f03-02-error.png](../img/s-f03-02/s-f03-02-error.png) | [s-f03-02-error-numbered.png](../img/s-f03-02/s-f03-02-error-numbered.png) |
| Error — page load (`MSG-04`) | [s-f03-02-error-2.png](../img/s-f03-02/s-f03-02-error-2.png) | [s-f03-02-error-2-numbered.png](../img/s-f03-02/s-f03-02-error-2-numbered.png) |
| Error — save failed (`MSG-20`) | [s-f03-02-error-3.png](../img/s-f03-02/s-f03-02-error-3.png) | [s-f03-02-error-3-numbered.png](../img/s-f03-02/s-f03-02-error-3-numbered.png) |
| Error — invalid preferences | [s-f03-02-error-4.png](../img/s-f03-02/s-f03-02-error-4.png) | [s-f03-02-error-4-numbered.png](../img/s-f03-02/s-f03-02-error-4-numbered.png) |
| Longer history | [s-f03-02-multipage.png](../img/s-f03-02/s-f03-02-multipage.png) | [s-f03-02-multipage-numbered.png](../img/s-f03-02/s-f03-02-multipage-numbered.png) |
| Sign-in required | [s-f03-02-sign-in-required.png](../img/s-f03-02/s-f03-02-sign-in-required.png) | [s-f03-02-sign-in-required-numbered.png](../img/s-f03-02/s-f03-02-sign-in-required-numbered.png) |
| Success | [s-f03-02-success.png](../img/s-f03-02/s-f03-02-success.png) | [s-f03-02-success-numbered.png](../img/s-f03-02/s-f03-02-success-numbered.png) |
| States board | [s-f03-02-states.png](../img/s-f03-02/s-f03-02-states.png) | — |

Exported from the [HTML mockup](../src/s-f03-02.html) using the [image conventions](../../ui/ui-conventions.md#8-images).

---

## 3. Element inventory

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Back navigation | Screen header | Icon button `<` (Quay lại); returns to OPAC Personal Area or S-F03-07 | Yes | none |
| 2 | Screen title | Screen header | Static text: “Lịch sử đọc và sở thích” | Yes | none |
| 3 | History section title | Section title | Static text: “Lịch sử đọc”, with the Count text «3 cuốn» after it and the Hint text «Ghi nhận tự động từ sách mượn tại thư viện hoặc đọc trực tuyến.» under it | Yes | none |
| 4 | Reading history entry | Book row | Book catalogue › title, author, book cover image; loan/read timestamp (e.g. “12/10/2026”), format label (“Bản giấy” / “Trực tuyến”) with icon, and reading status badge | Yes | none |
| 5 | Reading status badge | Status badge | Reading history & preferences › reading status; exactly two states: “Đang đọc” (info colours, clock icon) or “Đã đọc xong” (success colours, check icon); icon 20px | Yes | none |
| 6 | Progress indicator | Progress bar & label | Reading history & preferences › reading progress; numeric percentage (0–100%) and visual progress bar fill | Yes | none |
| 7 | Status selector | Select | Dropdown with exactly two options: “Đang đọc” (Reading) and “Đã đọc xong” (Finished) | Yes | Must be one of the two allowed values (`FR-03-04`) |
| 8 | Progress input | Number input | Integer field with “%” suffix; pre-filled with current reading progress | Yes | Integer between 0 and 100 inclusive (`FR-03-04`, `FR-03-22`) |
| 9 | Save progress button | Primary button | Static text: “Lưu thay đổi”; single primary button on screen; submits updated status & progress | Yes | none |
| 10 | Cancel edit button | Secondary button | Static text: “Huỷ”; collapses inline edit panel without saving changes | Yes | none |
| 11 | Update progress trigger | Secondary button | Static text: “Cập nhật tiến độ”; expands inline edit panel on the selected history card | Yes | none |
| 12 | Preferences section title | Section title | Static text: “Sở thích đọc sách” with the Hint text “Chọn các chủ đề từ danh mục để hệ thống gợi ý sách phù hợp.” | Yes | none |
| 13 | Subject selector | Multi-select chips | One chip per active catalogue subject: “Kinh tế”, “Marketing”, “Công nghệ thông tin”, “Kỹ năng mềm”, “Văn học”, “Khoa học”; each chip toggles on its own (selected = fill + check icon) | No | Must be valid active subjects in synced catalogue (`FR-03-05`) |
| 14 | Save preferences button | Secondary button | Static text: “Lưu thay đổi”; validates and saves selected subjects | Yes | none |
| 15 | Empty history message | Empty state | `MSG-13`: “Chưa có lịch sử đọc nào. Sách bạn mượn hoặc đọc trực tuyến sẽ tự động xuất hiện tại đây.” with clock icon ([ui-conventions.md](../../ui/ui-conventions.md) §4) | Yes | none |
| 16 | Invalid progress error | Inline error | 2px `colour/error-red` border on the progress field (#8), “!” icon, and static text: “Tiến độ đọc phải từ 0% đến 100%. Dữ liệu đã lưu trước đó được giữ nguyên.” | Yes | none |
| 17 | Page-level load error | Banner | Error Banner, static text: “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” (`MSG-04`) with secondary button “Thử lại” | Yes | none |
| 18 | Success confirmation | Toast | Success Toast (check icon): “Đã cập nhật tiến độ đọc.” after #9, or “Đã lưu sở thích đọc.” after #14; the second text shares the one Toast image | Yes | none |
| 19 | Loading placeholder | Skeleton | In the shape of the content: a title line, Book rows (48×72px cover block, two text lines, a thin progress line) and a preferences card with a chip-area block | Yes | none |
| 20 | Sign-in required message | Empty state | `MSG-01` body: “Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.” with lock icon; shown only in the Sign-in required state | Conditional | none |
| 21 | Sign-in button | Primary button | Static text: “Đăng nhập”; opens `M-F00-01` again | Conditional | none |
| 22 | Show more history | Load more button | «Xem thêm» appends the next 20 rows | Conditional | none |
| 23 | Save failure | Banner | Error Banner `MSG-20`: “Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.” with Secondary button «Thử lại», which resends the same save using the retained draft | Conditional | none |
| 24 | Invalid preferences error | Inline error | Directly under the subject chips (#13), with the “!” icon: «Có chủ đề không còn trong danh mục nên sở thích chưa được lưu. Bạn chọn lại rồi bấm Lưu thay đổi. Sở thích đã lưu trước đó được giữ nguyên.» The chips are a group, not one field, so there is no red field border; the icon and the text carry the error | Conditional | none |

---

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | Reading history list showing 3 books with format labels, status badges, progress bars, and update triggers. Below is the subject preferences section with subject chips. | Reader navigates to S-F03-02 with an active session and existing history data. |
| Empty (no data) | Empty state with clock icon and `MSG-13` “Chưa có lịch sử đọc nào. Sách bạn mượn hoặc đọc trực tuyến sẽ tự động xuất hiện tại đây.”; preferences section remains visible and editable. | Active reader session has zero loan transactions and zero online reading records (`FR-03-01*`). |
| Loading | Skeleton cards and lines across history and preferences sections (`aria-busy="true"`). | Screen initial load or network retrieval in progress (`MSG-05`). |
| Error — invalid progress | 2px `colour/error-red` border around progress input (#8), inline error with “!” (#16) appears directly under input; previous saved progress (e.g. 20%) is retained without data loss. | Reader submits a progress value outside 0–100% (e.g. 120%) (`FR-03-22`, `AD-UC-07 d3 [No]`). |
| Error — invalid preferences | The subject chips (#13) are read again from the synced catalogue, so a subject that is no longer in it disappears; the other chosen chips stay selected. The Inline error (#24) appears directly under the chips. The saved preferences are unchanged. | Reader saves preferences that include a subject no longer in the synced catalogue, for example one removed by the daily sync after the screen was opened (`FR-03-22`, `AD-UC-07 d4 [No]`). |
| Sign-in required | Header `#1`–`#2`; body shows `#20` and the Primary button `#21` «Đăng nhập». No history or preference is shown. | The reader chose «Để sau» in `M-F00-01`. |
| Error — page load (`MSG-04`) | Error Banner (#17) with text `MSG-04` and Secondary button “Thử lại”. | Network failure or Library Core System unresponsive during initial page load (`FR-04-20`). |
| Longer history | First 20 rows in most-recent-date order, then «Xem thêm» (#22) above preferences. The mockup depicts the end of the first batch. | More than 20 rows are available. |
| Error — save failed (`MSG-20`) | Error Banner `MSG-20` (#23) at the top of the content with «Thử lại». Keeps the progress or preferences draft. | A save request fails. |
| Success | Updated progress (e.g. 65%) or subject preferences reflected in UI. A saved history row shows «Vừa cập nhật» for one minute and then its date. A floating toast notification (`.toast.is-floating`) “Đã cập nhật tiến độ đọc.” appears for 4 seconds (ui-conventions §3 Toast). | Reader successfully submits valid status & progress or valid preferences. |

---

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Entry without session | Reader opens S-F03-02 without active session | System intercepts unauthenticated access; displays sign-in prompt modal | `M-F00-01` (variant `MSG-01`; see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 2 | Back navigation (#1) | Tap `<` button | Returns to referrer | Existing OPAC personal area (or `S-F03-07` if arrived from recommendations prompt) |
| 3 | Cập nhật tiến độ (#11) | Tap button on history card | Expands inline edit panel (#7, #8, #9, #10) on that card; pre-fills current status and progress | `stays` |
| 4 | Lưu thay đổi (#9) [valid] | Tap “Lưu thay đổi” with progress in 0–100% | Validates input; saves status and progress to Library Core System; collapses edit panel; updates card view; displays floating toast (#18) | `stays` |
| 5 | Lưu thay đổi (#9) [invalid] | Tap “Lưu thay đổi” with progress < 0% or > 100% | Rejects update; retains existing saved progress in database; applies the 2px `colour/error-red` border to the input (#8) and displays the Inline error (#16) | `stays` (`FR-03-22`) |
| 6 | Huỷ (#10) | Tap “Huỷ” button | Discards unsaved form input; collapses inline edit panel; reverts to previous values | `stays` |
| 7 | Subject chips (#13) | Tap a chip | Toggles the selected state of that subject | `stays` |
| 8 | Lưu thay đổi (#14) [valid] | Tap “Lưu thay đổi” button with every chosen subject in the synced catalogue | Validates subjects against synced catalogue; persists preferences; displays floating toast (#18) | `stays` (`FR-03-05`) |
| 9 | Thử lại (#17) | Tap “Thử lại” button on error banner | Retries fetching reading history and preferences from backend | `stays` |
| 10 | Đăng nhập (#21) | Tap button in the Sign-in required state | Opens the sign-in prompt again | `M-F00-01` (variant `MSG-01`) |
| 11 | Xem thêm (#22) | Tap while more history is available | Appends up to 20 rows and keeps the scroll position | stays |
| 12 | Thử lại (#23) | Tap after a save failure | Retries the same save using the retained draft | stays |
| 13 | Lưu thay đổi (#14) [invalid] | Tap “Lưu thay đổi” with a chosen subject that is no longer in the synced catalogue | Rejects the update and keeps the saved preferences; reads the subject list again, so that subject disappears and the other chosen chips stay selected; displays the Inline error (#24) | `stays` (`FR-03-22`) |

---

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-F03-02-001 | Unauthenticated access strictly opens modal `M-F00-01` with message `MSG-01` (“Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.”). «Để sau» or «Huỷ» leaves the reader on `S-F03-02` in the Sign-in required state. Successful login via `S-F00-01` → `S-F00-02` returns directly to `S-F03-02`. | `FR-04-08`, `AD-UC-07 d1, c1`, [ui-conventions.md](../../ui/ui-conventions.md) §4 |
| SR-F03-02-002 | Reading progress must be an integer constrained from 0 through 100 inclusive. | `FR-03-04`, `AD-UC-07 r2` |
| SR-F03-02-003 | If validation of reading progress or reading preferences fails, the system must retain previously saved data without data loss or corruption. | `FR-03-22`, `AD-UC-07 d3 [No]` |
| SR-F03-02-004 | Reading status and reading progress are decoupled inputs: a reader can mark a book as "Đã đọc xong" (Finished) even if progress is recorded at less than 100%. | `BR-18`, `AD-UC-07` |
| SR-F03-02-005 | Reading history entries are populated automatically via daily loan sync (`FR-03-03`) or online book access (`FR-03-02`). There is no manual "Add book to history" button. Each borrow transaction creates a discrete history row. | `W0 Table 3`, `FR-03-03`, `AD-UC-07` |
| SR-F03-02-006 | Reading preferences subjects must only be selected from active subjects synced from the library catalogue. | `FR-03-05`, `AD-UC-07` |
| SR-F03-02-007 | Only one Primary button is permitted on the screen at any time: “Lưu thay đổi” (#9) is Primary; “Lưu thay đổi” (#14) is Secondary. | [ui-conventions.md](../../ui/ui-conventions.md) §3 |
| SR-F03-02-008 | Information must never be conveyed by colour alone: format labels include distinct SVG icons and text; reading status badges include icons and text; inline error includes warning icon `!`. | [ui-conventions.md](../../ui/ui-conventions.md) §5 |

---

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-03-01 | Displays the reader's complete reading history with titles, authors, format, and timestamps. |
| FR-03-02 | Displays reading history entries automatically generated when signed-in readers access online books. Priority **Could** (lowered from Should); the screen keeps the function. |
| FR-03-03 | Displays reading history entries automatically generated via daily loan records sync. |
| FR-03-04 | Provides controls to update reading status (“Đang đọc” / “Đã đọc xong”) and reading progress percentage (0–100%). Priority **Could** (lowered from Should); the screen keeps the function (#5–#11, #16, #18). |
| FR-03-05 | Allows the reader to select and save subject preferences from the active library catalogue. |
| FR-03-22 | Rejects invalid reading progress (>100% or <0%) with the Inline error #16, and preferences with a subject no longer in the catalogue with the Inline error #24; both keep the previously saved data. |
| FR-04-08 | Enforces active reader session verification prior to displaying reading history or preferences. |
| FR-04-20 | Displays `MSG-04` error banner with a retry button when loading fails and MSG-20 with a retry button and retained draft when saving fails. |

---

## 8. Responsive and accessibility notes

- **Smallest supported width:** 360px (Reader mobile frame width; exported at 3x DPR = 1080px).
- **Collapses or stacks on narrow screen:** Inline edit form stacks controls vertically (Select dropdown, then Number input, followed by button row with Primary "Lưu thay đổi" and Secondary "Huỷ"). Subject chips wrap onto as many lines as needed; each chip keeps the 44px minimum target.
- **Information never carried by colour alone:**
  - Access format uses both icon (open book for physical, globe for online) and explicit Vietnamese text ("Bản giấy", "Trực tuyến").
  - Reading status badge uses an icon and text, never colour alone: clock icon + "Đang đọc", check icon + "Đã đọc xong"; the icon is 20px (`size/control` icon size, ui-conventions §3 Icons).
  - Inline error uses the alert icon `!`, the 2px `colour/error-red` field border and `colour/error-red` text.
- **Text contrast and minimum size:**
  - Screen title: `font/heading` (Plus Jakarta Sans) 20px; section titles 18px.
  - Body text: `font/body` (Inter) 16px, line height 1.5; Count text and Hint text small 12px `colour/text-muted`.
  - Interactive touch targets: buttons and inputs 48px high (`size/control`), every target at least 44×44px.
  - Every control shows the 2px `colour/focus` ring with 2px offset ([ui-conventions.md](../../ui/ui-conventions.md) §5).

---

## 9. Open questions

None.

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID ([s-f03-02.png](../img/s-f03-02/s-f03-02.png)).
- [x] Every visible element in the mockup appears in the element inventory (#1 to #24).
- [x] Every input element has a validation rule or an explicit "none".
- [x] All ten states are specified and illustrated.
- [x] Every navigation target is a Screen ID that exists in the Screen List (`M-F00-01`, `S-F03-07`, `stays`).
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List, and every action of this screen in an activity diagram is covered by an interaction row.
- [x] Modal trigger references `M-F00-01` with specific message variant (`MSG-01`).
- [x] Screen spec written in English with Vietnamese UI strings strictly preserved.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Which component lets the reader choose several subject preferences? | Multi-select chips, not Checkbox (ui-conventions section 3). Decided by Chi. | 22/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 3; [s-f03-02-notes.md](../notes/s-f03-02-notes.md) #13 |
| DEC-02 | FR-03-22 also rejects preferences, but the screen showed only the progress error. What does the reader see when saved preferences are rejected? | A separate state with its own Inline error under the subject chips (#24): «Có chủ đề không còn trong danh mục nên sở thích chưa được lưu. Bạn chọn lại rồi bấm Lưu thay đổi. Sở thích đã lưu trước đó được giữ nguyên.» The subject list is read again, so the subject that left the catalogue disappears and the other chosen chips stay selected. Proposed by Claude, accepted by Chi with the fix of the review of 07/12/2026. | 07/12/2026 | Sections 3, 4, 5, 7; [s-f03-02.html](../src/s-f03-02.html) `#error-4`; [s-f03-02-notes.md](../notes/s-f03-02-notes.md) #24 |
