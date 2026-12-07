# UI Conventions: Group H Library Core System

<!--
DBIZ2 Lesson 8 template. File: EXTERNAL [ui-conventions.md](ui-conventions.md)
One page. It keeps screens consistent with each other when different members, or different AI
tools, draw them. In DBIZ3 the coding agent reads this file before it builds any screen.
-->

Version v1.6 · 07/12/2026 (v1.5 07/12/2026, v1.4 07/12/2026, v1.3 07/12/2026, v1.2 07/12/2026, v1.1 07/12/2026, v1.0 07/12/2026) · Owner: Linh · Reviewer: Chi · Applies to the 15 screens and 5 modals in [screen-list.md](../screen-list.md).
Version rule: this file reaches v1.0 when every PNG has been re-exported from its HTML and checked against
[W1](../../function-list/w1-function-list.md); until then it stays v0.x.
A picture of every component: [ui-components.png](ui-components.png) (from [ui-components.html](ui-components.html)).

Every mockup, notes file and screen spec follows this file. A value (colour, size, wording pattern) is defined
once, here; [ui-tokens.css](ui-tokens.css) copies section 6 exactly. Sections 1–5 follow `ui-conventions-template.md`;
section 6 follows the teacher's LabDesk example; section 7 is added by the Lesson 8 guide. The decisions behind
these values are recorded in section 9.

## 1. Language and tone

- Interface language: **Vietnamese**. Every text on wireframes and in the product is
  Vietnamese with full diacritics; this document and the screen specs stay in English. No language switch: no FR asks for one.
- Address the reader or staff member as "bạn". Short, plain sentences; no jargon such as "session", "OTP" or "token"
  in reader-facing text — say "mã" and "đăng nhập".
- Button labels are verbs that say what will happen. Never "OK", "Gửi đi", "Có" or "Không". Standard labels, used
  exactly as written on every screen:

| Action | Label | Where |
|---|---|---|
| Show shelf location | Xem vị trí kệ sách | OPAC link → S-F01-01 |
| Save to my list | Lưu vào danh sách | S-F01-01 (FR-03-06) |
| View on map | Xem trên bản đồ | S-F01-01 (FR-01-03) |
| Send code | Gửi mã | S-F00-01 |
| Send a new code | Gửi mã mới | S-F00-02 (FR-04-04, FR-04-16) |
| Sign in | Đăng nhập | S-F00-02, S-F00-03, M-F00-01 |
| Not now | Để sau | M-F00-01 |
| Post review | Đăng đánh giá | S-F02-01, S-F02-02 (FR-02-01) |
| Edit (own review) | Sửa | Review item |
| Save changes | Lưu thay đổi | S-F02-01, S-F02-02, S-F03-02 (reading status and progress, and reading preferences; never «Lưu sở thích») |
| Open the progress editor of a book | Cập nhật tiến độ | S-F03-02 (FR-03-04) |
| Delete review (reader, own) | Xoá đánh giá | Review item, M-F02-01-01 (FR-02-04) |
| Report review | Báo cáo đánh giá | Review item, M-F02-01-02 (FR-02-09) |
| Load more reviews | Xem thêm đánh giá | S-F02-01, S-F02-02 (FR-02-02) |
| Load more rows / show the rest of a cut review | Xem thêm | S-F03-02, S-F03-03 (20 more rows); a review text cut after 4 lines |
| Sign in to edit or delete an own review | Đăng nhập để sửa hoặc xoá đánh giá của bạn | S-F02-01, S-F02-02, Text link under the review editor, signed-out readers only; opens M-F00-01 |
| Tick every row of the page shown | Chọn cả trang | S-F02-03, Checkbox above the list |
| Previous page / Next page | Trang trước / Trang sau | Pagination: S-F02-03, S-F03-01 |
| Reading preferences | Sở thích | S-F03-07 header → S-F03-02 |
| Sign out (staff) | Đăng xuất | Staff screen header: S-F04-01, S-F02-03, S-F02-04 (FR-04-21) |
| Remove (saved book) | Bỏ khỏi danh sách | S-F03-03 (FR-03-08) |
| Print labels | In nhãn | S-F02-03 (FR-02-08) |
| Print | In | M-F02-03-01 |
| Confirm the sheet was printed | Đã in xong | M-F02-03-01 (FR-02-08): Secondary button; the only action that records the books as label-printed; on a reprint it writes only the audit entry |
| Reprint labels | In lại nhãn | S-F02-03 under the filter «Đã in nhãn» (FR-02-25): Primary button |
| Remove review (staff) | Gỡ đánh giá | S-F02-04, M-F02-04-01 (FR-02-10) |
| Dismiss report | Bỏ qua báo cáo | S-F02-04 (FR-02-20) |
| Send chat message | Gửi | S-F03-06 |
| Cancel (in a modal) | Huỷ | modals; also S-F00-01, S-F00-02 (returns to the starting screen, pending action kept); also leaves an in-place edit without saving (review edit mode on S-F02-01, S-F02-02; progress editor on S-F03-02) |
| Try again | Thử lại | Repeats exactly what failed. MSG-04 after a failed load: loads the page or the list again. MSG-04 after the Library Internal System did not answer a staff-role check during a staff action (FR-04-23): checks the role again and, if valid, repeats that action, for example «Đã in xong» or «Gỡ đánh giá». MSG-20 after a failed send: repeats the same send, the typed data kept |
| Back | Quay lại | Screen header |
| Close print preview | Đóng | M-F02-03-01 |
| View the scanned book on the OPAC | Xem sách trên OPAC | S-F02-02, valid QR only |
| Back to the OPAC (book not found) | Về OPAC | S-F02-02 error state, to the OPAC main menu |
| Open an online book from the filter results | Mở trên OPAC | S-F03-01 (FR-03-02, FR-03-13) |
| Open a book from a chatbot or recommendation card | Xem chi tiết sách | S-F03-06; on S-F03-07 the whole row opens it |
| Use the format filter (AI unavailable) | Lọc theo hình thức | S-F03-06 error Banner |
| Set reading preferences (no data yet) | Thiết lập sở thích đọc ngay | S-F03-07 Cold-start Banner; leads to the same screen as «Sở thích» |
| Sign in again from a protected screen | Đăng nhập | Sign-in required state of S-F03-02, S-F03-03, S-F03-07 |

- The five OPAC links above are five different actions (different targets), so they keep different names.
- One action, one name, on every screen: "Lưu vào danh sách" is never also "Thêm" or "Đánh dấu"; "Bỏ khỏi danh sách"
  (saved book) is never "Xoá"; "Xoá đánh giá" (reader, own review) and "Gỡ đánh giá" (staff, FR-02-10) stay different
  because they are different actions.
- Screen titles: Vietnamese title per screen, same meaning as the "Screen name" column of [screen-list.md](../screen-list.md):

| Screen | Title | Screen | Title |
|---|---|---|---|
| S-F00-01 | Đăng nhập | S-F02-04 | Đánh giá bị báo cáo |
| S-F00-02 | Nhập mã xác thực | S-F03-01 | Lọc theo hình thức |
| S-F00-03 | Đăng nhập nhân viên | S-F03-02 | Lịch sử đọc và sở thích |
| S-F01-01 | Vị trí kệ sách | S-F03-03 | Sách đã lưu |
| S-F01-02 | Bản đồ thư viện | S-F03-06 | Trợ lý tìm sách AI |
| S-F02-01 | Đánh giá sách | S-F03-07 | Sách gợi ý cho bạn |
| S-F02-02 | Thông tin và đánh giá sách | S-F04-01 | Trang nhân viên |
| S-F02-03 | In nhãn mã QR | | |

Modal titles and actions (use the screen/modal notes as the source of truth; do not invent new flows):

| Modal | Title | Actions / labels | Source |
|---|---|---|---|
| M-F00-01 | Đăng nhập để tiếp tục? | Đăng nhập (Primary) · Để sau (Secondary) | MSG-01; [m-f00-01-notes.md](../screens/notes/m-f00-01-notes.md) |
| M-F02-01-01 | Xoá đánh giá? | Xoá đánh giá (Destructive) · Huỷ (Secondary) | [m-f02-01-01-notes.md](../screens/notes/m-f02-01-01-notes.md) |
| M-F02-01-02 | Báo cáo đánh giá? | Báo cáo đánh giá (Primary) · Huỷ (Secondary) | [m-f02-01-02-notes.md](../screens/notes/m-f02-01-02-notes.md) |
| M-F02-03-01 | Xem trước trang nhãn mã QR | In (Primary) · Đã in xong (Secondary) · Đóng (Secondary) | [m-f02-03-01-notes.md](../screens/notes/m-f02-03-01-notes.md) |
| M-F02-04-01 | Gỡ đánh giá? | Gỡ đánh giá (Destructive) · Huỷ (Secondary) | [m-f02-04-01-notes.md](../screens/notes/m-f02-04-01-notes.md) |

- Sentence case: only the first word and proper names are capitalised ("Sách đã lưu", not "Sách Đã Lưu").
  Codes keep their case (OPAC, QR, R-204). Book titles and author names keep the capitalisation of the catalogue.
- Accents follow the new placement everywhere: «Xoá», «Huỷ», «khoá», never «Xóa», «Hủy», «khóa».
- «Chọn tầng» (S-F01-02) and similar words above a Segmented control are control labels, not buttons, and are not in
  the table above.
- Every font must render "Ầ ẩ ẫ ậ ỗ ự ỹ Đđ" without broken marks (handbook section 3). Inter and Plus Jakarta Sans both do.

## 2. Formats

| Item | Format | Example | Source / note |
|---|---|---|---|
| Date | dd/MM/yyyy | 16/10/2026 | Teacher example (LabDesk) |
| Time | HH:mm, 24-hour | 09:00 | Teacher example |
| Library card number | exactly 7 digits, may start with 0 (keep leading zeros, store as text), no spaces; numeric keyboard on phones | 0012345 | AD-UC-11 section 3. Inline error if not 7 digits: "Số thẻ thư viện gồm 7 chữ số. Bạn kiểm tra lại nhé." (input check only; whether the card exists is FR-04-01) |
| OTP code | 6 digits | 482913 | FR-04-04 (6-digit code, updated in W1 14/11/2026); AD-UC-11 section 3 |
| OTP validity | "Mã có hiệu lực trong 5 phút." | | FR-04-04 |
| OTP attempts left | shown after each wrong code: "Mã chưa đúng. Bạn còn `<n>` lần thử." (n = 4…1); after the 5th: "Bạn đã nhập sai 5 lần. Mã này không còn dùng được, hãy bấm Gửi mã mới." | Mã chưa đúng. Bạn còn 3 lần thử. | FR-04-17, FR-04-19 |
| Shelf location | Tầng `<n>` · Phòng `<code>` · Kệ `<code>` | Tầng 2 · Phòng R-204 · Kệ S-12 | AD-UC-01 section 3; one line per physical copy, the primary shelf location returned by the sync first; that primary location is the one on the QR label and in the S-F02-03 order (FR-01-01) |
| Room on the map | `<room name>` (`<room code>`), Tầng `<n>` | Phòng đọc A (R-204), Tầng 2 | FR-01-11 |
| Access format label | Trực tuyến · Bản giấy | | FR-03-12; always icon + word (section 5). A book with both formats shows both labels, «Bản giấy» and «Trực tuyến» |
| Access format choice | Trực tuyến · Bản giấy · Cả hai | | FR-03-12 |
| Reading status | Đang đọc · Đã đọc xong | | FR-03-04 |
| Reading progress | whole number 0–100 followed by "%" | 45% | FR-03-04 |
| Review length counter | `<n>/2.000` with dot thousands separator (Vietnamese) | 128/2.000 | FR-02-01 |
| Review date | dd/MM/yyyy | 02/11/2026 | as Date |
| Book title / author | as in the catalogue; cut with "…" after 2 lines | Digital Marketing Basics | Book catalogue (W0 Table 4) |
| Staff account | internal account name | staff.lan | AD-UC-10 section 3 |
| Selected books count | Đã chọn `<n>` sách | Đã chọn 3 sách | S-F02-03, next to «In nhãn»; counts ticks on every page; shown with the Selection counter component (section 3) |
| QR label text | book title (max 2 lines, cut with "…"); Shelf location line (not on a reprinted label); small line "Quét để xem thông tin và đánh giá" | Tầng 2 · Phòng R-204 · Kệ S-12 | Label sheet (section 3) |
| Reviewer name | the reader chooses, per review: their full name exactly as registered on the library card account (from the Library Internal System, not editable here), or anonymous "Bạn đọc ẩn danh" | Nguyễn Văn An · Bạn đọc ẩn danh | Control: Checkbox "Đăng ẩn danh" under the review text area, unchecked by default. FR-02-22. |
| Numbers | dot thousands separator, comma decimal (Vietnamese) | 1.250 lượt quét | Vietnamese convention |
| Currency | not used | — | No screen shows money (no FR) |
| Phone | not used | — | No screen shows a phone number (no FR) |
| Names | reader: see Reviewer name; staff: account name | staff.lan | as above |
| Review ID (staff only) | «Đánh giá #`<n>`» | Đánh giá #91 | S-F02-04 only, so staff can tell reports apart; never on Reader screens |
| Reading dates | «Ngày mượn», «Ngày đọc», «Ngày trả» + Date | Ngày mượn 12/10/2026 | S-F03-02 |
| Cut text | ends with the single character "…", never three dots "..." | Kinh tế học vi mô… | every truncated text, also the one-line review snippet of a queue card on S-F02-04 |
| Report count | `<n>` báo cáo | 3 báo cáo | S-F02-04, Count text |
| Recently changed | «Vừa cập nhật» during the first minute after a save, then the Date | Vừa cập nhật | S-F03-02 |
| Review text in a list | cut after 4 lines with "…" and the Text button «Xem thêm», which shows the whole text in place; chat bubbles are never cut | | S-F02-01, S-F02-02. On S-F02-04 the queue card shows a one-line snippet and the detail panel the whole text |
| Chatbot question | at most 500 characters; the field stops accepting text at 500 | | S-F03-06 |

## 3. Components (use these names in every Screen Spec)

Names in the first column are the only names used in the "Component" column of wireframe notes and the "Type"
column of screen specs. CSS class = the name in kebab-case (`.primary-button`, `.book-row`, `.room-tile`).
The template's generic "List item" is split into the product's own list items: Book row, Review item, Book card.

| Component | When to use | Used on | Notes (limits · style · states) |
|---|---|---|---|
| Screen header | top of every screen: Back button + screen title | all screens | Back is a 44×44px icon button, chevron «‹» icon only (no arrow, no box), with "Quay lại" as its accessible name; height 64px (Reader) / 56px (Staff), i.e. the control height + 16px; title `font/heading` 20px (Reader) / 24px (Staff); title one line, cut with "…" (section 2, Cut text). States: default, focus. Exceptions: **S-F00-01** (opened from «Đăng nhập» in M-F00-01) has no Back — its Secondary button «Huỷ» returns to the starting screen and the pending action is kept; a modal, M-F00-01 included, has no Screen header. **S-F02-02** has no Back in any case: it opens only from the QR label scan (also after sign-in); the way out is the Text link «Xem sách trên OPAC». **Staff screens** (S-F04-01, S-F02-03, S-F02-04): Secondary button «Đăng xuất» on the right side of the header (FR-04-21). **S-F00-03** has no Screen header bar: its title sits at the top of the Sign-in card |
| Primary button | the one main action when a screen has one | at most one per screen; not required on S-F04-01 | One visible per screen at a time. Solid `colour/brand-red` fill, white text, weight 500, no icon; full width at 360px; in a state where the main action cannot work, the Primary moves to the action that can (S-F00-02 Error-4: «Gửi mã mới»); height 48px (Reader) / 40px (Staff). States: default, hover, focus, pressed, disabled |
| Secondary button | other actions, Cancel, Not now, «Đăng xuất» (staff header), «Sở thích» (S-F03-07 header), «Đã in xong» (M-F02-03-01) | many screens, every modal | Outline `colour/border`, text `colour/text`; same height as Primary (also in a header: 44px on Reader screens). Full width at 360px when it stands alone or with the Primary; auto width when it acts on one row (e.g. «Bỏ khỏi danh sách»), aligned right in the row. States: default, hover, focus, pressed, disabled |
| Destructive button | the confirm action of a delete or remove modal | M-F02-01-01, M-F02-04-01 | Outline 2px `colour/error-red`, text `colour/error-red`, trash icon before the label — so it never looks like the red Primary button. Only inside a modal. States: default, hover, focus, pressed |
| Text link | go to another page (e.g. "View this book on the OPAC", "use the format filter", "Set your reading preferences") or start sign-in («Đăng nhập để sửa hoặc xoá đánh giá của bạn») | S-F02-01, S-F02-02, S-F03-06, S-F03-07 | `colour/link` (OPAC blue), underlined. On Reader screens the link's hit area is at least 44px high (section 5). Inside an error Banner the link uses `colour/error-red`, underlined, because `colour/link` is only 4.26:1 there (4.92:1 for error red). Never used for an action that changes data |
| Text input | one-line entry | S-F00-01 (card number, 7 digits, numeric keyboard), S-F00-03 (staff account) | Label above the field; 16px text; height 48px (Reader) / 40px (Staff). States: default, focus, disabled, error (2px `colour/error-red` border + Inline error) |
| Code input | enter the email code | S-F00-02 | One field, 6 digits, numeric keyboard on phones; not split into boxes. States as Text input |
| Password input | staff password | S-F00-03 | Text input with a "Hiện" / "Ẩn" text button. The button's accessible name says what it will do, «Hiện mật khẩu» or «Ẩn mật khẩu», and it has no pressed state. States as Text input |
| Sign-in card | the staff sign-in form | S-F00-03 | One card (`colour/card`, 1px `colour/border-light`, `radius`, `shadow/modal`, 32px padding), max width `size/sign-in-card` 400px, **centred horizontally and vertically** in the frame — never aligned to the left edge. Inside, top to bottom: Brand header (the client's logo, centred), screen title (centred, `font/heading`), error Banner when needed, fields, Primary button at full card width. On the Reader sign-in screens (S-F00-01, S-F00-02) the form already fills the 360px frame, and from 640px it follows the centred one-column rule of section 6.1 |
| Text area with counter | write or edit a review | S-F02-01, S-F02-02 | Counter `<n>/2.000` under the right edge; counter turns `colour/error-red` with icon above 2.000 (FR-02-01). Hint line under the field (below the Inline error when shown): MSG-14, small `colour/text-muted` text, not a link. States as Text input |
| Segmented control | choose ONE of a few fixed options | S-F03-01 (Trực tuyến / Bản giấy / Cả hai), S-F01-02 (floor), S-F02-03 (Chưa in nhãn / Đã in nhãn) | Selected segment: `colour/brand-red` fill + white text + check icon. States: default, selected, focus, disabled |
| Select | choose reading status | S-F03-02 | Options "Đang đọc", "Đã đọc xong" (FR-03-04). States as Text input |
| Number input | reading progress | S-F03-02 | 0–100, "%" suffix outside the field (FR-03-04). States as Text input |
| Checkbox | select several books; tick the whole page («Chọn cả trang»); post a review anonymously | S-F02-03; S-F02-01, S-F02-02 ("Đăng ẩn danh") | 24×24px box, radius 4px, 44px row height for the hit area. A row checkbox in the Data list takes the book title as its accessible name instead of a visible label above it. States: unchecked, checked, focus, disabled |
| Book row | one book in a list: cover image, title, author, Format label | S-F03-01, S-F03-03, S-F03-07, S-F02-03; S-F02-01, S-F02-02 (book block at the top, no Format label) | Book cover image on the left (Book cover component). Whole row tappable when it opens a page; disabled state only if an unavailable action is explicitly required, otherwise N/A |
| Book card | compact book inside a chatbot reply | S-F03-06 | Title, author, Format label, Text link to the book; no cover, to keep the reply short |
| Format label | Trực tuyến / Bản giấy tag | S-F03-01, S-F03-03, S-F03-06, S-F03-07, S-F02-03 | Icon + word, outline style, never colour alone (section 5). A book with both formats shows both labels side by side, «Bản giấy» and «Trực tuyến» |
| Trend tag | marks a book added from trending titles (FR-03-20) | S-F03-07 | Text «Xu hướng», always shown (never colour or icon alone); pill (radius 999px), `colour/info-bg` fill, 1px `colour/info-border` border, `colour/info-text` small text; optional 20px icon before the text. Passive display: no focus, hover or disabled state. CSS `.trend-tag` (in [ui-tokens.css](ui-tokens.css)) |
| Shelf location line | one line "Floor · Room · Shelf" for one copy | S-F01-01, S-F01-02, S-F03-03, M-F02-03-01 | Format in section 2; map-pin icon before it |
| Floor plan | block plan of one floor, one tile per room | S-F01-02 | Neutral surface; no real library drawing |
| Room tile | one room on the Floor plan | S-F01-02 | States: default (white, `colour/border`), selected (`colour/brand-red` fill, white text), highlighted = book's room (`colour/highlight` fill + 3px `colour/highlight-border` + "Sách của bạn ở đây" label) |
| Review item | one review: reviewer name or "Bạn đọc ẩn danh", date, text, actions | S-F02-01, S-F02-02, S-F02-04 | Own review: Edit, Delete review. Others' review: Report review (S-F02-01 only). Text buttons |
| Load more button | next page of reviews; next rows of a reader list | S-F02-01, S-F02-02; S-F03-02, S-F03-03 | Secondary button style, full width. Reviews: "Xem thêm đánh giá" (FR-02-02), 10 per page, shown while more published reviews remain. Reading history and saved books: «Xem thêm», 20 rows at a time. The rows already shown stay in place. States: default, hover, focus, disabled while loading |
| Pagination | move between pages of a long list | S-F02-03, S-F03-01 | 20 rows per page. Two Secondary buttons under the list, «Trang trước» and «Trang sau»; «Trang trước» disabled on the first page, «Trang sau» disabled on the last page. On S-F02-03 ticks are kept across pages and «Đã chọn `<n>` sách» shows next to «In nhãn». Changing page scrolls to the top of the list. States: default, hover, focus, disabled. CSS `.pagination` (in [ui-tokens.css](ui-tokens.css)) |
| Selection counter | passive text next to a bulk action, counting the items ticked on all pages | S-F02-03 («Đã chọn `<n>` sách» next to «In nhãn») | Format in section 2 (Selected books count). Counts ticks on every page of the list, not only the page shown. Passive display: not a button, no focus, hover or disabled state; button-size text, weight 500, `colour/text-muted`. CSS `.selection-counter` (in [ui-tokens.css](ui-tokens.css)) |
| Chat bubble | reader message / chatbot reply | S-F03-06 | Reader: right, `colour/info-bg`; chatbot: left, `colour/surface`. Text always `colour/text` |
| Message composer | type and send a chatbot message | S-F03-06 | Text input + Primary button "Gửi" (auto width here, the one exception to a full-width Primary at 360px), fixed at the bottom; the only fixed area of any screen; a Toast floats above it. «Gửi» is never disabled because the field is empty |
| Menu tile | big task choice on the staff page | S-F04-01 | Icon + title + one-line description; whole tile clickable; 2 tiles |
| Banner | non-blocking message that stays on the screen | many screens | 4 kinds: info, success, warning, error. Each = its own icon (info, check, warning triangle, alert «!») + text + 5px left border in the kind's colour (section 6). The kind of every shared message is fixed in section 4. Top of the content. Text in normal weight; no separate bold title line. Never used to show content that is not a message (e.g. room details) |
| Inline error | validation error of one field | forms | Directly under the field in error: light `colour/error-red-bg` background, 1px `colour/error-red` border, `colour/error-red` text, always a "!" icon. The field itself gets a 2px `colour/error-red` border; the message text is required, never the border colour alone |
| Modal | confirm or cancel ONE action | the 5 modals in [screen-list.md](../screen-list.md) | Always centred vertically and horizontally; a modal taller than the frame (the label preview M-F02-03-01) is placed 32px below the top edge of the viewport on Reader and Staff widths and scrolls inside; width 328px (Reader) / 540px (Staff), except the label preview M-F02-03-01; title `font/heading` 18px (section title size); Esc closes it like «Huỷ» / «Đóng»; focus moves into the modal and stays there until it closes. Never for navigation, except «Đăng nhập» in M-F00-01, which opens S-F00-01 (rules below); no new modals. Parent screen dimmed by `colour/overlay`. Buttons: Primary/Destructive right, Secondary left (Staff); stacked, primary on top (Reader) |
| Toast | short confirmation after success; "already done" | e.g. "Đã đăng đánh giá.", "Đã gửi báo cáo.", "Sách này đã có trong danh sách của bạn." | Floating, bottom centre, 24px above the frame edge, never inside the page flow; check icon (success) or info icon (informational, also for "already done") before the text; max width = frame width minus the screen padding on both sides, at most 2 lines; `colour/text` background, white text, disappears after 4 seconds; states: success and informational (not two identical default examples); never the only place an error is shown |
| Empty state | why the list is empty + next step | many screens | Icon + one sentence + optional Text link or Secondary button; centred in the list area, no grey box around it. The icon fits the cause: book (no books), speech bubble (no reviews), clock (no history), flag (no reports), lock (sign-in required) |
| Skeleton | grey blocks while loading | Loading state of every screen | `colour/skeleton`, radius 4px; same shape as the content it replaces (rooms as tiles on S-F01-02, Book rows as a cover block plus two lines). Listed as an element row in the spec and numbered on the loading image. Only while a page or list loads; while a form is being sent, the Primary button shows «Đang gửi…» and is disabled instead (busy button), with no skeleton |
| Label sheet | printable sheet of QR labels | M-F02-03-01 | A4 portrait decal sheet, 3 columns × 8 rows = 24 labels of 70×37 mm. Each label: QR code on the left; on the right the book title (max 2 lines, cut with "…"), the Shelf location line «Tầng `<n>` · Phòng `<code>` · Kệ `<code>`» and a small line «Quét để xem thông tin và đánh giá». **One label per book title**, not per copy, on the first print; all copies share the title's QR code, and a label for another copy is reprinted from the filter «Đã in nhãn» with **no Shelf location line**. More than 24 books continue on further A4 pages. The Shelf location line is the book's **primary shelf location returned by the sync** — the same location shown on S-F01-01 — and the S-F02-03 list is sorted by it. The books on the sheet are recorded as label-printed **only when staff choose «Đã in xong»** (Secondary button next to the Primary button «In» and the Secondary button «Đóng»); «Đóng» or a failed print records nothing: the books stay in the S-F02-03 list with their ticks kept, so staff can print again straight away (FR-02-08); sheet and label content follow BR-10 |
| Multi-select chips | choose multiple reading interests (FR-03-05) | S-F03-02 | Each chip toggles independently; states: unselected, selected (fill + check icon), focus, disabled; do not use Segmented control for multi-select |
| Section title | heading for a group of content, including book sections | S-F01-01, S-F03-02, S-F03-06, S-F03-07, as needed | Heading text follows section 1; uses `font/size` section title; no action or focus state. Use this name instead of Section header |
| Text button | in-place text action (e.g. review Edit/Delete) | S-F02-01, S-F02-02, S-F02-04, S-F00-03 | Does not navigate; states: default, hover, focus, disabled; `.danger` variant uses `colour/error-red` only for an action that deletes or removes (Xoá đánh giá). «Báo cáo đánh giá» is not destructive and uses the default style |
| Status badge | displays a status, not an action | S-F03-02 (reading), S-F02-04 (report), S-F02-01 / S-F02-02 (own review) | Fixed set, always icon + text, pill, small text, passive (no focus/disabled state): «Đang đọc» info colours, clock icon · «Đã đọc xong» success colours, check icon · «Đang chờ» warning colours, clock icon (report) · «Đánh giá của bạn» info colours, person icon. The icon is 20px or 24px (`size/control`), never smaller; «Đang đọc» always uses the clock icon, never the book icon. No other badge text without a row here |
| Progress bar & label | display reading progress | S-F03-02 | 0–100% with a visible numeric percentage; track and fill must be distinguishable without colour alone; passive display, not an editable slider |
| Brand header | the client's logo at the top of the screens a reader or staff member can land on first | S-F00-01, S-F00-03, S-F02-02, S-F04-01 | National Library of Vietnam wordmark from `ui/assets/`, never redrawn or recoloured. Reader: above the Screen header, 32px high, centred, 16px clear space. Staff: left of the header title, 32px high; on **S-F00-03**, which has no header bar, the logo sits at the top of the Sign-in card, centred above the title, 32px high. Alt text «Thư viện Quốc gia Việt Nam». No logo on the other screens: they open from the OPAC, which already shows it |
| Book cover | the cover image of a book | Book row (also the book block of S-F02-01, S-F02-02) | Real cover image, ratio 2:3, `radius` 4px, 1px `colour/border-light`, 48×72px; files in [ui/assets/covers/](assets/covers/). No cover in the catalogue: `colour/surface` block of the same size with the book icon only; its accessible name is «Chưa có ảnh bìa» (the block is too small for readable text). A cover next to its book title (Book row, book block) has empty alt text, so the title is not read twice; a cover shown without its title has the book title as alt text |
| Sign-in required state | what a screen that shows only the reader's own data shows after «Để sau» in M-F00-01 | S-F03-02, S-F03-03, S-F03-07 | Screen header as usual; body = Empty state with a lock icon, the body sentence of the M-F00-01 variant of that screen (MSG-01 or MSG-03) and the Primary button «Đăng nhập», which opens M-F00-01 again |
| Data list (staff) | a long list of records on a staff screen | S-F02-03 | One card holding Book rows with a Checkbox on the left and the book's Shelf location line, 20 per page, sorted by the primary shelf location; the Checkbox «Chọn cả trang» above the rows ticks or unticks the page shown; Pagination, Page status and Selection counter under the card |
| Count text | number of items next to a section title | S-F03-02 («3 cuốn»), S-F02-04 («3 báo cáo»), S-F02-03 (number of labels in the label preview M-F02-03-01, «3 nhãn») | Small `colour/text-muted` text after the title, passive |
| Page status | where the reader is in a paged list | S-F02-03, S-F03-01 | «Trang `<n>` / `<m>`» between the Pagination buttons, small `colour/text-muted` text, passive |
| Row notice | a message about ONE row of a list, not the whole screen | S-F03-03 (MSG-06, MSG-18 on one saved book), S-F02-03 ("no QR code" on one book) | One line inside the row, **in place of the Shelf location line**: 20px icon + small text, no box, no background. Warning icon + `colour/warning-text` for MSG-06 and "no QR code"; info icon + `colour/info-text` for MSG-18. Passive display. Never used for a whole-screen message (that is a Banner) |
| Hint text | one short helping sentence under a title or a field | S-F03-03 subtitle, S-F03-06 welcome, MSG-14 | Small `colour/text-muted` text, not a link, never the only place of an instruction that is required |

Rules:

- **One Primary button** visible on a screen at a time, with no exception. In M-F02-03-01 «In» is the Primary button;
  «Đã in xong» and «Đóng» are Secondary buttons. The rule counts only buttons the user can press: a Primary
  button of the screen behind an open modal, under the overlay, does not count and is not hidden.
- **A modal never navigates.** It only confirms or cancels one action. The 5 modals of [screen-list.md](../screen-list.md) are the only modals.
  One exception: «Đăng nhập» in M-F00-01 opens S-F00-01 ([screen-list.md](../screen-list.md)). After the code is accepted the reader
  returns to the starting screen and the pending action continues by itself; «Huỷ» on S-F00-01 / S-F00-02 returns to the
  starting screen with the pending action still waiting, and nothing on that screen is lost.
- **Staff sign-out.** Every staff screen (S-F04-01, S-F02-03, S-F02-04) has «Đăng xuất» in the header; it ends the staff
  session and opens S-F00-03. The staff session does not end by time: staff stay signed in until they choose «Đăng xuất»
  (FR-04-21).
- Every screen describes its states: default, loading, empty (if it has a list), error, success (handbook section 6).
- **Disabled or check on press.** A Primary button is never disabled only because input is missing: on press the
  input is checked and the error shows where section 4 puts it (Inline error for one field, Banner for a list, e.g.
  «Hãy chọn ít nhất 1 sách bản giấy.»). A button is disabled only while it sends (busy button «Đang gửi…») or when its
  action can no longer work (S-F00-02 after the 5th wrong code, where the Primary moves to «Gửi mã mới»).
- **Confirm or act at once.** Ask in a modal only for an action that removes content for good or removes another
  person's content («Xoá đánh giá», «Gỡ đánh giá»). An action that can simply be done again acts at once and shows a
  Toast («Bỏ khỏi danh sách», «Bỏ qua báo cáo»). There is no undo button.
- **Sort orders.** Reviews: newest first. Reading history: most recent date first. Saved books: most recently
  saved first. Reported-reviews queue: oldest report first. Format filter results: catalogue order. Recommendations: best
  match first. QR label list: primary shelf location.
- **Scrolling.** Only the Message composer is fixed. Changing page (Pagination) scrolls to the top of the list;
  «Xem thêm» keeps the scroll position.
- **Reader session.** If the server no longer accepts the reader session while a page is open, the action
  opens M-F00-01 and what the reader typed is kept. On S-F03-06, after «Để sau» the screen stays as it was and the next
  «Gửi» asks again; S-F03-06 has no Sign-in required state.
- **Icons.** One named set, used with the same meaning everywhere: info, check (success, selected), warning
  triangle, alert «!» (error), map-pin (shelf location), book (book, no books), globe (online), clock (reading, no history,
  waiting), flag (report, no reports), lock (sign-in required), trash (delete or remove), person (own review), trend
  (Trend tag), chat (chatbot), chevron «‹» (Back). Size 20px or 24px (`size/control`), also inside a Status badge, a Format label, a Trend tag,
  a Row notice and a Banner. «Đang đọc» uses the clock icon.

## 4. Messages

Patterns. The screen owner writes each screen's own wording in the wireframe notes, following these patterns;
the reviewer (Chi) checks it in the consistency review.

| Situation | Pattern | Example (from our product) |
|---|---|---|
| Validation error | what is wrong + how to fix it | "Bạn chưa viết nội dung đánh giá. Hãy nhập ít nhất 1 ký tự." (FR-02-01, FR-02-11) |
| Validation error | what is wrong + how to fix it | "Hãy chọn ít nhất 1 sách bản giấy." (FR-02-17) |
| System error | what happened + what to do now | "Tìm kiếm bằng AI đang tạm ngưng. Bạn hãy dùng bộ lọc hình thức." (FR-03-17) |
| Empty state | why it is empty + next step | "Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách." (FR-03-25) |
| No results | what was not found + what to try | "Không tìm thấy sách. Hãy chọn hình thức khác." (FR-03-23) |
| Success | what is done | "Đã đăng đánh giá." (FR-02-12) |
| Already done | what already exists; informational Toast, never an error | "Sách này đã có trong danh sách của bạn." (FR-03-24) |
| Information | fact + what it means | "Sách này chỉ có bản trực tuyến, không có vị trí trên kệ." (FR-01-06) |

Shared wording — use exactly as written:

| ID | Where | Kind | Text | Source |
|---|---|---|---|---|
| MSG-01 | M-F00-01, general | Modal | Title "Đăng nhập để tiếp tục?" · Body "Bạn cần đăng nhập bằng thẻ thư viện để làm việc này." · Buttons "Đăng nhập" (Primary), "Để sau" (Secondary) | FR-04-08 |
| MSG-02 | M-F00-01, chatbot | Modal | Body "Bạn cần đăng nhập bằng thẻ thư viện để trò chuyện với trợ lý tìm sách." | FR-03-18 |
| MSG-03 | M-F00-01, recommendations | Modal | Body "Gợi ý riêng cho bạn cần tài khoản thẻ thư viện. Hãy đăng nhập để xem." | FR-03-21 |
| MSG-04 | any screen, load failed; staff screens, no answer to a staff-role check | Banner error | "Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại." + Secondary button "Thử lại" | FR-04-20 (new), FR-04-23 |
| MSG-05 | Loading | Skeleton | No text; Skeleton only. If a wait has text: "Đang tải…" | handbook (Doherty) |
| MSG-06 | S-F01-01 (Banner), S-F03-03 (Row notice) | warning | "Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé." | FR-01-07 |
| MSG-07 | S-F01-02, opened from a book | Banner warning | "Bản đồ tạm thời không hiển thị được. Thông tin vị trí kệ vẫn ở phía trên." | FR-01-10 |
| MSG-08 | S-F01-02 | Banner warning | "Không tìm thấy phòng này trên bản đồ. Thông tin vị trí kệ vẫn ở phía trên." | FR-01-09 |
| MSG-09 | S-F00-02 | Hint text | "Mã có hiệu lực trong 5 phút." | FR-04-04 |
| MSG-10 | S-F00-02, line above the code field | Hint text | "Mã đã được gửi tới `<email>`." — the registered email masked: the first and the last character before «@», «•••» between them, the domain in full (bandoc@example.com → «b•••c@example.com»; a part of one or two characters before «@» shows its first character, then «•••»); not shown when the code could not be sent (S-F00-02 Error-4) | FR-04-04 |
| MSG-11 | S-F02-03, Empty state | Empty state | "Tất cả sách bản giấy đã được in nhãn. Sách mới sẽ hiện ở đây sau lần đồng bộ danh mục tiếp theo." | FR-02-23 |
| MSG-12 | S-F01-02, opened from the OPAC menu | Banner error | "Bản đồ tạm thời không hiển thị được. Bạn thử lại sau nhé." | FR-01-10 |
| MSG-13 | S-F03-02, Empty state (reading history) | Empty state | "Chưa có lịch sử đọc nào. Sách bạn mượn hoặc đọc trực tuyến sẽ tự động xuất hiện tại đây." | FR-03-01 |
| MSG-14 | S-F02-01, S-F02-02, hint line under the review field | Hint text | "Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân." — the three criteria staff apply when they remove a reported review (UC-13) | FR-02-01, FR-02-10 |
| MSG-15 | S-F02-01, S-F02-02, Empty state (book without reviews) | Empty state | "Chưa có đánh giá nào. Hãy là người đầu tiên viết đánh giá cho cuốn sách này." | FR-02-15 |
| MSG-16 | S-F02-01, Empty state (book not found; no review editor) | Empty state | "Không có đánh giá nào để hiển thị." | FR-02-15 |
| MSG-17 | S-F00-01, every card rejection (card not found, expired, locked or without an email; one message, never says whether the card exists) | Banner error | "Không thể đăng nhập bằng số thẻ này. Bạn kiểm tra lại số thẻ hoặc hỏi quầy thông tin ở tầng trệt nhé." | FR-04-01, FR-04-22 |
| MSG-18 | S-F03-03, saved book no longer in the catalogue (in place of the shelf location) | Row notice, info | "Sách này không còn trong danh mục của thư viện." | FR-03-26 |
| MSG-19 | S-F02-01, S-F02-02, the author edits or deletes an own review that staff removed | Banner error | "Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa." | FR-02-11 |
| MSG-20 | any screen, sending a form or an action failed | Banner error | "Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ." + Secondary button "Thử lại", which repeats the same send | FR-04-20 |
| MSG-21 | S-F00-02, a sixth OTP requested for the same card within 60 minutes | Banner error | "Bạn đã yêu cầu quá nhiều mã. Nếu mã gần nhất còn hạn, bạn vẫn dùng được mã đó; mã mới yêu cầu được từ `<giờ:phút>`." `<giờ:phút>` is the time the oldest of the 5 OTPs leaves the 60-minute window, for example 10:00 when the first of them was sent at 09:00. | FR-04-25 |

Where messages go:

| Message | Component |
|---|---|
| Error in one field | Inline error under the field |
| Error, warning or information about the whole screen | Banner at the top of the content |
| Warning or information about one row of a list | Row notice inside that row |
| Short success after an action | Toast (and the refreshed list, FR-02-12) |
| Already done (already saved, already reported) | Informational Toast |
| Sending failed | Banner error MSG-20 at the top of the content; the typed data stays |
| Question before an action | Modal (only the 5 listed) |
| Empty list | Empty state in place of the list |

## 5. Accessibility minimums

- Text contrast at least 4.5:1; large text (24px, or 19px bold) at least 3:1 (WCAG 2.2, 1.4.3). All pairs in section 6 pass.
- Borders of inputs, room tiles and other controls at least 3:1 against their background (WCAG 2.2, 1.4.11).
- Never colour alone (WCAG 2.2, 1.4.1):
  - Format label: icon + word "Trực tuyến" / "Bản giấy".
  - Highlighted room on the map: fill + thick border + text label "Sách của bạn ở đây".
  - Errors: colour + error icon + text, never only a red border.
  - Selected segment: fill + check icon.
- Target size: at least 24×24 CSS px everywhere (WCAG 2.2, 2.5.8); on Reader screens at least 44×44 px (handbook section 5).
- Every input has a visible label above it; placeholder text never replaces a label.
- Visible focus ring (`colour/focus`, 2px, 2px offset) on every interactive element — staff use the keyboard.
- Text inputs on phones use 16px text so iPhone does not zoom.
- Target size applies to header buttons too («Sở thích» on S-F03-07 is 44px high).
- A selected item never relies on colour alone: selected Room tile = fill + check icon + text "Đã chọn"; selected
  queue card on S-F02-04 = 2px `colour/brand-red` border + check icon.
- The chat field on S-F03-06 has the visible label «Câu hỏi của bạn»; a placeholder never carries a status message.
- Placeholder text: `colour/text-muted`, ends with "…".
- In a modal, focus moves to the first button and stays inside the modal until it closes. **Exception: in a delete or
  remove modal (M-F02-01-01, M-F02-04-01) focus starts on «Huỷ»**, so Enter never deletes by accident. Esc closes
  every modal. Enter in a form field sends the form (same as its Primary button).
- Every element a user can click or tap is a real button, link or input that the keyboard reaches: room tiles
  (S-F01-02) and reported-review cards (S-F02-04) included. A Text link on a Reader screen has a hit area at least 44px high.
- The Toast does not move when the reader asks for reduced motion.
- Smallest supported width: 360px for Reader screens (the design frame), 1280px for staff screens (the design frame) (section 6.1).

## 6. Design tokens

Every mockup uses only these values. Reader screens are drawn at 360px and exported at 3x (images 1080px wide);
staff screens (S-F00-03, S-F04-01, S-F02-03, S-F02-04, M-F02-03-01, M-F02-04-01) are drawn at 1280px and exported
at 1x. Mockups are full fidelity: token colours, real Vietnamese text, the client's logo and real
book covers. Sizes of the exported images: section 8.

Colours follow the palette of the current OPAC, read from its stylesheet `nlv.css` on 13/11/2026:
`--primary-color #8b0000`, `--background-color #fafafa`, `--secondary-color #edf0f2`, `--gray-color #4b5563`,
`--secondary-blue-color #1074c3`, `--bib-type-background #ffebee`, `--border-color #d9d9d9`. Only colour values are
reused; the logo is the client's own wordmark file, placed as section 3 Brand header says. Where an OPAC value fails WCAG for our use, a darker value is used and the
reason is written in the "From OPAC" column.

| Token | Value | From OPAC | Used for |
|---|---|---|---|
| colour/brand-red | #8B0000 | `--primary-color` | brand colour: Primary button fill, selected segment, selected room tile. Never used for errors |
| colour/on-primary | #FFFFFF | `--white-color` | text and icons on primary |
| colour/brand-red-soft | #FFEBEE | `--bib-type-background` | Format label background, hover of Secondary button |
| colour/link | #1074C3 | `--secondary-blue-color` | Text link on white or background only |
| colour/text | #1F2937 | — (OPAC uses #000; handbook asks for very dark grey) | titles, body text in bubbles, Toast background |
| colour/text-body | #374151 | — | body text, review text |
| colour/text-muted | #4B5563 | `--gray-color` | hints, dates, author, counter |
| colour/border | #7A8492 | — (OPAC #D9D9D9 is 1.4:1, fails 1.4.11) | input, Secondary button, room tile, checkbox edges |
| colour/border-light | #D9D9D9 | `--border-color` | card and divider lines (decoration only) |
| colour/background | #FAFAFA | `--background-color` | page background |
| colour/surface | #EDF0F2 | `--secondary-color` | Floor plan, chatbot Chat bubble, Skeleton |
| colour/card | #FFFFFF | `--white-color` | cards, inputs, modal panel |
| colour/skeleton | #EDF0F2 | `--secondary-color` | loading placeholders |
| colour/disabled | #C5CBD3 | — | disabled button fill |
| colour/error-red | #C62828 | — | errors and destructive actions: Inline error text, border and "!" icon, 2px border of a field in error, error Banner border, Destructive button and `.text-button.danger` (e.g. "Xoá đánh giá"). Never used as a solid fill |
| colour/error-red-bg | #FDECEA | — | background of Inline error and error Banner |
| colour/success-border | #2F7D46 | — | success Banner border and icon |
| colour/success-text | #14532D | — | success text |
| colour/success-bg | #E8F5EC | — | success Banner background |
| colour/warning-border | #B45309 | — | warning Banner border and icon |
| colour/warning-text | #7A3E06 | — | warning text |
| colour/warning-bg | #FDF3E3 | — | warning Banner background |
| colour/info-border | #1074C3 | `--secondary-blue-color` | info Banner border and icon |
| colour/info-text | #0B4F86 | — (#1074C3 on info-bg is 4.3:1, fails 1.4.3) | info text, links inside an info Banner |
| colour/info-bg | #E8F2FB | — | info Banner background, reader Chat bubble |
| colour/highlight | #FDE9A8 | — | fill of the room that holds the book |
| colour/highlight-border | #8A5A00 | — | 3px border of that room |
| colour/focus | #1074C3 | `--secondary-blue-color` | 2px focus ring (blue, so it shows on red buttons too) |
| colour/overlay | rgba(0, 0, 0, 0.5) | — | dimmed screen behind a modal; translucent hover treatment on Primary button when specified by [ui-tokens.css](ui-tokens.css) |
| font/heading | Plus Jakarta Sans, fallback Inter, Arial, sans-serif | Google Fonts | screen titles, modal titles, section titles, Menu tile title |
| font/body | Inter, fallback Arial, sans-serif | — | all other text: body, labels, buttons, inputs, messages |
| font/size | title 20px (Reader) / 24px (Staff), section title and modal title 18px, body 16px, label and button 16px (Reader) / 14px (Staff), small 12px; book author 16px (Reader) / 14px (Staff) | — | |
| font/weight | heading 700; body regular 400, medium 500 (labels, buttons), semibold 600 | — | |
| font/line-height | body 1.5, titles 1.3 | — | |
| space/unit | 4px; all spacing is a multiple of 4. Screen padding 16px (Reader) / 32px (Staff); gap inside a group 8–16px; between groups 24px | — | |
| size/control | height 48px (Reader), 40px (Staff); icon 20px / 24px; Reader minimum target 44×44px | — | buttons, inputs, interactive targets |
| size/border | 1px default hairline, 2px focus and error, 3px highlighted room, 5px Banner left edge | — | strokes in components |
| space/scale | 4px unit; scale `space-1` through `space-12` means 4px through 48px in increments of 4px | — | CSS spacing variables; check against [ui-tokens.css](ui-tokens.css) |
| radius | 8px for buttons, inputs, cards, banners, room tiles, modals; 4px for small parts (Book cover, Checkbox, Skeleton); 999px for Format label, Trend tag, Status badge | — | two levels plus the pill |
| frame/width | 360px (Reader, export 3x = 1080px); 1280px (Staff, export 1x); other widths: section 6.1 | — | every mockup |
| shadow/modal | 0 16px 24px -3px rgba(0, 0, 0, 0.1) | OPAC `--shadow-lg` | modal panel, Sign-in card |
| size/sign-in-card | max width 400px | — | Sign-in card (S-F00-03) |

Font notes: Plus Jakarta Sans for titles, Inter for all other text. Both are free on Google
Fonts and include the Vietnamese subset. Plus Jakarta Sans replaces SVN-Gilroy, the font of the current OPAC, because
SVN-Gilroy is not on Google Fonts and its licence is not free; Plus Jakarta Sans has a very similar geometric shape.
PNGs exported before 22/11/2026 still show Inter in the titles (SVN-Gilroy was never loaded); they are not re-exported
for the font only.

Colour notes: the brand colour is red, and red also means error. They are two separate
tokens, `colour/brand-red` (#8B0000, the current OPAC colour) and `colour/error-red` (#C62828), so changing one never
changes the other. They never look alike: the Primary button is always a SOLID brand-red fill with white text and no
icon; an error is never a solid fill — it is a light #FDECEA background with red border and text, always a "!" icon,
directly under the field, and the field gets a 2px red border.

Every mockup uses only these values.

Contrast, calculated with the WCAG 2.2 relative-luminance formula:

| Pair | Ratio | Needed |
|---|---|---|
| on-primary white on primary #8B0000 | 10.0:1 | 4.5:1 (1.4.3) |
| primary #8B0000 on background #FAFAFA | 9.6:1 | 4.5:1 (1.4.3) |
| primary #8B0000 on primary-soft #FFEBEE (Format label) | 8.8:1 | 4.5:1 (1.4.3) |
| text #1F2937 on background #FAFAFA | 14.1:1 | 4.5:1 (1.4.3) |
| text #1F2937 on surface #EDF0F2 | 12.8:1 | 4.5:1 (1.4.3) |
| text-body #374151 on white | 10.3:1 | 4.5:1 (1.4.3) |
| text-muted #4B5563 on white | 7.6:1 | 4.5:1 (1.4.3) |
| text-muted #4B5563 on background #FAFAFA | 7.2:1 | 4.5:1 (1.4.3) |
| text-muted #4B5563 on surface #EDF0F2 | 6.6:1 | 4.5:1 (1.4.3) |
| link #1074C3 on white | 4.9:1 | 4.5:1 (1.4.3) |
| link #1074C3 on background #FAFAFA | 4.7:1 | 4.5:1 (1.4.3) |
| ~~link #1074C3 on info-bg #E8F2FB~~ | 4.3:1 — **fails**, replaced by info-text | 4.5:1 (1.4.3) |
| info-text #0B4F86 on info-bg #E8F2FB | 7.5:1 | 4.5:1 (1.4.3) |
| error-red #C62828 on white | 5.6:1 | 4.5:1 (1.4.3) |
| error-red #C62828 on error-red-bg #FDECEA (Inline error) | 4.9:1 | 4.5:1 (1.4.3) |
| text #1F2937 on error-red-bg #FDECEA | 12.8:1 | 4.5:1 (1.4.3) |
| success-text #14532D on success-bg #E8F5EC | 8.1:1 | 4.5:1 (1.4.3) |
| warning-text #7A3E06 on warning-bg #FDF3E3 | 7.6:1 | 4.5:1 (1.4.3) |
| text #1F2937 on highlight #FDE9A8 | 12.2:1 | 4.5:1 (1.4.3) |
| white on text #1F2937 (Toast) | 14.7:1 | 4.5:1 (1.4.3) |
| ~~OPAC border #D9D9D9 on white~~ | 1.4:1 — **fails**, replaced by border | 3:1 (1.4.11) |
| border #7A8492 on white (input, room tile edge) | 3.8:1 | 3:1 (1.4.11) |
| border #7A8492 on background #FAFAFA | 3.6:1 | 3:1 (1.4.11) |
| error-red #C62828 on white (2px field border) | 5.6:1 | 3:1 (1.4.11) |
| error-red #C62828 on background #FAFAFA | 5.4:1 | 3:1 (1.4.11) |
| success-border #2F7D46 on white | 5.1:1 | 3:1 (1.4.11) |
| warning-border #B45309 on white | 5.0:1 | 3:1 (1.4.11) |
| info-border #1074C3 on white | 4.9:1 | 3:1 (1.4.11) |
| highlight-border #8A5A00 on white | 5.9:1 | 3:1 (1.4.11) |
| focus #1074C3 on white | 4.9:1 | 3:1 (1.4.11) |

Two OPAC values failed and were replaced (struck through above). `colour/border-light` #D9D9D9 is kept only for
dividers, which are decoration, so 1.4.11 does not apply. The disabled button (white on #C5CBD3) is exempt: WCAG
1.4.3 does not apply to inactive components. The blue numbered circles on `*-numbered.png` images are notes for
readers, not part of the product, so they are not a token.

### 6.1 Responsive layout

Rules from [ADR-005](../../architecture/adr/adr-005-reader-and-staff-screen-widths.md). Mockups stay at the frame widths above; each screen spec §8 says what collapses or
stacks under these rules.

| Actor | Designed at | Supported range | Rule |
|---|---|---|---|
| Reader | 360px | from 360px | No horizontal scroll at 360px; narrower widths are not supported. On wider screens the content stays **one column, max width 640px, centred** |
| Staff | 1280px | from 1280px | Narrower widths are not supported, so layouts never shrink or stack. Staff screens are **not supported on tablets or phones** |

## 7. Change log

| Version | Date | Change |
|---|---|---|
| v0.1 | 13/11/2026 | First release: sections 1–6 |
| v0.2 | 13/11/2026 | Colours from the current OPAC palette; SVN-Gilroy for titles, Inter for text; Destructive button made outline; sections 1–5 aligned to the template |
| v0.3 | 13/11/2026 | Vietnamese interface: standard labels and screen titles, MSG-01–09, Vietnamese number format; library card number of 7 digits |
| v0.4 | 13/11/2026 | Card number may start with 0; reviewer chooses name or anonymous («Đăng ẩn danh») |
| v0.5 | 13/11/2026 | Reviewer name = full name as registered on the library card |
| v0.6 | 14/11/2026 | OTP attempts left; FR-02-22, FR-04-19, FR-04-20 added (MSG-04) |
| v0.7 | 14/11/2026 | Tokens `colour/brand-red` and `colour/error-red` split; Inline error style; Primary button without icon; OTP of 6 digits; MSG-06 wording |
| v0.8 | 21/11/2026 | 19/11/2026 review applied: missing components and Vietnamese labels, modal naming, token and size notes |
| v0.9 | 22/11/2026 | Group decisions of 22/11/2026 applied: section 6.1 Responsive layout; Screen header exceptions and staff «Đăng xuất»; Pagination, Trend tag, Selection counter; Label sheet and «Đã in xong»; MSG-10, MSG-11 |
| v0.9 | 22/11/2026 | «Đã in xong» is a Secondary button and the one-Primary rule has no exception; ticks kept after «Đóng». Modal titles filled from the modal notes. Decisions, consistency review and new-FR notes moved out of this file |
| v0.9 | 22/11/2026 | Book row also on S-F02-01, S-F02-02 (no Format label); MSG-07 limited to the map opened from a book; MSG-12 (map unavailable, opened from the OPAC menu); MSG-13 (empty reading history); Shelf location lists the primary location first |
| v0.9 | 22/11/2026 | Title font Plus Jakarta Sans (Google Fonts) replaces SVN-Gilroy. New component Sign-in card — the staff sign-in form is centred in the frame; S-F00-03 redrawn in HTML ([s-f00-03.html](../screens/src/s-f00-03.html)) and re-exported; token `size/sign-in-card` |
| v0.9 | 22/11/2026 | No review-guideline link; MSG-14 hint line under the review field (Text area with counter) on S-F02-01, S-F02-02 |
| v0.9 | 23/11/2026 | MSG-10 is not shown in the send-failure state of S-F00-02 (Error-4) |
| v0.10 | 23/11/2026 | Segmented control on S-F02-03, «In lại nhãn», reprinted label without Shelf location line, label sheet of several A4 pages |
| v0.11 | 23/11/2026 | Reader screens supported from 360px (was 320px) |
| v0.12 | 23/11/2026 | Staff screens supported from 1280px (was 1024px) |
| v0.13 | 23/11/2026 | Links inside an error Banner use `colour/error-red`; the S-F02-02 link is «Xem sách trên OPAC» everywhere |
| v0.14 | 03/12/2026 | Group decisions of 03/12/2026 applied: Brand header (client logo), Book cover with real images (replaces the grey "Cover" block), Sign-in required state, Data list, Count text, Page status, Hint text; Status badge extended to report and own-review status; one back icon; Toast, Modal, Empty state, Skeleton / busy button and Banner rules tightened; MSG-15, MSG-16 (two empty review messages); formats for review ID, reading dates, cut text, report count; accessibility additions; section 8 Images (names, sizes, numbered images, markers, sample data); change log sorted by version |
| v0.15 | 03/12/2026 | MSG-17 (every card rejection on S-F00-01), MSG-18 (saved book no longer in the catalogue, S-F03-03) |
| v0.16 | 03/12/2026 | Screen review. Sign-in link for own review. MSG-19, MSG-20. Toast texts share one image. Check on press, not disabled. Confirm or act at once. "Already done" Toast, column "Kind" in the shared-wording table. Focus «Huỷ» in delete modals, Esc, Enter. Values aligned with ui-tokens.css (header 64/56px, staff modal 540px, modal title 18px, Toast 24px, marker −14px, Banner 5px edge, radius 8/4px, Selection counter muted). Labels «Lưu thay đổi», «Cập nhật tiến độ», «Huỷ» in place. Sort orders, «Xem thêm» for reader lists. Icon set, cut review text, chatbot 500 characters, «Vừa cập nhật», scrolling, reader session, catalogue capitalisation, accents. «Chọn cả trang» and shelf location on S-F02-03. Component Row notice. A Primary under a modal overlay does not count |
| v0.17 | 06/12/2026 | A modal taller than the viewport sits 32px below the top edge on Reader and Staff widths (was "16px / 32px"). Count text also on S-F02-03 (label preview M-F02-03-01). «Thử lại» belongs to MSG-04 and MSG-20. Brand header on S-F00-03 sits at the top of the Sign-in card. Icons: Status badge, Format label and Trend tag icons 20px (was 16px for the last two), never smaller; «Đang đọc» with the clock icon. Staff modal width stays 540px. Version rule stated under the version line; no workbook check is pending. The 4-line cut applies to S-F02-01 and S-F02-02; S-F02-04 queue cards show a one-line snippet |
| v1.0 | 07/12/2026 | Every PNG checked against its HTML: every state of every screen and modal, plain and numbered, and ui-components.html rendered with `?mockup=1` and compared pixel by pixel with the committed PNG; 252 of 263 match up to anti-aliasing, the 11 that differed (centred short modals, M-F02-03-01 page 2, S-F03-06 Success, ui-components captions) and 14 new state images exported. The HTML files show grey frames for the logo and the book covers ([mockup-assets.js](mockup-assets.js), section 8). States boards of S-F01-01, S-F02-01 to S-F02-04, S-F03-03, S-F03-06 and their modals redrawn at half scale |
| v1.1 | 07/12/2026 | Number markers: one number per element, the same on every state image, one element table per screen. S-F00-01, S-F00-02, S-F02-03 and M-F02-03-01 renumbered and their numbered images re-exported; the circle of the loading Skeleton on S-F02-03, S-F03-02 and S-F03-07 moved inside the frame |
| v1.2 | 07/12/2026 | MSG-10 shows the registered email masked (BR-01); MSG-21 for the OTP request limit (FR-04-25); S-F00-02 gets the state `error-7` and its images are exported again |
| v1.3 | 07/12/2026 | MSG-21 names the time from which a new OTP can be requested, instead of "sau 1 giờ" (DEC-38); the `error-7` images of S-F00-02 are exported again |
| v1.4 | 07/12/2026 | «Thử lại» repeats exactly what failed: after MSG-04 for a staff-role check that got no answer, it checks the role again and repeats the staff action (DEC-39); MSG-04 row names that case |
| v1.5 | 07/12/2026 | MSG-21 no longer tells the reader to use the last code, which may have expired, been used or been cancelled after 5 wrong attempts: it says the last code can still be used if it has not expired (DEC-40); the `error-7` images of S-F00-02 are exported again |
| v1.6 | 07/12/2026 | Book cover: a cover next to its book title has empty alt text, and the «Chưa có ảnh bìa» block is an image with that name and a hidden icon; Password input: the text button is named «Hiện mật khẩu» / «Ẩn mật khẩu», with no pressed state (DEC-41). Only the HTML changed; every image stays the same |

## 8. Images

Rules for the PNG files in [screens/img/](../screens/img/). Every image is exported from the screen's HTML file in
[screens/src/](../screens/src/) and is never edited by hand.

| Item | Rule |
|---|---|
| Folder | `screens/img/<screen-id>/`, one folder per screen or modal; the logo in `ui/assets/` |
| Default image | `<screen-id>.png` |
| State image | `<screen-id>-<state>.png`. States: `empty`, `loading`, `success`, `error`, `warning`; a second case of the same state adds `-2`, `-3` (`error-2`); a named case only when no state fits (`cold-start`, `topped-up`, `online-only`, `reprint`, `reprint-empty`, `page-2`, `multipage`, `partial`, `sign-in-required`, `selected-room`, `error-menu`, `no-match`) |
| Toast texts | A state that shows a new element or layout gets its own image. Further Toast texts of a screen share the one Toast image and are listed in the spec's States table |
| Numbered image | `<screen-id>-numbered.png` and `<screen-id>-<state>-numbered.png`. Required for the default image **and for every state that shows an element the default image does not** (a banner, a Toast, a dialog, an empty-state message). Every row of the spec's element table has its number on at least one numbered image |
| States board | `<screen-id>-states.png`: all states side by side, for reading only; the spec links the separate files |
| Size | Reader: 1080 × 2040px (360 × 680 at 3x). Staff: 1280 × 900px (1x). A page longer than the frame is exported at the frame width with its full height, never cropped in the middle of content |
| Number markers | Blue circle (`--annotation-num`), white number, 20px at 1x; placed on the **top-left corner outside** the element (offset −14px, as `.num` in ui-tokens.css), never on its text or icon; numbers follow the spec's `#` column; one number per element, the same on every state image of the screen, with one element table per screen (a modal has its own); no gaps. Numbers run in reading order, top to bottom, on the default image; an element shown only in some states (a Banner, an Inline error, a Toast) keeps its number in every state, so it may sit above a lower number. A repeated element (Book row, Row notice) is numbered on its first occurrence only |
| Sample data | Realistic Vietnamese names with diacritics (Nguyễn Văn An, Trần Thị Hoa), the same sample books on every screen, real book covers in the PNGs; no designer note inside product text |
| Logo and covers | The HTML files show grey frames in place of the client logo and the book covers; the export opens each file with `?mockup=1`, and [mockup-assets.js](mockup-assets.js) puts the images from [assets/](assets/) in their place |

## 9. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Follow the look of the current OPAC? | Yes: use the colour palette of the current OPAC (opac.nlv.gov.vn); only its colour values are reused. The Floor plan is a block plan, not a real library drawing. Decided by Chi. | 13/11/2026 | [ui-tokens.css](ui-tokens.css); section 3 Floor plan |
| DEC-02 | Which fonts? | Two fonts: Plus Jakarta Sans (Google Fonts, Vietnamese subset) for titles and Inter for all other text. Plus Jakarta Sans replaced SVN-Gilroy, the font of the current OPAC, on 22/11/2026 because SVN-Gilroy is not on Google Fonts and its licence is not free; PNGs are not re-exported for the font only. Decided by Chi. | 13/11/2026 | [ui-tokens.css](ui-tokens.css) |
| DEC-03 | Format of the library card number? | Exactly 7 digits; it may start with 0 (leading zeros kept, stored as text); no spaces. Decided by Chi. | 13/11/2026 | [screen-spec-s-f00-01.md](../screens/specs/screen-spec-s-f00-01.md); [w0-scope.md](../../function-list/w0-scope.md) BR-01 |
| DEC-04 | How is the reviewer's name shown? | The reader chooses, per review: the full name exactly as registered on the library card account, or «Bạn đọc ẩn danh» (Checkbox «Đăng ẩn danh», unchecked by default; FR-02-22). Decided by Chi. | 13/11/2026 | [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-02.md](../screens/specs/screen-spec-s-f02-02.md) |
| DEC-05 | Interface language? | Vietnamese with full diacritics for every interface text; no language switch, because no FR asks for one. Documents stay in English. Decided by Chi. | 14/11/2026 | [README.md](../../../README.md) section 6 |
| DEC-06 | Export scale of the mockups? | Reader screens, drawn at 360px, are exported at 3x (1080px wide); staff screens, drawn at 1280px, are exported at 1x. The frame widths themselves are set by ADR-005. | 14/11/2026 | section 8; [ADR-005](../../architecture/adr/adr-005-reader-and-staff-screen-widths.md) |
| DEC-07 | The brand colour is red and red also means error: how are they kept apart? | Two separate tokens, `colour/brand-red` #8B0000 (current OPAC colour) and `colour/error-red` #C62828. The Primary button is always a solid brand-red fill with white text and no icon; an error is never a solid fill (light #FDECEA background, red border and text, "!" icon, under the field; the field gets a 2px red border). Decided by Chi. | 14/11/2026 | [ui-tokens.css](ui-tokens.css) |
| DEC-08 | Length of the OTP code? | 6 digits (FR-04-04). Decided by Chi. | 14/11/2026 | [screen-spec-s-f00-02.md](../screens/specs/screen-spec-s-f00-02.md) |
| DEC-09 | Where does MSG-06 send the reader? | To the information desk on the ground floor, which the message names. Decided by Chi. | 14/11/2026 | [screen-spec-s-f01-01.md](../screens/specs/screen-spec-s-f01-01.md), [screen-spec-s-f03-03.md](../screens/specs/screen-spec-s-f03-03.md); [ad-uc-01.md](../../activity/ad-uc-01.md) s3 |
| DEC-10 | Exact titles of the modals? | Taken from element 1 of each modal's notes: M-F02-01-01 «Xoá đánh giá?», M-F02-01-02 «Báo cáo đánh giá?», M-F02-03-01 «Xem trước trang nhãn mã QR»; M-F02-04-01 keeps «Gỡ đánh giá?», not «Gỡ đánh giá này?». Decided by Chi. | 22/11/2026 | [screens/notes/](../screens/notes/) of the four modals |
| DEC-11 | Wording of the S-F02-03 empty state and of the S-F00-02 email line? | Approved: MSG-11 «Tất cả sách bản giấy đã được in nhãn. Sách mới sẽ hiện ở đây sau lần đồng bộ danh mục tiếp theo.» and MSG-10 «Mã đã được gửi tới `<email>`.». Decided by the group. | 22/11/2026 | [screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md), [screen-spec-s-f00-02.md](../screens/specs/screen-spec-s-f00-02.md) |
| DEC-12 | Component for «Đã chọn `<n>` sách»? | New component Selection counter (`.selection-counter`). Decided by the group. | 22/11/2026 | [screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md); [ui-tokens.css](ui-tokens.css) |
| DEC-13 | Two Primary buttons in M-F02-03-01? | «In» is the Primary button; «Đã in xong» is a Secondary button. One Primary button per screen, with no exception. Decided by the group. | 22/11/2026 | [screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md) |
| DEC-14 | Component of the book block at the top of S-F02-01 and S-F02-02? | Book row, without a Format label. Decided by the group. | 22/11/2026 | [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-02.md](../screens/specs/screen-spec-s-f02-02.md) |
| DEC-15 | Do the confirmation modals M-F02-01-01, M-F02-01-02 and M-F02-04-01 quote the review text? | No. A short confirmation only; the review stays visible behind the dimmed overlay. Decided by the group. | 22/11/2026 | [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-04.md](../screens/specs/screen-spec-s-f02-04.md) |
| DEC-16 | Map unavailable when S-F01-02 was opened from the OPAC menu, where MSG-07 points to shelf details that are not there? | New message MSG-12 «Bản đồ tạm thời không hiển thị được. Bạn thử lại sau nhé.» for the menu entry; MSG-07 stays for the map opened from a book. Decided by the group. | 22/11/2026 | [screen-spec-s-f01-02.md](../screens/specs/screen-spec-s-f01-02.md) |
| DEC-17 | Text of the empty reading history? | MSG-13 «Chưa có lịch sử đọc nào. Sách bạn mượn hoặc đọc trực tuyến sẽ tự động xuất hiện tại đây.». Decided by the group. | 22/11/2026 | [screen-spec-s-f03-02.md](../screens/specs/screen-spec-s-f03-02.md) |
| DEC-18 | The staff sign-in form sat against the left edge of the 1280px frame. | The form sits in one Sign-in card centred horizontally and vertically, with the title inside the card and the Primary button at full card width (token `size/sign-in-card`); S-F00-03 is drawn in HTML. Decided by the group. | 22/11/2026 | [screen-spec-s-f00-03.md](../screens/specs/screen-spec-s-f00-03.md); [ui-tokens.css](ui-tokens.css) |
| DEC-19 | Colour of a Text link inside an error Banner? | `colour/error-red`, underlined, in every error Banner (contrast 4.92:1; `colour/link` is only 4.26:1 there), set once in ui-tokens.css. Decided by Chi. | 23/11/2026 | [ui-tokens.css](ui-tokens.css); [screen-spec-s-f02-02.md](../screens/specs/screen-spec-s-f02-02.md), [screen-spec-s-f03-06.md](../screens/specs/screen-spec-s-f03-06.md) |
| DEC-20 | Keep a separate wireframe set, and may mockups show branding? | One set, as in the teacher's example: the HTML file of each screen in screens/src/ is the mockup source and its exported PNGs are the mockup images. Mockups show the logo and name of the client, the National Library of Vietnam (wordmark «THƯ VIỆN QUỐC GIA VIỆT NAM», saved as ui/assets/logo-nlv.png and placed on S-F00-01, S-F00-03, S-F02-02 and S-F04-01), and real book-cover images. Decided by Chi. | 03/12/2026 | [screens/src/](../screens/src/); [logo-nlv.png](assets/logo-nlv.png); every screen |
| DEC-21 | What does a protected screen (S-F03-02, S-F03-03, S-F03-07) show behind M-F00-01 after «Để sau»? | State "Sign-in required": the screen keeps its header and title; the body shows the sign-in message of that screen and a Primary button «Đăng nhập» that opens M-F00-01 again. No reader data is shown. Decided by Chi. | 03/12/2026 | [screen-spec-s-f03-02.md](../screens/specs/screen-spec-s-f03-02.md), [screen-spec-s-f03-03.md](../screens/specs/screen-spec-s-f03-03.md), [screen-spec-s-f03-07.md](../screens/specs/screen-spec-s-f03-07.md); [screen-transition.md](../screen-transition.md) |
| DEC-22 | An author edits or deletes an own review that staff removed: which message? | New shared message MSG-19 «Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa.» (error Banner); FR-02-11 covers the case. Decided by Chi. | 03/12/2026 | [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-02.md](../screens/specs/screen-spec-s-f02-02.md) |
| DEC-23 | Must every Toast text have its own state image? | No. A state that shows a new element or layout gets its own image; further Toast texts of the same screen are listed in the spec's States table and share the one Toast image. Decided by Chi. | 03/12/2026 | section 8; [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-02.md](../screens/specs/screen-spec-s-f02-02.md) |
| DEC-24 | Which message shows when sending a form or an action fails? | New shared message MSG-20 «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» (error Banner); «Thử lại» repeats the same send. MSG-04 stays for a failed load. Decided by Chi. | 03/12/2026 | FR-04-20; the specs of S-F00-01, S-F00-02, S-F00-03, S-F02-01, S-F02-02, S-F02-03, S-F02-04, S-F03-02, S-F03-06 in [screens/specs/](../screens/specs/) |
| DEC-25 | Disable a Primary button while input is missing, or check on press? | A Primary button is never disabled only because input is missing: on press the input is checked and the error shows where it belongs (Inline error, or a Banner for a list). A button is disabled only while it sends («Đang gửi…») or when its action can no longer work (S-F00-02 after 5 wrong codes). Decided by Chi. | 03/12/2026 | [screen-spec-s-f00-02.md](../screens/specs/screen-spec-s-f00-02.md), [screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md), [screen-spec-s-f03-06.md](../screens/specs/screen-spec-s-f03-06.md) |
| DEC-26 | Which actions ask for confirmation? | Only an action that removes content for good or removes another person's content («Xoá đánh giá», «Gỡ đánh giá»). An action that can simply be done again acts at once and shows a Toast («Bỏ khỏi danh sách», «Bỏ qua báo cáo»). No undo button; the five modals stay the only modals. Decided by Chi. | 03/12/2026 | [screen-spec-s-f03-03.md](../screens/specs/screen-spec-s-f03-03.md), [screen-spec-s-f02-04.md](../screens/specs/screen-spec-s-f02-04.md) |
| DEC-27 | Kind of the "already done" feedback and of the shared messages? | "Already done" is an informational Toast everywhere. The shared-wording table of section 4 has the column "Kind": MSG-06, MSG-07 and MSG-08 are warnings, MSG-18 is info, and the other messages keep the component they already use. Decided by Chi. | 03/12/2026 | [screen-spec-s-f01-01.md](../screens/specs/screen-spec-s-f01-01.md), [screen-spec-s-f01-02.md](../screens/specs/screen-spec-s-f01-02.md), [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f03-03.md](../screens/specs/screen-spec-s-f03-03.md) |
| DEC-28 | Which button has focus when a delete or remove modal opens, and which keys work? | In M-F02-01-01 and M-F02-04-01 focus starts on «Huỷ». Every modal closes with Esc (same as «Huỷ» / «Đóng»); Enter in a form field sends the form. Decided by Chi. | 03/12/2026 | [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-04.md](../screens/specs/screen-spec-s-f02-04.md) |
| DEC-29 | This file and ui-tokens.css disagreed on 13 values. | The CSS wins where the exported images already use it, and the text of this file is corrected (no image is re-exported for this). Radius has two levels: 8px for buttons, inputs, cards, banners, tiles and modals; 4px for small parts (book cover, checkbox, skeleton). Decided by Chi. | 03/12/2026 | [ui-tokens.css](ui-tokens.css) |
| DEC-30 | Labels used on screens but missing from section 1? | «Lưu sở thích» becomes «Lưu thay đổi»; «Cập nhật tiến độ» is added; «Huỷ» also leaves an in-place edit without saving. «Chọn tầng» labels a Segmented control and is not a button. «Đổi hình thức» is removed from ui-components, because no screen uses it. Decided by Chi. | 03/12/2026 | [screen-spec-s-f03-02.md](../screens/specs/screen-spec-s-f03-02.md); [ui-components.html](ui-components.html) |
| DEC-31 | Sort order of the lists, and long reader lists? | Reviews newest first; reading history most recent date first; saved books most recently saved first; reported-reviews queue oldest report first; format filter results in catalogue order; recommendations by match. Reading history and saved books show 20 rows, then «Xem thêm» adds 20 more. Decided by Chi. | 03/12/2026 | FR-02-02, FR-03-01, FR-03-07, FR-02-14, FR-03-12, FR-03-11; [screens/specs/](../screens/specs/) |
| DEC-32 | Smaller gaps found by the screen review. | Defaults adopted: a named icon set; review text cut after 4 lines with «Xem thêm» on S-F02-01 and S-F02-02 (a queue card on S-F02-04 shows a one-line snippet instead), chat bubbles never cut; chatbot question at most 500 characters; «Vừa cập nhật» for the first minute after a save, then the date; only the chatbot composer is fixed and the Toast floats above it; changing page scrolls to the top of the list; if the server no longer accepts the reader session while a page is open, the action opens M-F00-01 and keeps what was typed; on S-F03-06 after «Để sau» the screen stays as it is and «Gửi» asks again; book titles keep their catalogue capitalisation; new-style accents («Xoá», «Huỷ») everywhere. Decided by Chi. | 03/12/2026 | [screen-spec-s-f02-01.md](../screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-02.md](../screens/specs/screen-spec-s-f02-02.md), [screen-spec-s-f03-06.md](../screens/specs/screen-spec-s-f03-06.md) |
| DEC-33 | How is a message about one row of a list shown? | New component Row notice: one line, icon + text, inside the row in place of the Shelf location line, no box and no background; warning icon and `colour/warning-text` for MSG-06 and "no QR code", info icon and `colour/info-text` for MSG-18. A Banner stays a whole-screen message. Decided by Chi. | 03/12/2026 | [screen-spec-s-f03-03.md](../screens/specs/screen-spec-s-f03-03.md), [screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md); [ui-tokens.css](ui-tokens.css) |
| DEC-34 | Does a Primary button under a modal overlay count for the one-Primary rule? | No. The rule counts only what the user can press; a Primary button under the overlay does not count and is not hidden. Decided by Chi. | 03/12/2026 | M-F00-01 ([screen-spec-s-f00-01.md](../screens/specs/screen-spec-s-f00-01.md)), M-F02-03-01 ([screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md)) |
| DEC-35 | Where does a modal taller than the frame sit? | 32px below the top edge of the viewport, on Reader and Staff widths; the modal scrolls inside. Decided by Chi. | 06/12/2026 | M-F02-03-01 ([screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md), [m-f02-03-01-notes.md](../screens/notes/m-f02-03-01-notes.md)) |
| DEC-36 | Some screens (S-F00-01, S-F00-02, S-F02-03, M-F02-03-01) restarted their numbers at 1 on each state image, with one element table per state; the rule says one number per element. Keep that or renumber? | Renumber. Every screen and modal has one element table, and an element keeps one number on every state image, so a developer reads one list per screen. An element shown only in some states keeps its number and may sit above a lower one; a repeated element is numbered on its first occurrence only. Decided by Chi. | 07/12/2026 | Section 8 Number markers; [screen-spec-s-f00-01.md](../screens/specs/screen-spec-s-f00-01.md), [screen-spec-s-f00-02.md](../screens/specs/screen-spec-s-f00-02.md), [screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md) section 3 and their notes |
| DEC-37 | The OTP screen showed the registered email in full, so anyone who typed a valid card number learnt its owner's email; and a sixth OTP request needs a message. | MSG-10 shows the email masked (first and last character before «@», «•••» between them, domain in full); the wording of DEC-11 is kept. New shared message MSG-21 for the OTP request limit, shown on S-F00-02. Decided by Chi. | 07/12/2026 | Section 4 MSG-10, MSG-21; [screen-spec-s-f00-02.md](../screens/specs/screen-spec-s-f00-02.md); [w0-scope.md](../../function-list/w0-scope.md) BR-01, BR-02 |
| DEC-38 | MSG-21 said «thử lại sau 1 giờ», but the limit counts the last 60 minutes, so a new OTP may be possible sooner; and the reader did not know when «Gửi mã mới» works again. | MSG-21 ends with «hoặc yêu cầu mã mới sau `<giờ:phút>`.»: the time the oldest of the 5 OTPs leaves the 60-minute window. Decided by Chi. The wording of the sentence was changed by DEC-40. | 07/12/2026 | Section 4 MSG-21; [screen-spec-s-f00-02.md](../screens/specs/screen-spec-s-f00-02.md); [w1-function-list.md](../../function-list/w1-function-list.md) FR-04-25 |
| DEC-39 | MSG-04 is a load error and its «Thử lại» loads the page again, but FR-04-23 also shows MSG-04 when the Library Internal System does not answer the staff-role check in the middle of a staff action, and S-F02-03 and S-F02-04 then repeat that action. Which rule holds for every staff screen? | Keep MSG-04 and its wording. «Thử lại» repeats exactly what failed: a failed load loads again; a staff-role check with no answer during a staff action checks the role again and, if valid, repeats the same action, with nothing selected again. No new message, image or FR. Raised in the review of 07/12/2026; decided by Chi. | 07/12/2026 | Section 1 «Thử lại», section 4 MSG-04; [screen-spec-s-f02-03.md](../screens/specs/screen-spec-s-f02-03.md) SR-018, [screen-spec-s-f02-04.md](../screens/specs/screen-spec-s-f02-04.md), [screen-spec-s-f04-01.md](../screens/specs/screen-spec-s-f04-01.md) |
| DEC-40 | MSG-21 told the reader to use the last code, but `error-7` also shows when that code has expired, been used or been cancelled after 5 wrong attempts. | MSG-21 reads «Bạn đã yêu cầu quá nhiều mã. Nếu mã gần nhất còn hạn, bạn vẫn dùng được mã đó; mã mới yêu cầu được từ `<giờ:phút>`.»; the time is the one set by DEC-38. No new state: `error-7` shows in every case. Decided by Chi. | 07/12/2026 | Section 4 MSG-21; [screen-spec-s-f00-02.md](../screens/specs/screen-spec-s-f00-02.md) DEC-07; [s-f00-02.html](../screens/src/s-f00-02.html) |
| DEC-41 | A screen reader read the book title twice in a Book row (cover alt text, then the title), read the «Chưa có ảnh bìa» block as plain text with an unnamed icon, and read the password button as «Ẩn, đã bật». | A cover next to its book title has empty alt text; the «Chưa có ảnh bìa» block is an image with that name and its icon is hidden; the password button is named «Hiện mật khẩu» / «Ẩn mật khẩu» and has no pressed state. Raised by Linh in the review of 07/12/2026; decided by Chi. | 07/12/2026 | Section 3 Book cover, Password input; [ui-components.html](ui-components.html); [s-f00-03.html](../screens/src/s-f00-03.html); the screens with Book rows in [screens/src/](../screens/src/) |
