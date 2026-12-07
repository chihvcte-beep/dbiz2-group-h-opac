# Screen Spec: S-F02-01 Book reviews

| Field | Value |
|---|---|
| Screen ID | `S-F02-01` |
| Screen name | Book reviews |
| Actor | Reader |
| Priority | Must (edit and delete own review, post anonymously and the duplicate and own-review report checks are Could parts inside this Must screen; reporting itself is Should since 07/12/2026) |
| Feature | `F-02 Reviews & QR` |
| Activity diagrams | `AD-UC-05`, `AD-UC-04`, `AD-UC-14` |
| Mockup image | [s-f02-01.png](../img/s-f02-01/s-f02-01.png) |
| Frame width | 360px (exported 3x = 1080px) |
| Wireframe source | [s-f02-01.html](../src/s-f02-01.html) (07/12/2026: numbers in reading order, `#4` Review hint and `#5` Anonymous posting swapped) |
| Wireframe notes | [s-f02-01-notes.md](../notes/s-f02-01-notes.md), [m-f02-01-01-notes.md](../notes/m-f02-01-01-notes.md), [m-f02-01-02-notes.md](../notes/m-f02-01-02-notes.md) (same element numbers as section 3) |
| Author | Hoa |
| Status | Reviewed |

## 1. Purpose

**Shown when:** The reader selects the "Reviews" link on the existing OPAC Book Detail page (`AD-UC-05` r1), or returns directly to this screen after completing OTP verification on `S-F00-02` following a signed-out review or report action (`AD-UC-04` c1, `AD-UC-14` c1) or the sign-in link `#16` (`AD-UC-04` c2).

**The user leaves this screen when:** The reader taps the Back icon button ("Quay lại") in the screen header to return to the existing OPAC Book Detail page (exit), or triggers a signed-out write or report action, or the sign-in link `#16`, and chooses "Đăng nhập" in `M-F00-01` to go to `S-F00-01`.

## 2. Mockup

![S-F02-01](../img/s-f02-01/s-f02-01.png)

Numbered reference image: [s-f02-01-numbered.png](../img/s-f02-01/s-f02-01-numbered.png) (element numbers match Section 3; `#10`–`#17` appear in the other states).

Visual styling, spacing, typography, and colour tokens follow [ui-conventions.md#6-design-tokens](../../ui/ui-conventions.md#6-design-tokens).

### State → Image

Each image is exported from the HTML source: state `<state>` of [s-f02-01.html](../src/s-f02-01.html) gives `s-f02-01-<state>.png` and `s-f02-01-<state>-numbered.png` (Default: `s-f02-01.png`).

| State (HTML) | Image |
|---|---|
| Default (`default`) | [s-f02-01.png](../img/s-f02-01/s-f02-01.png) · [s-f02-01-numbered.png](../img/s-f02-01/s-f02-01-numbered.png) |
| Signed out (`unauthenticated`) | [s-f02-01-unauthenticated.png](../img/s-f02-01/s-f02-01-unauthenticated.png) · [s-f02-01-unauthenticated-numbered.png](../img/s-f02-01/s-f02-01-unauthenticated-numbered.png) |
| Editing own review (`editing`) | [s-f02-01-editing.png](../img/s-f02-01/s-f02-01-editing.png) · [s-f02-01-editing-numbered.png](../img/s-f02-01/s-f02-01-editing-numbered.png) |
| Sending (`sending`) | [s-f02-01-sending.png](../img/s-f02-01/s-f02-01-sending.png) · [s-f02-01-sending-numbered.png](../img/s-f02-01/s-f02-01-sending-numbered.png) |
| Empty (`empty`, MSG-15) | [s-f02-01-empty.png](../img/s-f02-01/s-f02-01-empty.png) · [s-f02-01-empty-numbered.png](../img/s-f02-01/s-f02-01-empty-numbered.png) |
| Empty, book not found (`empty-book`, MSG-16) | [s-f02-01-empty-book.png](../img/s-f02-01/s-f02-01-empty-book.png) · [s-f02-01-empty-book-numbered.png](../img/s-f02-01/s-f02-01-empty-book-numbered.png) |
| Loading (`loading`) | [s-f02-01-loading.png](../img/s-f02-01/s-f02-01-loading.png) · [s-f02-01-loading-numbered.png](../img/s-f02-01/s-f02-01-loading-numbered.png) |
| Error, field validation (`error`) | [s-f02-01-error.png](../img/s-f02-01/s-f02-01-error.png) · [s-f02-01-error-numbered.png](../img/s-f02-01/s-f02-01-error-numbered.png) |
| Error-2, sending failed (`error-2`, MSG-20) | [s-f02-01-error-2.png](../img/s-f02-01/s-f02-01-error-2.png) · [s-f02-01-error-2-numbered.png](../img/s-f02-01/s-f02-01-error-2-numbered.png) |
| Error-3, already reported (`error-3`, informational Toast) | [s-f02-01-error-3.png](../img/s-f02-01/s-f02-01-error-3.png) · [s-f02-01-error-3-numbered.png](../img/s-f02-01/s-f02-01-error-3-numbered.png) |
| Error-4, report on own review (`error-4`) | [s-f02-01-error-4.png](../img/s-f02-01/s-f02-01-error-4.png) · [s-f02-01-error-4-numbered.png](../img/s-f02-01/s-f02-01-error-4-numbered.png) |
| Error-5, review removed by the library (`error-5`, MSG-19) | [s-f02-01-error-5.png](../img/s-f02-01/s-f02-01-error-5.png) · [s-f02-01-error-5-numbered.png](../img/s-f02-01/s-f02-01-error-5-numbered.png) |
| Success (`success`) | [s-f02-01-success.png](../img/s-f02-01/s-f02-01-success.png) · [s-f02-01-success-numbered.png](../img/s-f02-01/s-f02-01-success-numbered.png) |

Overview sheet of all states (reference only, not the main image): [s-f02-01-states.png](../img/s-f02-01/s-f02-01-states.png).

### Modal M-F02-01-01 Delete your review?

![M-F02-01-01](../img/m-f02-01-01/m-f02-01-01.png)

Numbered reference image: [m-f02-01-01-numbered.png](../img/m-f02-01-01/m-f02-01-01-numbered.png) (state `m-f02-01-01` of [s-f02-01.html](../src/s-f02-01.html)). Rendered over `S-F02-01` (and reused over `S-F02-02`) dimmed by `colour/overlay`, centred vertically and horizontally in the frame ([ui-conventions.md](../../ui/ui-conventions.md) §3 Modal).

Overview sheet of the modal states (reference only): [m-f02-01-01-states.png](../img/m-f02-01-01/m-f02-01-01-states.png).

### Modal M-F02-01-02 Report this review?

![M-F02-01-02](../img/m-f02-01-02/m-f02-01-02.png)

Numbered reference image: [m-f02-01-02-numbered.png](../img/m-f02-01-02/m-f02-01-02-numbered.png) (state `m-f02-01-02` of [s-f02-01.html](../src/s-f02-01.html)). Rendered over `S-F02-01` dimmed by `colour/overlay`, centred vertically and horizontally in the frame ([ui-conventions.md](../../ui/ui-conventions.md) §3 Modal).

Overview sheet of the modal states (reference only): [m-f02-01-02-states.png](../img/m-f02-01-02/m-f02-01-02-states.png).

## 3. Element inventory

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Back and screen title | Screen header | Back icon button (accessible name “Quay lại”); title “Đánh giá sách” | Yes | none |
| 2 | Book context | Book row | book cover image; `Book catalogue › title` (e.g., “Principles of Economics”) and `Book catalogue › author` (e.g., “N. Gregory Mankiw”); no Format label (`FR-02-02`) | Yes | none |
| 3 | Review editor | Text area with counter | Section heading “Viết đánh giá”, label “Nội dung đánh giá”, placeholder “Chia sẻ cảm nhận của bạn về cuốn sách…”, bound to `Book review › review text`; counter `<n>/2.000` (e.g., `0/2.000`). In edit mode, pre-fills the reader’s existing `Book review › review text`, and `#17` «Huỷ» appears under `#6` (`FR-02-01`, `FR-02-03`, `FR-02-11`) | Yes | Checked on press of `#6`: plain text only, 1–2,000 characters (`FR-02-01`, `FR-02-03`, `FR-02-11`). Reject empty text or >2,000 characters |
| 4 | Review hint | Hint text | Hint line of `#3`, directly under the field (below `#12` Inline error when it is shown), small `colour/text-muted` text: “Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân.” (`MSG-14`). Passive text: not a link, no action. These are the three criteria staff apply when they remove a reported review (`AD-UC-13` d3) | No | none |
| 5 | Anonymous posting | Checkbox | Label “Đăng ẩn danh”; bound to `Reader accounts › full registered name` (unchecked by default: displays full name as registered; checked: displays “Bạn đọc ẩn danh”) (`FR-02-22`, Could) | No | none |
| 6 | Submit review | Primary button | “Đăng đánh giá” (create mode) / “Lưu thay đổi” (edit mode) (`FR-02-01`, `FR-02-03`). Never disabled because the text is missing; while the review is being sent it shows «Đang gửi…» and is disabled (busy button, no Skeleton; [ui-conventions.md](../../ui/ui-conventions.md) §3) | Yes | none |
| 7 | Own review | Review item | Section heading “Đánh giá từ bạn đọc”; `Book review › reviewer` (full name or “Bạn đọc ẩn danh”), Status badge “Đánh giá của bạn”, `Book review › posted date` (`dd/MM/yyyy`), `Book review › review text` cut after 4 lines with “…” and the Text button «Xem thêm» (no internal review ID displayed on UI); Text buttons “Sửa” and “Xoá đánh giá” (`.danger` variant), shown only to the signed-in author (`FR-02-03`, `FR-02-04`, `FR-02-13`, `FR-02-22`) | No | none |
| 8 | Other readers’ reviews | Review item | `Book review › reviewer` (full name or “Bạn đọc ẩn danh”), `Book review › posted date` (`dd/MM/yyyy`), `Book review › review text` cut after 4 lines with “…” and the Text button «Xem thêm» (no internal review ID displayed on UI); Text button “Báo cáo đánh giá” (default style, shown on `S-F02-01` only) (`FR-02-02`, `FR-02-09`, `FR-02-13`, `FR-02-21`, `FR-02-22`) | No | none |
| 9 | Next page | Load more button | “Xem thêm đánh giá”; appends the next 10 reviews below the list, newest first; shown while more published reviews remain (`FR-02-02`) | No | none |
| 10 | Empty list message | Empty state | Book without reviews: `MSG-15` “Chưa có đánh giá nào. Hãy là người đầu tiên viết đánh giá cho cuốn sách này.”. Book not found: `MSG-16` “Không có đánh giá nào để hiển thị.” with no book block and no editor. Replaces the review list (`FR-02-15`) | No | none |
| 11 | Page-level feedback | Banner | Error Banner at the top of the content: `MSG-04` load failed (“Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.”); `MSG-20` sending failed (“Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.”); `MSG-19` own review removed by the library (“Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa.”); report on own review (“Bạn không thể báo cáo đánh giá của chính mình.”); non-owner edit/delete (“Không thể thực hiện thao tác trên đánh giá không thuộc về bạn.”) (`FR-04-20`, `FR-02-11`, `FR-02-24`) | No | none |
| 12 | Field validation feedback | Inline error | Directly under `#3` Review editor with “!” icon and 2px `colour/error-red` field border: “Bạn chưa viết nội dung đánh giá. Hãy nhập ít nhất 1 ký tự.” (empty) or “Đánh giá dài quá 2.000 ký tự. Hãy rút gọn bớt.” (over 2,000 characters) (`FR-02-01`, `FR-02-11`) | No | none |
| 13 | Confirmation | Toast | Success: “Đã đăng đánh giá.” / “Đã cập nhật đánh giá.” / “Đã xoá đánh giá.” / “Đã gửi báo cáo.” (`FR-02-12`, `FR-02-09`). Informational, already done: “Bạn đã báo cáo đánh giá này.” (`FR-02-21`) | No | none |
| 14 | Loading placeholder | Skeleton | Placeholder blocks matching the layout of `#2` Book context, `#3–#6` review form, and `#7–#8` review list (`MSG-05`); only while the page loads | No | none |
| 15 | Retry action | Secondary button | “Thử lại” inside the `MSG-04` or `MSG-20` error Banner; after `MSG-20` it repeats the same send (`FR-04-20`) | No | none |
| 16 | Sign-in link for review ownership | Text link | “Đăng nhập để sửa hoặc xoá đánh giá của bạn”, under the review editor, shown to every signed-out reader; opens `M-F00-01` (`MSG-01`) and returns to this book page after OTP sign-in, where «Sửa» and «Xoá đánh giá» show on the reader’s own review (`AD-UC-04` r8, d10, c2; `FR-04-08`) | No | none |
| 17 | Cancel edit | Secondary button | “Huỷ” under `#6` «Lưu thay đổi», shown only in edit mode; leaves the edit without saving and returns `#3` to an empty create mode (`FR-02-03`) | No | none |

### 3.1 Modal M-F02-01-01 Delete your review?

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Confirmation dialog | Modal | Title “Xoá đánh giá?”; body “Bạn có chắc muốn xoá đánh giá này? Đánh giá sẽ không còn hiển thị công khai.”; the review text is not quoted, it stays visible behind the dimmed overlay; 328px wide, centred vertically and horizontally; focus starts on «Huỷ», Esc closes like «Huỷ» (`FR-02-04`) | Yes | none |
| 2 | Confirm deletion | Destructive button | “Xoá đánh giá” with trash icon before label (`FR-02-04`) | Yes | none |
| 3 | Cancel deletion | Secondary button | “Huỷ” (`FR-02-04`) | Yes | none |

### 3.2 Modal M-F02-01-02 Report this review?

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Report confirmation dialog | Modal | Title “Báo cáo đánh giá?”; body “Bạn muốn báo cáo đánh giá này với thư viện?”, with no reason input field; the review text is not quoted, it stays visible behind the dimmed overlay; 328px wide, centred vertically and horizontally; Esc closes like «Huỷ» (`FR-02-09`) | Yes | none |
| 2 | Submit report | Primary button | “Báo cáo đánh giá” (`FR-02-09`, `FR-02-21`) | Yes | none |
| 3 | Cancel report | Secondary button | “Huỷ” (`FR-02-09`) | Yes | none |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | `#1` Screen header, `#2` Book context, `#3–#6` empty Review editor (`0/2.000`, “Đăng ẩn danh” unchecked, “Đăng đánh giá”), and `#7–#8` published reviews (10 per page, newest first, excluding `Removed` reviews; each text cut after 4 lines with «Xem thêm»; own reviews show “Sửa” and “Xoá đánh giá”; other readers’ reviews show “Báo cáo đánh giá”), plus `#9` “Xem thêm đánh giá” while more published reviews remain beyond the first 10 (`FR-02-01`, `FR-02-02`, `FR-02-03`, `FR-02-04`, `FR-02-09`, `FR-02-13`, `FR-02-22`). | Signed-in reader opens `S-F02-01` for a valid book that has at least 1 published review (`AD-UC-05` d2 [Yes]). |
| Signed out | As Default, but no review shows «Sửa» or «Xoá đánh giá» (every review looks like another reader’s review and shows «Báo cáo đánh giá»), and `#16` “Đăng nhập để sửa hoặc xoá đánh giá của bạn” is shown under the review editor. | Reader who is not signed in opens `S-F02-01` (`AD-UC-04` d2). |
| Editing own review | `#3` pre-filled with the own review’s text and its counter, `#6` “Lưu thay đổi” and `#17` “Huỷ” under it; the own review `#7` shows no actions while it is being edited (`FR-02-03`). | Signed-in author taps «Sửa» on `#7` (`AD-UC-04` r3). |
| Sending | `#6` shows «Đang gửi…» and is disabled; `#3` and `#5` cannot be changed; the rest of the page stays as it was; no Skeleton ([ui-conventions.md](../../ui/ui-conventions.md) §3 Skeleton). | Reader presses «Đăng đánh giá» or «Lưu thay đổi» with valid text, until the server answers. |
| Empty (no data) | **Empty:** `#1` Screen header, `#2` Book context, `#3–#6` Review editor, and `#10` Empty state `MSG-15` replacing the review list (`FR-02-15`).<br>**Empty, book not found:** `#1` Screen header and `#10` Empty state `MSG-16`; no book block, no review editor (`FR-02-15`). | Book has 0 published reviews (all reviews are `Removed` or none exist) (`AD-UC-05` d2 [No]); or the book ID is not found in the catalogue (`AD-UC-05` d1 [No]). |
| Loading | `#1` Screen header and `#14` Skeleton blocks matching the book context, review editor, and review list; no loading text (`MSG-05`). While `#9` loads the next page, the reviews already shown stay and `#9` is disabled. | Initial page load, or loading the next page via `#9`. |
| Error | **Error (field validation):** existing page content and review list kept; `#3` Review editor gets 2px `colour/error-red` border, counter turns red with an icon above 2,000, and `#12` Inline error appears below the field (`FR-02-01`, `FR-02-11`).<br>**Error-2 (sending failed):** existing page content and the typed text kept; `#11` error Banner shows `MSG-20` with `#15` «Thử lại», which repeats the same send (`FR-04-20`). A failed page load shows `MSG-04` with `#15` in the same Banner (same image).<br>**Error-3 (already reported):** `#13` informational Toast “Bạn đã báo cáo đánh giá này.”; no report is saved (`FR-02-21`).<br>**Error-4 (report on own review):** `#11` error Banner “Bạn không thể báo cáo đánh giá của chính mình.”; no report is saved and `M-F02-01-02` does not open (`FR-02-24`).<br>**Error-5 (own review removed by the library):** `#11` error Banner `MSG-19`; the refreshed list no longer shows that review (`FR-02-11`). A non-owner edit or delete shows “Không thể thực hiện thao tác trên đánh giá không thuộc về bạn.” in the same Banner (same image). | Reader submits empty or >2,000-character review text (`AD-UC-04` d3 [No], d5 [No]); sending or loading fails (`FR-04-20`); reader reports a review already reported by them and not edited since (`AD-UC-14` d2 [Yes]); reader who wrote the review chose Report before signing in (`AD-UC-14` d3 [Yes]); author edits or deletes a review that staff removed in the meantime; reader attempts to edit/delete another reader’s review (`AD-UC-04` d4 [No], d7 [No]). |
| Success / confirmation | `#13` success Toast for 4 seconds (“Đã đăng đánh giá.”, “Đã cập nhật đánh giá.”, “Đã xoá đánh giá.”, or “Đã gửi báo cáo.”) and the review list refreshes to reflect the saved, updated, or removed review; the image shows «Đã đăng đánh giá.», the other texts share it (`FR-02-12`, `FR-02-09`). | Reader successfully submits a new review (`AD-UC-04` s3), saves an edited review (`AD-UC-04` s5), confirms deletion in `M-F02-01-01` (`AD-UC-04` s6), or confirms a report in `M-F02-01-02` (`AD-UC-14` s3). |
| M-F02-01-01 › Default | Modal dialog “Xoá đánh giá?” over dimmed `S-F02-01`, centred vertically and horizontally, with Destructive button “Xoá đánh giá” on top and Secondary button “Huỷ” below; focus on «Huỷ» (`FR-02-04`). | Signed-in reader taps “Xoá đánh giá” on `#7` Own review (`AD-UC-04` r4). |
| M-F02-01-01 › Empty / Loading / Error / Success | Not applicable: `M-F02-01-01` is a confirmation modal with no list; sending, error (`MSG-20`, `MSG-19`) and success states are displayed on the parent screen (`S-F02-01` or `S-F02-02`) after confirmation. | — |
| M-F02-01-02 › Default | Modal dialog “Báo cáo đánh giá?” over dimmed `S-F02-01`, centred vertically and horizontally, with Primary button “Báo cáo đánh giá” on top and Secondary button “Huỷ” below; no reason input (`FR-02-09`). | Signed-in reader taps “Báo cáo đánh giá” on `#8` Other readers’ reviews (`AD-UC-14` r1). |
| M-F02-01-02 › Empty / Loading / Error / Success | Not applicable: `M-F02-01-02` is a confirmation modal with no list; the duplicate-report Toast (`FR-02-21`), a failed send (`MSG-20`) and the report confirmation (`FR-02-09`) appear on `S-F02-01` after confirmation. | — |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | `#1` Back (`Quay lại`) | tap | Exits `S-F02-01` and returns to the book’s existing OPAC detail page. | Existing OPAC Book Detail (exit) |
| 2 | `#3` Review editor / `#5` Anonymous posting / `#6` Submit review (`Đăng đánh giá` / `Lưu thay đổi`) [signed in] | type plain text, optionally toggle “Đăng ẩn danh”, and tap submit | Checks the text (1–2,000 chars, plain text). If invalid, shows `#12` Inline error. If valid, `#6` shows «Đang gửi…» (Sending), then saves the new review (`FR-02-01`, `FR-02-22`) or updates the own review (`FR-02-03`), shows `#13` Toast (“Đã đăng đánh giá.” or “Đã cập nhật đánh giá.”) and refreshes `#7–#8` (`FR-02-12`). If sending fails, shows `MSG-20` in `#11` and keeps the text. | stays |
| 3 | `#3` Review editor / `#6` Submit review [signed out] | attempt to write/submit a review without a valid session | Denies unauthenticated write (`FR-04-08`) and opens sign-in prompt `M-F00-01` (`MSG-01`). If reader chooses “Đăng nhập”, navigates to `S-F00-01` → `S-F00-02` and returns to `S-F02-01` upon OTP acceptance, where the pending send continues (`BR-04`). | `M-F00-01` (see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 4 | `#7` Own review › `Sửa` [signed in] | tap | Switches `#3` Review editor into edit mode pre-filled with the selected review’s text, changes `#6` to “Lưu thay đổi”, and shows `#17` «Huỷ» (`FR-02-03`). If staff removed the review in the meantime, shows `MSG-19` in `#11` and refreshes the list. | stays |
| 5 | `#17` Cancel edit (`Huỷ`) | tap | Leaves edit mode without saving; `#3` returns to an empty create mode and `#7` shows its actions again. | stays |
| 6 | `#7` Own review › `Sửa` / `Xoá đánh giá` [signed out] | — | Not shown: before sign-in the author is not known, so no review shows «Sửa» or «Xoá đánh giá». The reader uses `#16` instead. | — |
| 7 | `#16` Sign-in link (`Đăng nhập để sửa hoặc xoá đánh giá của bạn`) [signed out] | tap | Opens `M-F00-01` (`MSG-01`). After «Đăng nhập» and OTP sign-in the reader returns to this book page, and «Sửa» / «Xoá đánh giá» show on the reader’s own review; «Để sau» or «Huỷ» leaves the page unchanged (`AD-UC-04` r8, d10, c2). | `M-F00-01` (see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 8 | `#7` Own review › `Xoá đánh giá` [signed in] | tap | Opens confirmation modal `M-F02-01-01` over dimmed `S-F02-01` (`AD-UC-04` r4, d6). | `M-F02-01-01` |
| 9 | `#8` Other readers’ reviews › `Báo cáo đánh giá` [signed in] | tap | Opens report confirmation modal `M-F02-01-02` over dimmed `S-F02-01` (`AD-UC-14` r1). | `M-F02-01-02` |
| 10 | `#8` Other readers’ reviews › `Báo cáo đánh giá` [signed out] | tap | Denies unauthenticated report (`FR-04-08`) and opens `M-F00-01` (`MSG-01`). After sign-in, if the reader wrote this review, no report is saved, `M-F02-01-02` does not open and `#11` Banner shows “Bạn không thể báo cáo đánh giá của chính mình.” (`FR-02-24`). | `M-F00-01` (see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 11 | `#7` / `#8` Text button `Xem thêm` | tap | Shows the whole review text in place; the button becomes «Thu gọn». Shown only under a text cut after 4 lines. | stays |
| 12 | `#9` Load more button (`Xem thêm đánh giá`) | tap | Appends the next 10 published reviews (newest first) below the list, keeps the scroll position, and hides `#9` when no more published reviews remain (`FR-02-02`, `AD-UC-05` r2). | stays |
| 13 | `#15` Retry action (`Thử lại`) | tap | After `MSG-04`, loads the page again; after `MSG-20`, repeats the same send; clears the Banner on success (`FR-04-20`). | stays |
| 14 | `M-F02-01-01` › `#2` `Xoá đánh giá` | tap | Verifies ownership (`AD-UC-04` d7), sets review state to `Removed` (hidden from public display) and closes its open reports (`FR-02-04`), closes modal, shows `#13` Toast “Đã xoá đánh giá.”, and refreshes review list (`FR-02-12`). If staff removed the review in the meantime, shows `MSG-19` in `#11` instead. | stays |
| 15 | `M-F02-01-01` › `#3` `Huỷ` (or Esc) | tap | Closes `M-F02-01-01` without changing the review (`AD-UC-04` r5). | stays |
| 16 | `M-F02-01-02` › `#2` `Báo cáo đánh giá` | tap | Checks if the reader already reported this review since its last edit (`AD-UC-14` d2). If yes, closes modal and shows the informational `#13` Toast “Bạn đã báo cáo đánh giá này.” (`FR-02-21`). If no, saves an `Open` report (`FR-02-09`), closes modal, and shows `#13` Toast “Đã gửi báo cáo.” (`AD-UC-14` s3, s4). | stays |
| 17 | `M-F02-01-02` › `#3` `Huỷ` (or Esc) | tap | Closes `M-F02-01-02` without saving a report (`FR-02-09`). | stays |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | **Public reading, authenticated mutations:** Viewing published reviews requires no sign-in (`FR-02-02`). Creating, editing, deleting, or reporting a review requires a valid reader session; unauthenticated attempts open `M-F00-01` (`MSG-01`) and return to `S-F02-01` after OTP sign-in. | `FR-04-08`, `AD-UC-04` d0/d1, `AD-UC-14` d0/d1, `BR-04` |
| SR-002 | **Self-report prohibited; own-review actions only after sign-in:** The “Báo cáo đánh giá” action is rendered only on reviews written by other readers. A signed-in reader’s own reviews render “Sửa” and “Xoá đánh giá” only, never “Báo cáo đánh giá”. A signed-out reader sees the Report action on every review and no «Sửa» or «Xoá đánh giá», because the author is not known yet; the Text link `#16` «Đăng nhập để sửa hoặc xoá đánh giá của bạn» under the review editor lets that reader sign in and come back to the same page. After sign-in a report on the reader's own review is rejected (`FR-02-24`). | `BR-14`, `AD-UC-14` d3, `AD-UC-04` r8/d10/c2, §10 Decisions, [ui-conventions.md](../../ui/ui-conventions.md) §3 |
| SR-003 | **Shared review panel contract:** The review editor, own-review actions (“Sửa”, “Xoá đánh giá”, «Huỷ» in edit mode), sign-in link and modal `M-F02-01-01` defined here use stable component names reused identically on `S-F02-02` (except `S-F02-02` omits “Báo cáo đánh giá”). | `AD-UC-06`, [ui-conventions.md](../../ui/ui-conventions.md) §3 |
| SR-004 | **Pagination and ordering:** Published reviews are displayed 10 items per page, ordered newest first (`dd/MM/yyyy`). “Xem thêm đánh giá” is shown whenever more published reviews remain beyond those already displayed (even one more), and hidden once all published reviews are shown. Each review text is cut after 4 lines with “…” and «Xem thêm». | `FR-02-02`, `AD-UC-05` |
| SR-005 | **Multiple reviews per reader allowed:** A signed-in reader may submit more than one review for the same book; submitting a new review does not overwrite prior reviews unless the reader explicitly uses “Sửa”. | `FR-02-01`, `AD-UC-04` |
| SR-006 | **Visibility of removed and reported reviews:** Reviews in state `Removed` (deleted by author or removed by staff) are never displayed, also not to their author (`FR-02-13`). Reviews in state `Published` that have an `Open` report remain publicly visible until staff remove them (`FR-02-10`). | `FR-02-13`, `FR-02-10`, `AD-UC-05` s3, `AD-UC-14` |
| SR-007 | **Reviewer identity and anonymity:** Each review displays either the reader’s full name exactly as registered on their library card account, or “Bạn đọc ẩn danh” if the reader checked “Đăng ẩn danh” when submitting/editing (`FR-02-22`, Could). Internal review IDs are never shown on the UI. | `FR-02-22`, [ui-conventions.md](../../ui/ui-conventions.md) §2 |
| SR-008 | **Text validation and ownership enforcement:** Review text must be non-empty plain text of 1 to 2,000 characters (`FR-02-01`, `FR-02-03`), checked when the reader presses `#6`, which is never disabled for missing text. Readers can edit or delete only their own reviews (`FR-02-11`); a review removed by staff can no longer be edited or deleted (`MSG-19`). Readers can submit at most one report per review until its author edits it, after which they may report it once more (`FR-02-21`). | `FR-02-01`, `FR-02-03`, `FR-02-04`, `FR-02-11`, `FR-02-21` |
| SR-009 | **Report modal simplicity:** Modal `M-F02-01-02` contains no reason text box or category selector, and uses explicit action labels (“Báo cáo đánh giá” / “Huỷ”) rather than “Có” / “Không”. | `FR-02-09`, `AD-UC-14`, §10 Decisions, [ui-conventions.md](../../ui/ui-conventions.md) §1 |
| SR-010 | **Could scope boundary:** Edit own review (`FR-02-03`), Delete own review (`FR-02-04`), the rejection of a duplicate report or of a report on one's own review (`FR-02-21`, `FR-02-24`) and Post anonymously (`FR-02-22`) are Could functions inside this Must screen; they stay on the screen design. If one is cut from release scope, its controls and modals are omitted without removing `S-F02-01`. | [screen-list.md](../../screen-list.md) notes |
| SR-011 | **Sending failed:** When sending a review, an edit, a deletion or a report fails, the typed text stays and `#11` shows `MSG-20` with «Thử lại», which repeats the same send. `MSG-04` is used only when the page cannot load. | `FR-04-20` |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| `FR-02-01` | Provides the review editor (`#3`, 1–2,000 plain-text characters) and “Đăng đánh giá” button (`#6`) to submit a new review for the book. |
| `FR-02-02` | Displays book context (`#2`) and published reviews (`#7`, `#8`) paginated at 10 per page (newest first) with “Xem thêm đánh giá” (`#9`). |
| `FR-02-03` | Provides “Sửa” on the reader’s own review (`#7`), loads existing text into `#3`, and saves changes via “Lưu thay đổi” (`#6`) or leaves with «Huỷ» (`#17`). |
| `FR-02-04` | Provides “Xoá đánh giá” on the reader’s own review (`#7`) and confirms removal from public display via modal `M-F02-01-01`. |
| `FR-02-09` | Provides “Báo cáo đánh giá” on other readers’ reviews (`#8`), confirms submission via modal `M-F02-01-02`, and shows “Đã gửi báo cáo.” (`#13`). |
| `FR-02-11` | Rejects empty/over-limit text via `#12` Inline error, rejects non-owner edit/delete attempts via `#11` error Banner, and shows `MSG-19` in `#11` when the review was removed by the library. |
| `FR-02-12` | Displays confirmation Toast (`#13`) and refreshes the review list (`#7–#8`) after creating, editing, or deleting a review. |
| `FR-02-13` | Excludes reviews in state `Removed` from the displayed list (`#7–#8`) and total pagination count. |
| `FR-02-15` | Replaces the review list with Empty state message `#10` when the book is not found (`MSG-16`) or has no published reviews (`MSG-15`). |
| `FR-02-21` | Prevents duplicate reports by the same reader on the same review, unless the review was edited after that reader's last report, and displays the informational Toast “Bạn đã báo cáo đánh giá này.” in `#13`. |
| `FR-02-22` | Provides the “Đăng ẩn danh” checkbox (`#5`) and displays either the registered card full name or “Bạn đọc ẩn danh” on each review item (`#7–#8`). Could. |
| `FR-02-24` | Rejects a report on the reader's own review after sign-in and shows “Bạn không thể báo cáo đánh giá của chính mình.” in `#11` Banner. |
| `FR-04-08` | Checks reader session on write, edit, delete, and report actions, opening `M-F00-01` (`MSG-01`) when signed out; offers the sign-in link `#16` to a signed-out author. |
| `FR-04-20` | Keeps the data shown and typed, and shows `MSG-04` (load) or `MSG-20` (send) in `#11` with “Thử lại” (`#15`) when a network/server error occurs. |

## 8. Responsive and accessibility notes

- **Smallest supported width:** 360px (Reader mobile viewport, exported at 3x = 1080px).
- **What collapses or stacks on a narrow screen:** All sections (`#2` Book row, `#3–#6` Review editor card with `#16` or `#17`, `#7–#8` Review items, `#9` Load more button) stack vertically in a single 100%-width column with 16px screen padding (`space/unit`). Inside `M-F02-01-01` and `M-F02-01-02` (328px wide, centred vertically and horizontally), action buttons stack vertically at 360px with the Primary/Destructive button on top and Secondary button (“Huỷ”) below ([ui-conventions.md](../../ui/ui-conventions.md) §3).
- **Information never carried by colour alone:** Validation errors on `#3` combine a 2px `colour/error-red` field border with `#12` Inline error containing a “!” icon and explanatory text; counter `#3` pairs red text with an icon above 2,000 characters; `#11` Banners pair left border colour with an icon and text; the busy `#6` changes its label to «Đang gửi…»; Destructive actions (`#7` “Xoá đánh giá”, `M-F02-01-01` `#2`) pair `colour/error-red` with explicit labels and a trash icon ([ui-conventions.md](../../ui/ui-conventions.md) §5).
- **Text contrast and minimum size:** All text and control borders meet WCAG 2.2 AA (`≥ 4.5:1` for body/labels/links, `≥ 3:1` for borders and 20px `Plus Jakarta Sans` title) using tokens in [ui-conventions.md](../../ui/ui-conventions.md) §6. `#3` Text area uses 16px `Inter` text to prevent mobile browser zoom on focus. Interactive targets (`#1` Back button 44×44px, `#5` Checkbox row 44px height, `#6` Primary button 48px height, `#9` Load more button 48px height, `#16` Text link at least 44px high, `#17` Secondary button 48px height, Text buttons 44px high) meet the 44×44px Reader minimum ([ui-conventions.md](../../ui/ui-conventions.md) §5). Focusable controls display a 2px `colour/focus` (`#1074C3`) focus ring with 2px offset. In `M-F02-01-01` focus starts on «Huỷ»; Esc closes either modal like «Huỷ».

## 9. Open questions

None.

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID ([s-f02-01.png](../img/s-f02-01/s-f02-01.png), plus [m-f02-01-01.png](../img/m-f02-01-01/m-f02-01-01.png) and [m-f02-01-02.png](../img/m-f02-01-02/m-f02-01-02.png)).
- [x] Every visible element in the mockup appears in the element inventory (`#1`–`#17` on `S-F02-01`, `#1`–`#3` on `M-F02-01-01`, `#1`–`#3` on `M-F02-01-02`).
- [x] Every input element has a validation rule or an explicit "none" (`#3` Text area with counter has 1–2,000 plain-text rule; `#5` Checkbox has `none`).
- [x] All five states are filled in, or marked "not applicable" with a reason (covered for `S-F02-01` and both modals, plus Signed out, Editing and Sending).
- [x] Every navigation target is a Screen ID that exists in the Screen List (`M-F00-01`, `M-F02-01-01`, `M-F02-01-02`), `stays`, or `Existing OPAC Book Detail (exit)`.
- [x] Every element that displays data names the field it displays (`Book catalogue › title/author`, `Book review › review text/reviewer/posted date`, `Reader accounts › full registered name`).
- [x] Every linked FR exists in the Function List, and every action of this screen in an activity diagram is covered by an interaction row (`AD-UC-04`, `AD-UC-05`, `AD-UC-14`).

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Where does the reader submit a report? | In the modal M-F02-01-02 «Báo cáo đánh giá?» on S-F02-01, with no reason field. Confirmed by the group on 22/11/2026. | 08/11/2026 | [m-f02-01-02-notes.md](../notes/m-f02-01-02-notes.md); [ad-uc-14.md](../../../activity/ad-uc-14.md) section 5 |
| DEC-02 | Can a signed-out reader see «Sửa» and «Xoá đánh giá» on their own review? | No. They show only to the signed-in author. A signed-out reader sees every review as someone else's review, because the system cannot know the author before sign-in. Decided by Chi. | 03/12/2026 | [screen-spec-s-f02-02.md](screen-spec-s-f02-02.md); [ad-uc-04.md](../../../activity/ad-uc-04.md) |
| DEC-03 | How does a signed-out reader get to edit or delete an own review? | S-F02-01 and S-F02-02 show the Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn» under the review editor to every signed-out reader. It opens M-F00-01 (MSG-01); after sign-in the reader returns to the same book page and «Sửa» / «Xoá đánh giá» show on the reader's own review. Decided by Chi. | 03/12/2026 | [screen-spec-s-f02-02.md](screen-spec-s-f02-02.md); [ad-uc-04.md](../../../activity/ad-uc-04.md), [ad-uc-05.md](../../../activity/ad-uc-05.md), [ad-uc-06.md](../../../activity/ad-uc-06.md); [screen-transition.md](../../screen-transition.md); [usage-flow.md](../../usage-flow.md) |
