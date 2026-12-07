# Screen Spec: S-F02-02 Book information and reviews (QR landing page)

| Field | Value |
|---|---|
| Screen ID | `S-F02-02` |
| Screen name | Book information and reviews (QR landing page) |
| Actor | Reader |
| Priority | Must (edit and delete own review and post anonymously are Could parts inside this Must screen; post anonymously since 06/12/2026) |
| Feature | `F-02 Reviews & QR` |
| Activity diagrams | `AD-UC-06`, `AD-UC-04` (called) |
| Mockup image | [s-f02-02.png](../img/s-f02-02/s-f02-02.png) |
| Frame width | 360px (exported 3x = 1080px) |
| Wireframe source | [s-f02-02.html](../src/s-f02-02.html) (07/12/2026: numbers in reading order, Brand header `#1`, `#6` Review hint above `#7` Anonymous posting) |
| Wireframe notes | [s-f02-02-notes.md](../notes/s-f02-02-notes.md) (same element numbers as section 3) |
| Author | Hoa |
| Status | Reviewed |

## 1. Purpose

**Shown when:** The reader scans the QR code label on a physical book with a phone camera to open the QR landing link (`AD-UC-06` r1), or returns directly to this screen after completing OTP verification on `S-F00-02` following a signed-out review action or the sign-in link `#19` (`AD-UC-04` c1, c2).

**The user leaves this screen when:** There is no Back button. The reader taps the “Xem sách trên OPAC” link (`#4`) to open the book’s existing OPAC Book Detail page (exit), or triggers a signed-out write action, or the sign-in link `#19`, and chooses “Đăng nhập” in `M-F00-01` to go to `S-F00-01`. In the invalid-QR error state, where there is no book to open, the “Về OPAC” link (`#17`) opens the existing OPAC main menu.

## 2. Mockup

![S-F02-02](../img/s-f02-02/s-f02-02.png)

Numbered reference image: [s-f02-02-numbered.png](../img/s-f02-02/s-f02-02-numbered.png) (element numbers match Section 3; `#12`–`#18`, `#19` and `#20` appear in the other states; no Back button, Load more as `#11`).

Visual styling, spacing, typography, and colour tokens follow [ui-conventions.md#6-design-tokens](../../ui/ui-conventions.md#6-design-tokens).

### State → Image

Each image is exported from the HTML source: state `<state>` of [s-f02-02.html](../src/s-f02-02.html) gives `s-f02-02-<state>.png` and `s-f02-02-<state>-numbered.png` (Default: `s-f02-02.png`).

| State (HTML) | Image |
|---|---|
| Default (`default`) | [s-f02-02.png](../img/s-f02-02/s-f02-02.png) · [s-f02-02-numbered.png](../img/s-f02-02/s-f02-02-numbered.png) |
| Signed out (`unauthenticated`) | [s-f02-02-unauthenticated.png](../img/s-f02-02/s-f02-02-unauthenticated.png) · [s-f02-02-unauthenticated-numbered.png](../img/s-f02-02/s-f02-02-unauthenticated-numbered.png) |
| Editing own review (`editing`) | [s-f02-02-editing.png](../img/s-f02-02/s-f02-02-editing.png) · [s-f02-02-editing-numbered.png](../img/s-f02-02/s-f02-02-editing-numbered.png) |
| Sending (`sending`) | [s-f02-02-sending.png](../img/s-f02-02/s-f02-02-sending.png) · [s-f02-02-sending-numbered.png](../img/s-f02-02/s-f02-02-sending-numbered.png) |
| Empty (`empty`, MSG-15) | [s-f02-02-empty.png](../img/s-f02-02/s-f02-02-empty.png) · [s-f02-02-empty-numbered.png](../img/s-f02-02/s-f02-02-empty-numbered.png) |
| Loading (`loading`) | [s-f02-02-loading.png](../img/s-f02-02/s-f02-02-loading.png) · [s-f02-02-loading-numbered.png](../img/s-f02-02/s-f02-02-loading-numbered.png) |
| Error, invalid QR code (`error`) | [s-f02-02-error.png](../img/s-f02-02/s-f02-02-error.png) · [s-f02-02-error-numbered.png](../img/s-f02-02/s-f02-02-error-numbered.png) |
| Error-2, sending failed (`error-2`, MSG-20) | [s-f02-02-error-2.png](../img/s-f02-02/s-f02-02-error-2.png) · [s-f02-02-error-2-numbered.png](../img/s-f02-02/s-f02-02-error-2-numbered.png) |
| Error-3, field validation (`error-3`) | [s-f02-02-error-3.png](../img/s-f02-02/s-f02-02-error-3.png) · [s-f02-02-error-3-numbered.png](../img/s-f02-02/s-f02-02-error-3-numbered.png) |
| Error-5, review removed by the library (`error-5`, MSG-19) | [s-f02-02-error-5.png](../img/s-f02-02/s-f02-02-error-5.png) · [s-f02-02-error-5-numbered.png](../img/s-f02-02/s-f02-02-error-5-numbered.png) |
| Success (`success`) | [s-f02-02-success.png](../img/s-f02-02/s-f02-02-success.png) · [s-f02-02-success-numbered.png](../img/s-f02-02/s-f02-02-success-numbered.png) |

Overview sheet of all states (reference only, not the main image): [s-f02-02-states.png](../img/s-f02-02/s-f02-02-states.png).

The delete confirmation is the shared modal `M-F02-01-01`, drawn over `S-F02-01` ([m-f02-01-01.png](../img/m-f02-01-01/m-f02-01-01.png), see [screen-spec-s-f02-01.md](screen-spec-s-f02-01.md) §3.1); it is not drawn again here.

## 3. Element inventory

This screen embeds the **same review panel as `S-F02-01`** (`#5`–`#11`, `#13`, `#15`, `#19`, `#20`), reusing identical component names and rules, with the Report action omitted.

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Brand header | Brand header | Logo of the National Library of Vietnam ([logo-nlv.png](../../ui/assets/logo-nlv.png)), 32px high, above the Screen header, centred; alt text «Thư viện Quốc gia Việt Nam» | Yes | none |
| 2 | Screen title | Screen header | Title “Thông tin và đánh giá sách” only; **no Back button** in any state, because the page is opened only by scanning the QR label (exception to [ui-conventions.md](../../ui/ui-conventions.md) §3 Screen header) | Yes | none |
| 3 | Book information | Book row | book cover image; `Book catalogue › title` (e.g., “Principles of Economics”), `Book catalogue › author` (e.g., “N. Gregory Mankiw”), `Book catalogue › subjects` (e.g., “Chủ đề: Kinh tế học”), and section “Tóm tắt” with `Book catalogue › summary`; no Format label (`FR-02-05`) | Yes | none |
| 4 | OPAC book link | Text link | “Xem sách trên OPAC” (`FR-02-05`) | Yes | none |
| 5 | Review editor (same review panel as S-F02-01) | Text area with counter | Section heading “Viết đánh giá”, label “Nội dung đánh giá”, placeholder “Chia sẻ cảm nhận của bạn về cuốn sách…”, bound to `Book review › review text`; counter `<n>/2.000` (e.g., `0/2.000`). In edit mode, pre-fills the reader’s existing `Book review › review text`, and `#20` «Huỷ» appears under `#8` (`FR-02-01`, `FR-02-03`, `FR-02-11`) | Yes | Checked on press of `#8`: plain text only, 1–2,000 characters (`FR-02-01`, `FR-02-03`, `FR-02-11`). Reject empty text or >2,000 characters |
| 6 | Review hint (same review panel as S-F02-01) | Hint text | Hint line of `#5`, directly under the field (below `#15` Inline error when it is shown), small `colour/text-muted` text: “Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân.” (`MSG-14`). Passive text: not a link, no action | No | none |
| 7 | Anonymous posting (same review panel as S-F02-01) | Checkbox | Label “Đăng ẩn danh”; bound to `Reader accounts › full registered name` (unchecked by default: displays full name as registered; checked: displays “Bạn đọc ẩn danh”) (`FR-02-22`, Could) | No | none |
| 8 | Submit review (same review panel as S-F02-01) | Primary button | “Đăng đánh giá” (create mode) / “Lưu thay đổi” (edit mode) (`FR-02-01`, `FR-02-03`). Never disabled because the text is missing; while the review is being sent it shows «Đang gửi…» and is disabled (busy button, no Skeleton) | Yes | none |
| 9 | Own review (same review panel as S-F02-01) | Review item | Section heading “Đánh giá từ bạn đọc”; `Book review › reviewer` (full name or “Bạn đọc ẩn danh”), Status badge “Đánh giá của bạn”, `Book review › posted date` (`dd/MM/yyyy`), `Book review › review text` cut after 4 lines with “…” and the Text button «Xem thêm» (no internal review ID displayed on UI); Text buttons “Sửa” and “Xoá đánh giá” (`.danger` variant), shown only to the signed-in author; no Report action (`FR-02-03`, `FR-02-04`, `FR-02-13`, `FR-02-22`) | No | none |
| 10 | Other readers’ reviews | Review item | `Book review › reviewer` (full name or “Bạn đọc ẩn danh”), `Book review › posted date` (`dd/MM/yyyy`), `Book review › review text` cut after 4 lines with “…” and «Xem thêm» (no internal review ID displayed on UI; no Report action on QR page) (`FR-02-02`, `FR-02-13`, `FR-02-22`) | No | none |
| 11 | Load more reviews (same review panel as S-F02-01) | Load more button | “Xem thêm đánh giá”, full width at the end of the review list; shown while more published reviews remain; each tap appends the next 10 published reviews (`FR-02-02`) | No | none |
| 12 | Empty list message | Empty state | `MSG-15` “Chưa có đánh giá nào. Hãy là người đầu tiên viết đánh giá cho cuốn sách này.” while `#3` Book information remains visible (a book that is not found is the Error state) (`FR-02-15`) | No | none |
| 13 | Success confirmation | Toast | “Đã đăng đánh giá.” / “Đã cập nhật đánh giá.” / “Đã xoá đánh giá.” (`FR-02-12`) | No | none |
| 14 | Loading placeholder | Skeleton | Placeholder blocks matching `#3` Book information, `#5–#8` review editor, and `#9–#10` review list (`MSG-05`); only while the page loads | No | none |
| 15 | Field validation feedback | Inline error | Shared review-panel validation error displayed directly under `#5` Review editor with “!” icon and 2px `colour/error-red` field border: “Bạn chưa viết nội dung đánh giá. Hãy nhập ít nhất 1 ký tự.” (empty) or “Đánh giá dài quá 2.000 ký tự. Hãy rút gọn bớt.” (over 2,000 characters) (`FR-02-01`, `FR-02-11`) | No | none |
| 16 | Retry action | Secondary button | “Thử lại” inside the `MSG-04` or `MSG-20` error Banner `#18`; after `MSG-20` it repeats the same send (`FR-04-20`) | No | none |
| 17 | Way out of the invalid-QR error | Text link | “Về OPAC”, in the error Banner `#18`, `colour/error-red` underlined; shown only when the QR code is linked to no book, because `#4` has no book to open; opens the existing OPAC main menu | No | none |
| 18 | Page-level feedback | Banner | Error Banner at the top of the content: invalid QR (“Không tìm thấy sách. Mã QR không gắn với sách nào. Bạn quét lại mã trên sách hoặc tìm sách trên OPAC nhé.”, `FR-02-16`); `MSG-04` load failed (“Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.”); `MSG-20` sending failed (“Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.”) (`FR-04-20`); `MSG-19` own review removed by the library (“Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa.”); non-owner edit/delete (“Không thể thực hiện thao tác trên đánh giá không thuộc về bạn.”) (`FR-02-11`); icon + text, no bold title line | No | none |
| 19 | Sign-in link for review ownership (same review panel as S-F02-01) | Text link | “Đăng nhập để sửa hoặc xoá đánh giá của bạn”, under the review editor, shown to every signed-out reader; opens `M-F00-01` (`MSG-01`) and returns to this QR page after OTP sign-in, where «Sửa» and «Xoá đánh giá» show on the reader’s own review (`AD-UC-04` r8, d10, c2; `FR-04-08`) | No | none |
| 20 | Cancel edit (same review panel as S-F02-01) | Secondary button | “Huỷ” under `#8` «Lưu thay đổi», shown only in edit mode; leaves the edit without saving and returns `#5` to an empty create mode (`FR-02-03`) | No | none |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | `#1` Brand header, `#2` Screen header (title only, no Back), `#3` Book information (cover image, title, author, subjects, summary), `#4` “Xem sách trên OPAC” link, `#5–#8` empty Review editor (`0/2.000`, “Đăng ẩn danh” unchecked, “Đăng đánh giá”), and `#9–#10` published reviews (newest first, excluding `Removed` reviews; each text cut after 4 lines with «Xem thêm»; own reviews show “Sửa” and “Xoá đánh giá”; other readers’ reviews have no Report action; first 10 reviews), and `#11` Load more button “Xem thêm đánh giá” at the end of the list while more published reviews remain (`FR-02-05`, `FR-02-01`, `FR-02-02`, `FR-02-03`, `FR-02-04`, `FR-02-13`, `FR-02-22`). | Signed-in reader scans a valid physical book QR code that links to a book in the synced catalogue with at least 1 published review (`AD-UC-06` r1). |
| Signed out | As Default, but no review shows «Sửa» or «Xoá đánh giá» (every review looks like another reader’s review), and `#19` “Đăng nhập để sửa hoặc xoá đánh giá của bạn” is shown under the review editor. | Reader who is not signed in scans the QR code (`AD-UC-04` d2). |
| Editing own review | `#5` pre-filled with the own review’s text and its counter, `#8` “Lưu thay đổi” and `#20` “Huỷ” under it; the own review `#9` shows no actions while it is being edited (`FR-02-03`). | Signed-in author taps «Sửa» on `#9` (`AD-UC-06` c2). |
| Sending | `#8` shows «Đang gửi…» and is disabled; `#5` and `#7` cannot be changed; the rest of the page stays as it was; no Skeleton ([ui-conventions.md](../../ui/ui-conventions.md) §3 Skeleton). | Reader presses «Đăng đánh giá» or «Lưu thay đổi» with valid text, until the server answers. |
| Empty (no data) | `#1` Brand header, `#2` Screen header, `#3` Book information, `#4` OPAC book link, `#5–#8` Review editor, and `#12` Empty state message replacing the review list; no `#11` Load more (`FR-02-15`). | Scanned QR code links to a valid book in the catalogue that has 0 published reviews (all reviews are `Removed` or none exist) (`FR-02-15`). |
| Loading | `#1` Brand header, `#2` Screen header and `#14` Skeleton blocks replacing book information and review content; no loading text (`MSG-05`). While `#11` loads the next page, the reviews already shown stay and `#11` is disabled. | Initial page load upon QR scan, or loading the next page via `#11`. |
| Error | **Error (invalid QR / book not found):** `#1` Brand header, `#2` Screen header and the `#18` error Banner “Không tìm thấy sách. Mã QR không gắn với sách nào. Bạn quét lại mã trên sách hoặc tìm sách trên OPAC nhé.” with the `#17` Text link “Về OPAC”; no book information, no review panel; no scan is counted (`FR-02-16`).<br>**Error-2 (sending failed):** existing page content and the typed text kept; `#18` error Banner shows `MSG-20` with `#16` «Thử lại», which repeats the same send (`FR-04-20`). A failed page load shows `MSG-04` with `#16` in the same Banner (same image).<br>**Error-3 (field validation):** existing page content kept; `#5` Review editor gets 2px `colour/error-red` border, the counter turns red with an icon above 2,000, and `#15` Inline error appears below the field (`FR-02-01`, `FR-02-11`).<br>**Error-5 (own review removed by the library):** `#18` error Banner `MSG-19`; the refreshed list no longer shows that review (`FR-02-11`). A non-owner edit or delete shows “Không thể thực hiện thao tác trên đánh giá không thuộc về bạn.” in the same Banner (same image). | QR code is not linked to any book in the synced catalogue, including a book no longer in the catalogue (`FR-02-16`); sending or loading fails (`FR-04-20`); reader submits empty or >2,000-character review text (`AD-UC-04` d3 [No], d5 [No]); author edits or deletes a review that staff removed in the meantime; reader attempts to edit/delete another reader’s review (`AD-UC-04` d4 [No], d7 [No]). |
| Success / confirmation | `#13` Toast appears for 4 seconds (“Đã đăng đánh giá.”, “Đã cập nhật đánh giá.”, or “Đã xoá đánh giá.”) and the review list refreshes to reflect the saved, updated, or removed review; the image shows «Đã đăng đánh giá.», the other texts share it (`FR-02-12`). | Reader successfully submits a new review (`AD-UC-04` s3), saves an edited review (`AD-UC-04` s5), or confirms deletion in `M-F02-01-01` (`AD-UC-04` s6). |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | `#11` Load more button (`Xem thêm đánh giá`) | tap | Appends the next 10 published reviews (newest first, excluding `Removed`) below the list and keeps the scroll position; the button disappears when no more published reviews remain. Same behaviour as on `S-F02-01` (`FR-02-02`). | stays |
| 2 | `#4` OPAC book link (`Xem sách trên OPAC`) | tap | Leaves the QR landing page and opens the book’s existing OPAC Book Detail page (`FR-02-05`). | Existing OPAC Book Detail (exit) |
| 3 | `#5` Review editor / `#7` Anonymous posting / `#8` Submit review (`Đăng đánh giá` / `Lưu thay đổi`) [signed in] | type plain text, optionally toggle “Đăng ẩn danh”, and tap submit | Checks the text (1–2,000 chars, plain text). If invalid, shows `#15` Inline error. If valid, `#8` shows «Đang gửi…» (Sending), then saves the new review (`FR-02-01`, `FR-02-22`) or updates the own review (`FR-02-03`), shows `#13` Toast (“Đã đăng đánh giá.” or “Đã cập nhật đánh giá.”) and refreshes `#9–#10` (`FR-02-12`). If sending fails, shows `MSG-20` in `#18` and keeps the text. | stays |
| 4 | `#5` Review editor / `#8` Submit review [signed out] | attempt to write/submit a review without a valid session | Denies unauthenticated write (`FR-04-08`) and opens sign-in prompt `M-F00-01` (`MSG-01`). If reader chooses “Đăng nhập”, navigates to `S-F00-01` → `S-F00-02` and returns to `S-F02-02` upon OTP acceptance, where the pending send continues (`BR-04`). | `M-F00-01` (see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 5 | `#9` Own review › `Sửa` [signed in] | tap | Switches `#5` Review editor into edit mode pre-filled with the selected review’s text, changes `#8` to “Lưu thay đổi”, and shows `#20` «Huỷ» (`FR-02-03`, `AD-UC-06` c2). If staff removed the review in the meantime, shows `MSG-19` in `#18` and refreshes the list. | stays |
| 6 | `#20` Cancel edit (`Huỷ`) | tap | Leaves edit mode without saving; `#5` returns to an empty create mode and `#9` shows its actions again. | stays |
| 7 | `#9` Own review › `Sửa` / `Xoá đánh giá` [signed out] | — | Not shown: before sign-in the author is not known, so no review shows «Sửa» or «Xoá đánh giá». The reader uses `#19` instead. | — |
| 8 | `#19` Sign-in link (`Đăng nhập để sửa hoặc xoá đánh giá của bạn`) [signed out] | tap | Opens `M-F00-01` (`MSG-01`). After «Đăng nhập» and OTP sign-in the reader returns to this QR page, and «Sửa» / «Xoá đánh giá» show on the reader’s own review; «Để sau» or «Huỷ» leaves the page unchanged (`AD-UC-04` r8, d10, c2). | `M-F00-01` (see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 9 | `#9` Own review › `Xoá đánh giá` [signed in] | tap | Opens shared confirmation modal `M-F02-01-01` over dimmed `S-F02-02` (`AD-UC-06` c3, `AD-UC-04` r4/d6). | `M-F02-01-01` (see [screen-spec-s-f02-01.md](screen-spec-s-f02-01.md) §3.1) |
| 10 | `#9` / `#10` Text button `Xem thêm` | tap | Shows the whole review text in place; the button becomes «Thu gọn». Shown only under a text cut after 4 lines. | stays |
| 11 | `#16` Retry action (`Thử lại`) | tap | After `MSG-04`, loads the page again; after `MSG-20`, repeats the same send; clears the Banner on success (`FR-04-20`). | stays |
| 12 | `#17` “Về OPAC” [invalid QR] | tap | Leaves the page and opens the existing OPAC main menu. | Existing OPAC main menu (exit) |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | **Same review panel as `S-F02-01`, without Report:** `S-F02-02` embeds the identical review editor, anonymity toggle, own-review actions (“Sửa”, “Xoá đánh giá”, «Huỷ» in edit mode), sign-in link and deletion modal `M-F02-01-01` defined in [screen-spec-s-f02-01.md](screen-spec-s-f02-01.md) using the same component names, but omits “Báo cáo đánh giá” (`UC-14` is not called from `AD-UC-06`). | §10 Decisions, `AD-UC-06`, [ui-conventions.md](../../ui/ui-conventions.md) §3 |
| SR-002 | **Public reading, authenticated mutations:** Scanning a QR code to view book details and published reviews requires no sign-in (`FR-02-05`, `FR-02-02`). Creating a review requires a valid reader session; an unauthenticated attempt opens `M-F00-01` (`MSG-01`) and returns to `S-F02-02` after OTP sign-in. «Sửa» and «Xoá đánh giá» are shown only to the signed-in author; a signed-out reader sees the Text link `#19` «Đăng nhập để sửa hoặc xoá đánh giá của bạn» under the review editor, which signs in and comes back to the same page. | `FR-04-08`, `AD-UC-04` d0/d1, `AD-UC-04` r8/d10/c2, `BR-04` |
| SR-003 | **Exit path to existing OPAC:** Because `S-F02-02` is entered externally via a phone camera QR scan, it provides the “Xem sách trên OPAC” Text link (`#4`) to the book’s existing OPAC Book Detail page. | `FR-02-05`, §10 Decisions, [screen-transition.md](../../screen-transition.md) §1 |
| SR-004 | **Invalid QR code handling:** When the scanned QR code does not map to any book in the synced catalogue (also a book no longer in the catalogue), the system shows only the `#18` error Banner “Không tìm thấy sách. …” with the `#17` Text link «Về OPAC» to the existing OPAC main menu, so the page is not a dead end, and counts no scan. | `FR-02-16`, `BR-21`, §10 Decisions, [screen-list.md](../../screen-list.md) |
| SR-005 | **Background QR scan counting:** Opening `S-F02-02` for a valid physical book triggers a background QR scan count increment (`FR-02-06`, Could) with no separate UI element on this screen. | `FR-02-06`, [screen-list.md](../../screen-list.md) |
| SR-006 | **Visibility, identity, and validation rules:** Published reviews exclude `Removed` reviews, also for their author (`FR-02-13`), display either the registered card full name or “Bạn đọc ẩn danh” (`FR-02-22`, Could), hide internal review IDs, allow multiple reviews per reader (`AD-UC-04`), and enforce 1–2,000 plain-text characters, checked when the reader presses `#8` (`FR-02-01`, `FR-02-03`, `FR-02-11`). | `FR-02-01`, `FR-02-03`, `FR-02-11`, `FR-02-13`, `FR-02-22`, `AD-UC-04` |
| SR-007 | **Could scope boundary:** Edit own review (`FR-02-03`), Delete own review (`FR-02-04`) and Post anonymously (`FR-02-22`) are Could functions inside this Must screen; they stay on the screen design. If one is cut from release scope, its controls (and `M-F02-01-01` for deletion) are omitted without removing `S-F02-02`. | [screen-list.md](../../screen-list.md) notes |
| SR-008 | **No Back button:** The Screen header shows only the title in every state (Default, Empty, Loading, Error, Success, and when the reader returns after sign-in). The only way to open `S-F02-02` is scanning the QR label on the book; the way out is the “Xem sách trên OPAC” Text link (`#4`), or `#17` “Về OPAC” when the QR code is linked to no book. This is an exception to the [ui-conventions.md](../../ui/ui-conventions.md) §3 Screen header rule. | §10 Decisions |
| SR-009 | **Review paging (same as `S-F02-01`):** Published reviews are shown 10 per page, newest first. `#11` “Xem thêm đánh giá” is shown whenever more published reviews remain after those already displayed, and is hidden when none remain. Each review text is cut after 4 lines with “…” and «Xem thêm». | `FR-02-02` |
| SR-010 | **Sending failed:** When sending a review, an edit or a deletion fails, the typed text stays and `#18` shows `MSG-20` with «Thử lại», which repeats the same send. `MSG-04` is used only when the page cannot load. | `FR-04-20` |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| `FR-02-01` | Provides the shared review editor (`#5`, 1–2,000 plain-text characters) and “Đăng đánh giá” button (`#8`) to submit a new review from the QR landing page. |
| `FR-02-02` | Displays published reviews (`#9`, `#10`) for the scanned book, newest first, 10 per page, with `#11` Load more button “Xem thêm đánh giá” while more published reviews remain. |
| `FR-02-03` | Provides “Sửa” on the reader’s own review (`#9`), pre-fills `#5`, and saves changes via “Lưu thay đổi” (`#8`) or leaves with «Huỷ» (`#20`). |
| `FR-02-04` | Provides “Xoá đánh giá” on the reader’s own review (`#9`) and confirms removal from public display via modal `M-F02-01-01`. |
| `FR-02-05` | Displays physical book information (`#3`: title, author, subjects, summary) and the “Xem sách trên OPAC” link (`#4`) upon scanning a valid book QR code. |
| `FR-02-11` | Rejects empty/over-limit review text via `#15` Inline error, rejects non-owner edit/delete attempts via `#18` Banner, and shows `MSG-19` in `#18` when the review was removed by the library. |
| `FR-02-12` | Displays confirmation Toast (`#13`) and refreshes the review list (`#9–#10`) after creating, editing, or deleting a review. |
| `FR-02-13` | Excludes reviews in state `Removed` from the displayed review list (`#9–#10`). |
| `FR-02-15` | Replaces the review list with Empty state message `#12` while keeping `#3` Book information visible when the book has no published reviews. |
| `FR-02-16` | Displays the “Không tìm thấy sách.” error state (`#18` Banner, with `#17` “Về OPAC”) when the scanned QR code is linked to no book. |
| `FR-02-22` | Provides the “Đăng ẩn danh” checkbox (`#7`) and displays either the registered card full name or “Bạn đọc ẩn danh” on each review item (`#9–#10`). Could. |
| `FR-04-08` | Checks reader session on write, edit, and delete review actions, opening `M-F00-01` (`MSG-01`) when signed out; offers the sign-in link `#19` to a signed-out author. |
| `FR-04-20` | Keeps the data shown and typed, and shows `MSG-04` (load) or `MSG-20` (send) in `#18` with “Thử lại” (`#16`) when a network/server error occurs. |

## 8. Responsive and accessibility notes

- **Smallest supported width:** 360px (Reader mobile viewport opened from phone camera, exported at 3x = 1080px).
- **What collapses or stacks on a narrow screen:** All sections (`#1` Brand header, `#3` Book information, `#4` OPAC link, `#5–#8` Review editor with `#19` or `#20`, `#9–#10` Review items, `#11` Load more button) stack vertically in a single 100%-width column with 16px screen padding (`space/unit`). Confirmation modal `M-F02-01-01` (328px wide, centred vertically and horizontally) stacks buttons vertically at 360px with Destructive button on top and Secondary button (“Huỷ”) below ([ui-conventions.md](../../ui/ui-conventions.md) §3).
- **Information never carried by colour alone:** Validation errors on `#5` combine a 2px `colour/error-red` field border with `#15` Inline error containing a “!” icon and explanatory text; `#18` error Banners pair left border colour with an icon and text; `#4` “Xem sách trên OPAC” Text link uses underline + `colour/link`, and `#17` «Về OPAC» inside the error Banner uses underline + `colour/error-red`; the busy `#8` changes its label to «Đang gửi…»; Destructive actions (`#9` “Xoá đánh giá”, `M-F02-01-01` `#2`) pair `colour/error-red` with explicit labels and a trash icon ([ui-conventions.md](../../ui/ui-conventions.md) §5).
- **Text contrast and minimum size:** All text and control borders meet WCAG 2.2 AA (`≥ 4.5:1` for body/labels/links, `≥ 3:1` for borders and 20px `Plus Jakarta Sans` title) using tokens in [ui-conventions.md](../../ui/ui-conventions.md) §6. `#5` Text area uses 16px `Inter` text to prevent mobile browser zoom on focus. Interactive targets (`#4`, `#17` and `#19` Text links at least 44px high, `#7` Checkbox row 44px height, `#8` Primary button 48px height, `#20` Secondary button 48px height, `#11` Load more button 48px height, full width) meet the 44×44px Reader minimum ([ui-conventions.md](../../ui/ui-conventions.md) §5). Focusable controls display a 2px `colour/focus` (`#1074C3`) focus ring with 2px offset.

## 9. Open questions

None.

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID ([s-f02-02.png](../img/s-f02-02/s-f02-02.png)).
- [x] Every visible element in the mockup appears in the element inventory (`#1`–`#11` in Default, numbered in reading order; `#12`–`#18`, `#19`, `#20` in the other states).
- [x] Every input element has a validation rule or an explicit "none" (`#5` Text area with counter has 1–2,000 plain-text rule; `#7` Checkbox has `none`).
- [x] All five states are filled in, or marked "not applicable" with a reason (`Default`, `Empty`, `Loading`, `Error` / `Error-2` / `Error-3` / `Error-5`, `Success`, plus Signed out, Editing and Sending).
- [x] Every navigation target is a Screen ID that exists in the Screen List (`M-F00-01`, `M-F02-01-01`), `stays`, `Existing OPAC Book Detail (exit)` or `Existing OPAC main menu (exit)`.
- [x] Every element that displays data names the field it displays (`Book catalogue › title/author/subjects/summary`, `Book review › review text/reviewer/posted date`, `Reader accounts › full registered name`).
- [x] Every linked FR exists in the Function List, and every action of this screen in an activity diagram is covered by an interaction row (`AD-UC-06`, `AD-UC-04`).

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | After a QR scan, where does the reader write, edit and delete an own review? | On S-F02-02 itself, with the same review panel as S-F02-01 and the modal M-F02-01-01. Report (UC-14) is offered only on S-F02-01, because AD-UC-06 has no Report call. Confirmed by the group on 22/11/2026. | 08/11/2026 | [screen-spec-s-f02-01.md](screen-spec-s-f02-01.md); [ad-uc-06.md](../../../activity/ad-uc-06.md) section 5 |
| DEC-02 | How does the reader leave S-F02-02, and does it have Back? | There is no Back button in any state, because the page opens only from a scan of the QR label. With a valid QR code the way out is the Text link «Xem sách trên OPAC» to that book's existing OPAC Book Detail page. When the QR code is linked to no book, the error state shows the Text link «Về OPAC» to the OPAC main menu instead. The link was set on 08/11/2026, the missing Back on 22/11/2026, «Về OPAC» on 23/11/2026 and which link shows where on 03/12/2026, by the group and Chi. | 08/11/2026 | [screen-transition.md](../../screen-transition.md); [ad-uc-06.md](../../../activity/ad-uc-06.md); [ui-conventions.md](../../ui/ui-conventions.md) sections 1 and 3 |
| DEC-03 | Does S-F02-02 have «Xem thêm đánh giá»? | Yes, as on S-F02-01: 10 reviews per page, shown while more published reviews remain. Decided by the group. | 22/11/2026 | [screen-spec-s-f02-01.md](screen-spec-s-f02-01.md); [ad-uc-06.md](../../../activity/ad-uc-06.md) |
