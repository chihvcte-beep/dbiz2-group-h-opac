# Decision Index: Group H Library Core System

The single record of every decided question for the Group H external design and activity diagrams. All other
documents state only the resulting requirement and cite the ID listed here (for example `D7`, `AD-UC-09 Q2`,
`L8-01`, `UI Q4`). No question in the design documents is open: every question has an answer here, and the
implementation choices that belong to the build are deferred to the start of DBIZ3 by D106. W5 question 5, the last
open question, was closed by D81. This file records decisions only; it holds no task list and no review records.

| Field | Value |
|---|---|
| Version | v1.9 · 06/12/2026 (D104–D118; the pending-task list and the review records removed) |
| Covers | [external-design/](../external-design/) (screen list, screen transition, usage flow, UI conventions, 15 screen specs and wireframe notes) [activity/](../activity/) (AD-UC-01 … AD-UC-15, activity index), [use-case/](../use-case/) (use case diagram, SD-UC-01 … SD-UC-15), [architecture/](../architecture/) (architecture, ADRs), [context/](../context/) (CVCA, context diagram), [function-list/](../function-list/) (W0, W1, W2, W4, W5, W6) and this [project/](.) folder (project brief, [AI log](ai-log.md)) |
| Removed guide files | The `huong-dan/` guide folder was removed on 23/11/2026 when the repository was reorganised. Citations to it below stay as the historical source; the files remain in Git history at commit `4e55347`. |
| How to use | Find the ID cited in a document, read the decision here. To change a decision, add a new row (new ID) that supersedes the old one; never edit a document's requirement without a row here. |

## Group decisions 22112026

Group decisions of 22/11/2026, taken after the screen-spec review. D30 and later rows were added on 23/11/2026.

| ID | Question | Decision | Applies to |
|---|---|---|---|
| D1 | Sign-in started from a signed-in action: keep or drop the pending action? | Keep. After the OTP is accepted the reader returns to the screen where sign-in started and the pending action (save book, post review, report …) continues automatically. «Huỷ» returns to the starting screen with the action still waiting; nothing on screen is lost. | S-F00-01, S-F00-02, M-F00-01, AD-UC-04, screen-transition |
| D2 | Mask the email on the OTP screen? | No. The registered email is shown in full. | S-F00-02 |
| D3 | Which books does S-F02-03 list? | Physical books in the synced catalogue that have never had a QR label printed (new books from the latest sync appear and stay until printed). | S-F02-03, AD-UC-10, FR-02-23 |
| D3b | Ticks across pages | Kept across pages; «Đã chọn <n> sách» next to «In nhãn». | S-F02-03 |
| D3c | Page size | 20 rows per page. | S-F02-03, S-F03-01 |
| D3d | Sort order | Floor → room → shelf (walking order along the shelves). | S-F02-03, FR-02-23 |
| D4 | QR label content and sheet | A4 portrait decal, 3 columns × 8 rows = 24 labels of 70×37 mm. Each label: QR code left; book title (max 2 lines, cut with "…"); «Tầng · Phòng · Kệ»; «Quét để xem thông tin và đánh giá». One label per book title, not per copy. | S-F02-03, M-F02-03-01, ui-conventions |
| D5 | Back button on S-F02-02 | None, in every case: S-F02-02 opens only by scanning the QR label with the phone camera. Exit = «Xem sách trên OPAC». | S-F02-02, ui-conventions, screen-transition |
| D6 | «Xem thêm đánh giá» on S-F02-02 | Yes, 10 reviews per page as on S-F02-01; shown while more published reviews remain (also S-F02-01). | S-F02-01, S-F02-02, AD-UC-06 |
| D7 | Staff sign-out and session length | «Đăng xuất» Secondary button in the header of S-F04-01, S-F02-03, S-F02-04 → S-F00-03. The staff session has no time-out; it ends only on «Đăng xuất». | Staff screens, FR-04-21, AD-UC-10, AD-UC-13 |
| D8 | Narrower screens | **Superseded: Reader part by D44, Staff part by D45.** Reader: designed at 360px, usable from 320px with no horizontal scroll; on wider screens one column, max 640px, centred. Staff: designed at 1280px, supported from 1024px; 1024–1279px columns shrink; below 1024px two-column layouts stack; not supported on phones. | ui-conventions §6.1, S-F00-03, S-F04-01 |
| D9 | S-F03-01: book with both formats; paging | Both Format labels shown; results paginated, 20 per page. | S-F03-01 |
| D10a | «Xu hướng» tag on S-F03-07 | Yes: books added from trending titles (FR-03-20) carry the Trend tag «Xu hướng». | S-F03-07, ui-conventions |
| D10b | «Sở thích» on S-F03-07 | Always shown (Secondary button) in every signed-in state; S-F03-07 → S-F03-02 at any time. | S-F03-07, screen-transition |
| D11 | Reason text for each recommendation | No, not in release 1. No new FR. | S-F03-07 |
| D12 | When is a book recorded as label-printed? | Only when staff choose «Đã in xong» in M-F02-03-01. «Đóng» or a failed print records nothing; the books stay in the list. | S-F02-03, M-F02-03-01, AD-UC-10, FR-02-08 |
| D13 | Title with copies on several shelves | Label and sort order use the primary shelf location returned by the sync (the one shown on S-F01-01). | S-F02-03, M-F02-03-01, FR-02-23 |
| D14 | S-F03-01: changing the access format | Results return to page 1. | S-F03-01 |
| D15 | Wording proposed during the review | Approved: S-F02-03 empty state «Tất cả sách bản giấy đã được in nhãn. Sách mới sẽ hiện ở đây sau lần đồng bộ danh mục tiếp theo.» (MSG-11) · S-F00-02 «Mã đã được gửi tới <email>.» (MSG-10). | S-F02-03, S-F00-02, ui-conventions §4 |
| D16 | Component for «Đã chọn <n> sách» | New component Selection counter (`.selection-counter`). | S-F02-03, ui-conventions §3 |
| D17 | Two Primary buttons in M-F02-03-01 | «In» is the Primary button; «Đã in xong» is a Secondary button. One Primary button per screen, no exception. | M-F02-03-01, ui-conventions |
| D18 | Ticks after «Đóng» in M-F02-03-01 | Kept, so staff can print again straight away. | S-F02-03, M-F02-03-01 |
| D19 | S-F03-01: which access format is selected when the screen first opens? | **None selected.** No results are shown until the reader chooses a format. | S-F03-01 |
| D20 | Review-guideline link «Xem quy định viết đánh giá của thư viện» on S-F02-01 / S-F02-02 (the library has no review-guideline page) | **Remove the link.** Under the review editor show one short hint line: «Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân.» (MSG-14). Staff use exactly these three criteria when removing a reported review (UC-13); supersedes AD-UC-13 Q1. No new screen. | S-F02-01 §3 #5, S-F02-02 §3 #6, notes; ui-conventions §3 Text area with counter, §4 MSG-14; AD-UC-13 business rules, `d3` |
| D21 | Component of the book block at the top of S-F02-01 and S-F02-02 | **Book row**, without a Format label. ui-conventions §3 Book row "Used on" adds S-F02-01, S-F02-02. | S-F02-01, S-F02-02, ui-conventions §3 |
| D22 | Should the confirmation modals M-F02-01-01, M-F02-01-02 and M-F02-04-01 quote the review text? | **No.** Short confirmation only; the review stays visible behind the dimmed overlay. | M-F02-01-01, M-F02-01-02, M-F02-04-01 (S-F02-01 §3.1–§3.2, S-F02-04 §3.1) |
| D23 | Map unavailable when S-F01-02 was opened from the OPAC menu (MSG-07 mentions shelf details "above") | New message **MSG-12** for the menu entry: «Bản đồ tạm thời không hiển thị được. Bạn thử lại sau nhé.» MSG-07 stays for opening the map from a book. | S-F01-02, ui-conventions §4 |
| D24 | S-F03-02 empty reading-history text | **Approved** as **MSG-13**: «Chưa có lịch sử đọc nào. Sách bạn mượn hoặc đọc trực tuyến sẽ tự động xuất hiện tại đây.» | S-F03-02, ui-conventions §4 |
| D25 | S-F03-06 link text on the book card | **«Xem chi tiết sách»**. | S-F03-06 |
| D26 | The 17 L8 rows "Default applied 2026-11-08; team to confirm", marked resolved from documents: L8-04, L8-05, L8-06, L8-07, L8-09, L8-10, L8-11, L8-12, L8-13, L8-14, L8-15, L8-16, L8-17, L8-18, L8-19, L8-21, L8-22 | **Confirmed**, as already used in screen-list, usage-flow and the specs. | activity-index L8 rows |
| D27 | AD-UC-01 Q1 (one line per copy on S-F01-01) vs D13 (primary shelf location) | S-F01-01 keeps **one line per physical copy, the primary shelf location (from the sync) listed first**; that primary location is the one used on QR labels and for the S-F02-03 order. | S-F01-01, ui-conventions §2, AD-UC-01 |
| D28 | Title font: SVN-Gilroy is not on Google Fonts and its licence is not free | **Plus Jakarta Sans** (Google Fonts, Vietnamese subset) for titles; Inter stays for all other text. Existing PNGs are not re-exported for the font only. | ui-conventions §1, §6 `font/heading`, font notes; [ui-tokens.css](../external-design/screens/src/ui-tokens.css) |
| D29 | Staff sign-in form drawn against the left edge of the 1280px frame | The form sits in one **Sign-in card centred horizontally and vertically**, title inside the card, Primary button full card width (reference: centred sign-in card layout). S-F00-03 redrawn in HTML and re-exported. | ui-conventions §3 Sign-in card, §6 `size/sign-in-card`; S-F00-03 |
| D30 | Does a staff sign-in write an audit entry? FR-04-12 says every sign-in does, but AD-UC-10 and AD-UC-13 drew none. | **Yes** (23/11/2026). A successful staff sign-in writes an audit entry with actor, action and time, right after the staff session starts. A rejected sign-in writes none, as for the reader sign-in (AD-UC-11). | AD-UC-10 `s15`, AD-UC-13 `s12`, SD-UC-10, SD-UC-13, S-F00-03, screen-list |
| D31 | S-F00-02 Error-4: the code could not be sent, but the email line MSG-10 says it was sent | **Hide MSG-10 (#13) in Error-4 only.** Every other S-F00-02 state keeps the full email line (D2, D15). Decided 23/11/2026. | S-F00-02 #13, Error-4; ui-conventions §4 MSG-10 |
| D32 | When is the label-print audit entry written (FR-04-12)? It was written when the sheet was produced, so «Đóng» without printing still left a "printed" entry. | **When staff choose «Đã in xong»**, right after the books are recorded as label-printed. Producing the sheet, «Đóng» or a failed print writes no entry. Decided 23/11/2026. | AD-UC-10 `s5`; S-F02-03; M-F02-03-01; screen-list |
| D33 | Paging of S-F03-01 (D9, D14) was in no FR. | Added to the text of **FR-03-12** in W1: 20 per page with page navigation; another access format returns to page 1. No new FR; the size of FR-03-12 is unchanged. Decided 23/11/2026. | W1 FR-03-12; AD-UC-03; S-F03-01 |
| D34 | Where is the reader's own «Đăng nhập» link on the OPAC? | **Only on the OPAC main menu**, as the screen transition draws it; every other sign-in starts from modal M-F00-01. Refines L8-13. Decided 23/11/2026. | screen-list S-F00-01; S-F00-01; screen-transition |
| D35 | Back on S-F03-01 when it was opened from the chatbot. | Back returns to **S-F03-06**; when opened from the OPAC it returns to the OPAC results. Approved with the 15-point fix list, 23/11/2026. | S-F03-01; screen-transition |
| D36 | A staff session already ended elsewhere (for example «Đăng xuất» in another tab). D7 has no time-out, but the specs of S-F02-03 and S-F04-01 re-check the session. | Keep the check: the next action on any staff screen changes nothing and opens **S-F00-03**. This is not a time-out. Approved with the 15-point fix list, 23/11/2026. | S-F04-01; S-F02-03; S-F02-04; screen-transition |
| D37 | S-F02-02 "Không tìm thấy sách": there is no book for «Xem sách trên OPAC», so the state was a dead end. | The error state shows a Text link **«Về OPAC»** to the existing OPAC main menu. No new FR. Approved with the 15-point fix list, 23/11/2026. | S-F02-02; AD-UC-06; screen-transition |
| D38 | Team capacity for DBIZ3: 360 or 240 person-hours? | **360 person-hours** (6 people × 12 weeks × 5 h; Parameters §6). Replaces the 240 h in W5_Handover open question 6. Decided 23/11/2026. | [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx): Parameters §6, W2_Rollup, W5_Handover |
| D39 | A signed-out reader sees Report on every review; after sign-in the action continues by itself (D1), so a reader could report their own review, against UI Q14. | **Block it.** After sign-in the system checks who wrote the review; on the reader's own review it saves nothing and shows «Bạn không thể báo cáo đánh giá của chính mình.» New **FR-02-24** (Could). Decided by Chi, 23/11/2026. | W1 FR-02-24; AD-UC-14 `d3`, `s5`; SD-UC-14; S-F02-01; screen-list |
| D40 | One label per title (D4): how does a second physical copy get a QR label? | **All copies of a title share one QR code; staff only reprint it.** S-F02-03 gets the filter «Chưa in nhãn» / «Đã in nhãn»; under «Đã in nhãn» staff tick books and choose «In lại nhãn». A reprinted label has the QR code, title and scan line, **no shelf location**, because the copy may sit on another shelf. Its «Đã in xong» writes the audit entry and changes no status. New **FR-02-25** (Should); FR-02-07 changed. Refines D4 and D13. Decided by Chi, 23/11/2026. | W1 FR-02-07, FR-02-25; AD-UC-10 `d13`–`d16`, `a11`–`a16`, `s17`–`s21`; SD-UC-10; S-F02-03; M-F02-03-01; ui-conventions; screen-list; screen-transition |
| D41 | Staff can tick more than 24 books, but a sheet holds 24 labels. | **The sheet continues on further A4 pages** in the same preview; «Đã in xong» records every book on all pages. FR-02-08 changed. Decided by Chi, 23/11/2026. | W1 FR-02-08; AD-UC-10 `s4`; SD-UC-10; S-F02-03; M-F02-03-01; ui-conventions |
| D42 | FR-03-02 and FR-03-13 said "opens or downloads an online book", but the platform has no viewer or download and cannot see what happens on the OPAC (W5 open question 1). | **Record the selection.** Both FRs now fire when a reader selects an online book in the results of this platform («Mở trên OPAC»); reading or downloading on the existing OPAC is not tracked. No cost change. Decided by Chi, 23/11/2026. | W1 FR-03-02, FR-03-13; W5 question 1; AD-UC-03 `r3`, `s4`, `s5`; AD-UC-07 `e1` |
| D43 | Does the 360 h team capacity cover Must + Should only, or also the Could pool (W5 open question 6)? | **Must + Should.** The Could pool is optional. Must + Should = 345.6 h, within 360 h. Decided by Chi, 23/11/2026. | W5 question 6; W2_Rollup |
| D44 | The Reader screen specs give 360px as the smallest supported width, but D8 said usable from 320px. | **Reader screens are supported from 360px**, the design frame; narrower widths are not supported. The specs keep their px values. Decided by Chi, 23/11/2026. | ui-conventions §5, §6.1; UI Q7 |
| D45 | Staff specs disagreed: S-F02-04 gave 1280px as the smallest width, S-F00-03, S-F02-03 and S-F04-01 followed D8 (from 1024px). | **Staff screens are supported from 1280px**, the design frame; narrower widths are not supported, so no layout shrinks or stacks. Decided by Chi, 23/11/2026. | ui-conventions §5, §6.1; UI Q7; S-F00-03, S-F02-03, S-F02-04, S-F04-01 §8 |
| D46 | Colour of a Text link inside an error Banner («Về OPAC» on S-F02-02 was red, «Lọc theo hình thức» on S-F03-06 was blue). | **`colour/error-red`, underlined**, in every error Banner (contrast 4.92:1; `colour/link` is 4.26:1). Set once in [ui-tokens.css](../external-design/screens/src/ui-tokens.css). The S-F02-02 link is «Xem sách trên OPAC» everywhere. Decided by Chi, 23/11/2026. | ui-conventions §3 Text link; S-F02-02; S-F03-06; [ui-tokens.css](../external-design/screens/src/ui-tokens.css) |
| D47 | Answers from the library (W5 questions 2, 3, 4; L8-13). | (a) The internal system holds the access format of every book. (b) The library agrees to the new links on the existing OPAC pages. (c) Library staff tell the team when a room is added, renamed or removed, and watch errors and availability after release. W5 question 5 (privacy notice and retention of the anonymous read log) stayed open, not blocking, until D81 closed it on 03/12/2026. Reported by Chi, 23/11/2026. | W5 questions 2–4; L8-13; FR-03-12, FR-01-05, FR-04-15 |
| D48 | The daily sync had no use case (Inputs check 3, L8-20). | **UC-15 Sync data from the library internal system**, started by time, F-04, Must (FR-04-09). W0 Table 1 and the W1 source traces of FR-04-09, FR-04-10, FR-04-11 and FR-01-05 name UC-15; AD-UC-15 and SD-UC-15 drawn. The Use Case Diagram shows it since the Mermaid redraw of 23/11/2026 ([use-case-diagram.md](../use-case/use-case-diagram.md), D52). Decided by Chi, 23/11/2026. | W0 Table 1, Table 2 F-04; W1; AD-UC-15; SD-UC-15; screen-list; usage-flow; activity-index |
| D49 | Workbook clean-up of 23/11/2026. | FR-02-15 split in two sentences (book not found: no list; book without reviews: invite the first review), as AD-UC-05 and SD-UC-05 draw it. FR-02-08 FP type EQ → **EI** (it now records data); sizes of FR-02-08, FR-02-23 and FR-04-21 unchanged. W1 column G now holds the real prerequisite of each FR (first L3 row). Decided by Chi, 23/11/2026. | W1 FR-02-15, FR-02-08, column G |
| D50 | FR-04-13 "Deploy automatically" (Must) deploys only when the tests of FR-04-14 (Should) pass. | **FR-04-14 "Run automated tests on every change" raised to Must** (W4 rule R1, effort unchanged). Must: 252.4 person-hours, 68.92 million VND, 49.8% of in-scope effort (under 60%). Must + Should and the full scope do not change. Decided by Chi, 23/11/2026. | W4 FR-04-14; W2_Rollup; README |
| D51 | Workbook or Markdown as the source of FRs and cost? | **Markdown.** From 23/11/2026 the FRs are kept in [w1-function-list.md](../function-list/w1-function-list.md), the scope tables in [w0-scope.md](../function-list/w0-scope.md) and [use-case-diagram.md](../use-case/use-case-diagram.md), and effort, cost and cash flow in [w2-cost.md](../function-list/w2-cost.md). The workbook is frozen at commit [cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/tree/cd61897/%5BDBIZ%202%5D%20GROUP%20H) and is not edited again. Labels W0 … W6 used in other documents now point to these files (map in [README.md](../../README.md#workbook-labels)). AI tools do not read the cost data ([AGENTS.md](../../AGENTS.md)). Decided by Chi, 23/11/2026. The file split is superseded by D110: W0, W1, W2, W4, W5 and W6 are now files of their own. | Supersedes "New or changed FRs are written directly in the workbook" (§ New FRs proposed by ui-conventions) |
| D52 | How should the repository be laid out? | **Everything in `docs/`, file and folder names in lower-case snake_case** (`ad_uc_01.md`, `screen_spec_s_f00_01.md`). Folders: `project_brief/` (CVCA, context diagram, scope, this index), `system_design/` (use cases, sequence diagrams, system architecture), `requirements/` (FR list, cost), `activity_diagram/`, `external_design/`. CVCA, Context and Use Case diagrams redrawn in Mermaid with the changes agreed on 23/11/2026; the PDFs and the workbook stay unchanged in Git history at commit [cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/tree/cd61897/%5BDBIZ%202%5D%20GROUP%20H); the local `archive/` copy is not pushed (.gitignore). IDs inside documents (AD-UC-01, S-F00-01, FR-02-08) do not change. Every file mention is a clickable link. Decided by Chi, 23/11/2026. Folder list superseded by D53. | Whole repository; [README.md](../../README.md) |
| D53 | Folders of `docs/` do not match the teacher's example (LabDesk). Follow it? | **Yes, same folders as [the LabDesk example](https://github.com/chienact-code/dbiz2-labdesk-example/tree/main/docs), names kept in lower-case snake_case (D52):** `project/` (project brief, this index), `context/` (CVCA, context diagram), `use_case/` (use case diagram, sequence diagrams and their index, no subfolder), `architecture/` (system architecture, `adr/`), `activity/` (activity diagrams and index), `function_list/` (scope = W0, FR list = W1/W4/W5 §4, cost), `external_design/` (unchanged). File names are unchanged; every link was rewritten. Old folders `project_brief/`, `system_design/`, `requirements/`, `activity_diagram/` are gone. Decided by Chi, 24/11/2026. Naming superseded by D54; file names inside the folders follow the teacher's map since D105. | Whole repository; [README.md](../../README.md) |
| D54 | File and folder names use underscores (`fr_list.md`); the teacher's example uses hyphens (`function-list/`, `usage-flow.md`). Follow it? | **Yes. Every file and folder name in `docs/` is lower case with words joined by hyphens:** `fr_list.md` → `fr-list.md` (now `w1-function-list.md`, D110), `ad_uc_01.md` → `ad-uc-01.md`, `screen_spec_s_f00_01.md` → `screen-spec-s-f00-01.md`, `external_design/` → `external-design/`, `use_case/` → `use-case/`, `function_list/` → `function-list/`. Names stay lower case (IDs are not upper-cased in file names). IDs inside documents (AD-UC-01, S-F00-01) do not change. Every link was rewritten. Decided by Chi, 24/11/2026. Kept by D105. | Whole repository; [README.md](../../README.md); [AGENTS.md](../../AGENTS.md) |
| D55 | ADR-001 "one web app for Readers and On-site Staff" had no decision row behind it. | **One web app serves both the Reader screens and the Staff screens**; no separate staff application and no native app. Reader and Staff screens keep their own widths (D44, D45) and access rules (FR-04-08). This row is the source of ADR-001. Decided by Chi, 28/11/2026. | [architecture.md](../architecture/architecture.md) §3–4; [ADR-001](../architecture/adr/adr-001-one-web-app.md) |
| D56 | "Internal" and "external" in the architecture: mark functions by who runs them, or data by who owns it? | **By function at run time**, as in the teacher's physical design ("Business, external"): a function that must call a system outside this product while it runs (Library Internal System, the reader's email inbox) is **external**; every other function is **internal**. Sign-in, the daily sync and the OTP email are external. Data ownership stays as ILF / EIF in [w0-scope.md Table 4](../function-list/w0-scope.md#table-4-data-functions). Decided by Chi, 28/11/2026. | [architecture.md](../architecture/architecture.md) §2–3 |
| D57 | The SyR table gave only StR IDs; readers could not see the stakeholder or the feature behind each SyR. | **The From column names the stakeholder next to each StR** (for example "StR-01 (Readers)") **and a Feature column (F-01 … F-04) is added.** The chain StR → SyR → UC → F → FR is written in [README.md](../../README.md), as in the teacher's README. Decided by Chi, 28/11/2026. | [architecture.md](../architecture/architecture.md) §1; [README.md](../../README.md) |
| D58 | StR-22 and StR-23 (automated tests, automated deployment) named "Web developers", the project team itself, as the stakeholder. | **No stakeholder requirement comes from Web developers.** StR-22 and StR-23 are retired (IDs not reused); P-14 keeps only the Readers and On-site Staff need to retry a failed request (StR-24). SyR-13, SyR-14 and architecture §3.2 are removed. Web developers stay in the CVCA value chain (they are paid by the library). FR-04-13 and FR-04-14 do not change and stay in architecture §7. Decided by Chi, 28/11/2026. | [cvca.md](../context/cvca.md) §3–4; [architecture.md](../architecture/architecture.md) §1–3 |
| D59 | Is the existing OPAC an external entity of the architecture? | **No.** The product exchanges no data with the OPAC: readers only enter from links on OPAC pages (D47) and leave to it for online books, and the product records those selections itself (D42). All data comes from the Library Internal System, the only external system it reads. The architecture draws the OPAC as "existing OPAC pages, links only", matching [context-diagram.md](../context/context-diagram.md). Decided by Chi, 28/11/2026. | [architecture.md](../architecture/architecture.md) §3, §6 |

### Requirement changes from these decisions

| FR | Change | Status in GROUP-H_UC_FR_COST.xlsx |
|---|---|---|
| FR-02-23 (new) | WHEN signed-in On-site Staff open QR label printing, the system SHALL list the physical books in the synced catalogue that have not yet had a QR label printed, 20 per page, ordered by each book's primary shelf location (floor, room, shelf code). | In W1 (rows 138–139) and W4 (row 96), 23/11/2026 |
| FR-04-21 (new) | WHEN signed-in On-site Staff choose Sign out, the system SHALL end the staff session and SHALL open the staff sign-in screen; the staff session SHALL remain valid until the staff member signs out. | In W1 (rows 144–145) and W4 (row 99), 23/11/2026 |
| FR-02-08 (changed) | …and WHEN the staff confirm that the sheet was printed («Đã in xong»), the system SHALL record that a label has been printed for each book on the sheet. | Updated in W1 (rows 30–31), 23/11/2026 |
| FR-03-12 (changed) | WHEN a reader selects an access format (Online, Physical, or Both), the system SHALL filter and retrieve matching books and display the results with their corresponding access-format labels, 20 per page with page navigation. WHEN the reader selects another access format, the system SHALL return the results to page 1. | Updated in W1 (rows 56–57), 23/11/2026 (D33) |
| FR-02-24 (new) | IF a signed-in Reader reports a review that they wrote, THEN the system SHALL not save the report and SHALL display that a reader cannot report their own review. | In W1 (rows 140–141) and W4 (row 97), Could, 23/11/2026 (D39); size S for the FE and BE rows accepted by Chi the same day |
| FR-02-25 (new) | WHEN signed-in On-site Staff select physical books that already have a printed label and choose Reprint labels («In lại nhãn»), the system SHALL produce a printable sheet with the existing QR code and the title of each selected book, without generating a new code and without a shelf location, and WHEN the staff confirm that the sheet was printed («Đã in xong»), the system SHALL write the audit entry and SHALL keep those books in the list of labelled books. | In W1 (rows 142–143) and W4 (row 98), Should, 23/11/2026 (D40); size S for the FE and BE rows accepted by Chi the same day |
| FR-02-07 (changed) | …SHALL generate one unique QR code linked to that book title; all physical copies of the title share this code. | Updated in W1, 23/11/2026 (D40) |
| FR-02-08 (changed) | …a printable sheet of QR code labels for the selected books, 24 labels per A4 page, continuing on further A4 pages when more than 24 books are selected… | Updated in W1, 23/11/2026 (D41) |
| FR-03-02 (changed) | WHEN a signed-in library card reader selects an online book in the results of this platform to open it on the OPAC, the system SHALL add that book to the reading history of that reader. | Updated in W1 (name, criterion, work item), 23/11/2026 (D42) |
| FR-03-13 (changed) | WHEN any reader selects an online book in the results of this platform to open it on the OPAC, the system SHALL record the book and the time of the selection without any reader identity. | Updated in W1, 23/11/2026 (D42) |
| FR-02-15 (changed) | IF the requested book does not exist, THEN the system SHALL end the request without displaying a review list and SHALL display that there are no reviews to show. IF the book exists but has no published review, THEN the system SHALL display that the book has no reviews yet and SHALL invite the reader to write the first review. | Updated in W1, 23/11/2026 (D49) |

## Group decisions 03122026

Decisions taken by Chi on 03/12/2026 after the full check of the repository against the teacher's LabDesk example.
They settle the conflicts and unclear flows that check found. D77–D81 answer the logic gaps found by the second check of
the same day (situations that no document covered). D88–D103 come from the review of all screens and modals against
the specs, the diagrams and ui-conventions on the same day. That review (Chi, with Claude) also kept the element
tables of the specs without an FR column: each spec lists its UC and FR IDs in its header and in "Linked
requirements", as the LabDesk spec does.

| ID | Question | Decision | Applies to |
|---|---|---|---|
| D60 | Where do reader and staff accounts come from? FR-04-01, AD-UC-11 and the architecture look the card up at sign-in; the project brief and BR-05 put "reader accounts" in the daily sync, which imports none. | **Looked up live at sign-in** in the Library Internal System (FR-04-01, FR-04-07). The daily sync imports catalogue, shelf placement, floors and rooms, and loan records only. The product still never writes back. Decided by Chi, 03/12/2026. | [project-brief.md](project-brief.md); [w0-scope.md](../function-list/w0-scope.md) BR-05 |
| D61 | Recommendations with no reader data: popular by QR scans or by loans, and what counts as "no data"? AD-UC-09 Q1 and S-F03-07 Q1 said loans; FR-03-19, AD-UC-09 and SD-UC-09 said QR scans. | **Popular = QR scan count** (FR-03-19, FR-02-06). **"No data" = no reading history, no preferences and no chatbot conversation** (FR-03-19). A reader with data but **0 matching titles** gets the whole list from trending books (FR-03-20 "fewer than three" includes zero). Supersedes AD-UC-09 Q1 and S-F03-07 Q1. Decided by Chi, 03/12/2026. | FR-03-19, FR-03-20; [w0-scope.md](../function-list/w0-scope.md) BR-20; AD-UC-09; SD-UC-09; S-F03-07 |
| D62 | Is an online book opened from a chatbot card or a recommendation card logged (D42)? Those cards open the OPAC Book Detail page, which the platform cannot see. | **Only the selection in the format filter results (S-F03-01, «Mở trên OPAC») is logged** (FR-03-02, FR-03-13). Chatbot and recommendation cards log nothing. Refines D42. Decided by Chi, 03/12/2026. | FR-03-02, FR-03-13; AD-UC-03, AD-UC-07, AD-UC-08, AD-UC-09; screen-list |
| D63 | D46 says "the S-F02-02 link is «Xem sách trên OPAC» everywhere", but D37 and every document give the invalid-QR error the link «Về OPAC». | **Invalid QR (book not found): «Về OPAC»** to the OPAC main menu (D37). **Valid QR: «Xem sách trên OPAC»** to that book's OPAC page (D5). D46 is read as covering only the link colour. Decided by Chi, 03/12/2026. | D46; S-F02-02; AD-UC-06; screen-transition |
| D64 | «Huỷ» on sign-in: D1 returns to the starting screen without asking again, but AD-UC-04, 07, 08, 09, 12 and 14 loop back to "Sign in now?". | **The call to Sign in (UC-11) has two exits in each diagram:** [Signed in] → the session check and the pending action (D1); **[Huỷ] → the flow ends, the reader stays on the starting screen**, and M-F00-01 shows again only when the reader repeats the action. Decided by Chi, 03/12/2026. | AD-UC-04, AD-UC-07, AD-UC-08, AD-UC-09, AD-UC-12, AD-UC-14 |
| D65 | Can a signed-out reader see «Sửa» and «Xoá đánh giá» on their own review? The system cannot know the author before sign-in (S-F02-01 SR-002). | **No.** «Sửa» and «Xoá đánh giá» show only to the signed-in author. A signed-out reader sees every review as someone else's review. Decided by Chi, 03/12/2026. | S-F02-01, S-F02-02; AD-UC-04 |
| D66 | How long does a reader session last? No document said, and no reader screen has «Đăng xuất». | **A reader session ends when the reader closes the browser.** There is no reader sign-out button and no time-out. The staff session is unchanged (D7). Decided by Chi, 03/12/2026. | FR-04-01; activity-index (object states); [ADR-003](../architecture/adr/adr-003-staff-session-ends-on-sign-out.md) context |
| D67 | Wireframe and mockup: the teacher keeps one set of images ("Mockup images", drawn as an HTML wireframe). Should Group H keep a separate wireframe set, and may mockups show branding? | **One set, as the teacher: the HTML file of each screen in [screens/src/](../external-design/screens/src/) is the mockup source**, and its exported PNGs are the mockup images. **Mockups show the logo and name of the client, the National Library of Vietnam (wordmark «THƯ VIỆN QUỐC GIA VIỆT NAM», sub-line «Bibliothèque nationale du Viet Nam · National Library of Vietnam»), and real book-cover images.** The wordmark is the OPAC header logo (opac.nlv.gov.vn), saved as [logo-nlv.png](../external-design/screens/img/brand/logo-nlv.png) on 03/12/2026; it is placed on S-F00-01, S-F00-03, S-F02-02 and S-F04-01. The old `wireframes-f00-f02-f04.drawio` is removed (still in Git history). Supersedes UI Q4 (no logo, name or images) and UI Q6 (grey "Cover" blocks). Decided by Chi, 03/12/2026. | [ui-conventions.md](../external-design/ui-conventions.md) §3, §6; every screen |
| D68 | What does a protected screen (S-F03-02, S-F03-03, S-F03-07) show behind M-F00-01 after «Để sau»? | **State "Sign-in required":** the screen keeps its header and title; the body shows MSG-01 and a Primary button «Đăng nhập» that opens M-F00-01 again. No reader data is shown. Decided by Chi, 03/12/2026. | S-F03-02, S-F03-03, S-F03-07; screen-transition |
| D69 | AD-UC-11 ends on a rejected card number and has no exit, while S-F00-01 lets the reader type again and has «Huỷ». | **A rejected card number loops back to the card entry; «Huỷ» on S-F00-01 or S-F00-02 ends the sign-in without a session** (the caller follows D64). Decided by Chi, 03/12/2026. | AD-UC-11; S-F00-01; S-F00-02 |
| D70 | What happens after a failed or partial sync? | **A failed run is retried from the start, up to 3 times (FR-04-11); if all fail, the last successful data stays.** QR generation (FR-02-07) and reading history from loans (FR-03-03) run **only after a fully successful run**. Room codes that do not match (FR-01-05) are written to the sync log; library staff check them by hand (D47(c)); there is no screen. Decided by Chi, 03/12/2026. | FR-04-11, FR-01-05; AD-UC-15; SD-UC-15; AD-UC-07; AD-UC-10 |
| D71 | Is there a limit on wrong staff passwords? | **Not in this product.** Staff accounts belong to the Library Internal System, which owns any lock-out rule. The product only shows the error and lets the staff try again (FR-04-18). Decided by Chi, 03/12/2026. | FR-04-18; AD-UC-10; AD-UC-13; [w0-scope.md](../function-list/w0-scope.md) |
| D72 | 02:00 appears in eight documents but no decision or FR fixed it. | **The daily sync runs at 02:00** (FR-04-09, FR-04-10). Decided by Chi, 03/12/2026. | FR-04-09, FR-04-10; AD-UC-15; SD-UC-15; [ADR-006](../architecture/adr/adr-006-read-only-library-integration-and-daily-sync.md) |
| D73 | Reported-reviews queue: one card per report or per review, and what happens to open reports when the author deletes the review? | **One card per reported review, with the number of reports.** When the author deletes the review, its open reports close and the card leaves the queue. Decided by Chi, 03/12/2026. | FR-02-14, FR-02-04; S-F02-04; AD-UC-13 |
| D74 | S-F03-06: does a network failure show MSG-04 or the AI-unavailable banner? | **Network or server failure: MSG-04 with «Thử lại» (FR-04-20).** The AI-unavailable banner (FR-03-17) only when the AI service itself fails or does not answer within 10 s. Decided by Chi, 03/12/2026. | S-F03-06; AD-UC-08 |
| D75 | AD-UC-12 loops back to a decision that offers «Lưu sách» while the reader is on S-F03-03, which has no Save. | **The loop is split by screen:** saving happens on S-F01-01 and ends with the Toast «Đã lưu sách vào danh sách của bạn.»; viewing and removing happen on S-F03-03. Decided by Chi, 03/12/2026. | AD-UC-12; S-F01-01; S-F03-03 |
| D76 | FR-01-08 is missing from the FR series. | **Never used:** every workbook version from 01/11/2026 numbers FR-01-07 then FR-01-09; the 30/10 version stopped at FR-01-05. The ID is marked "not used" in [w1-function-list.md](../function-list/w1-function-list.md) and is never reused. Checked by Chi, 03/12/2026. | [w1-function-list.md](../function-list/w1-function-list.md) |
| D77 | A reader edits a review that has open reports: do staff judge the old or the new text? Can the author still see or edit a review that was removed? | **The open reports stay open.** The reported-reviews card shows the **current text** and the mark «Đã sửa» (plain text after the posted date) when the review was edited after it was reported; staff judge the current text. **A removed review is hidden from everyone, its author included, and can no longer be edited.** Decided by Chi, 03/12/2026. | FR-02-03, FR-02-13, FR-02-14; S-F02-04; AD-UC-04, AD-UC-13; SD-UC-04, SD-UC-13 |
| D78 | A book disappears from the catalogue in the daily sync (withdrawn by the library): what happens to saved lists, reading history, reviews and its QR code? | **The sync marks the book "no longer in the catalogue" and keeps** its reading-history entries, reviews and saved-list entries. In the saved list the book keeps its title, shows MSG-18 «Sách này không còn trong danh mục của thư viện.» instead of a shelf location, and offers only «Bỏ khỏi danh sách» (new FR-03-26). **Scanning its QR code shows the "book cannot be found" page** (FR-02-16). It leaves the QR label list (FR-02-23 lists only books in the catalogue). Decided by Chi, 03/12/2026. | FR-04-09, FR-02-16, FR-03-26 (new); S-F03-03; AD-UC-12, AD-UC-15, AD-UC-06; SD-UC-12, SD-UC-15 |
| D79 | The card number is found but the card is expired or locked, or no email is declared on it. FR-04-01 only covered "card not found". | **No OTP is sent and the sign-in is rejected with MSG-17** «Thẻ thư viện này hiện chưa dùng được để đăng nhập. Bạn hỏi quầy thông tin ở tầng trệt nhé.» One message for all three reasons, so the screen does not reveal the state of someone's card (new FR-04-22, Must, rule R1). Assumes the reader account read at sign-in carries the card's validity and email (D60). Decided by Chi, 03/12/2026. | FR-04-01, FR-04-22 (new); S-F00-01; AD-UC-11; SD-UC-11 |
| D80 | Shared computers in the library: with D66 a reader who does not close the browser leaves the next person signed in. Add an idle time-out or a reader «Đăng xuất»? | **No. D66 stays as it is:** the reader session ends when the browser closes; no reader sign-out and no time-out. Decided by Chi, 03/12/2026. | D66; FR-04-01 |
| D81 | Does the anonymous read log (FR-03-13) need a privacy notice or a retention period? (open question 5 of the FR list; W5 question 5 in D47) | **No privacy notice**, because the log holds no reader identity (book and time only). **The product deletes no entries; the library applies its own record-keeping policy.** Decided by Chi, 03/12/2026. | FR-03-13; [w0-scope.md](../function-list/w0-scope.md) BR-19; [ADR-006](../architecture/adr/adr-006-read-only-library-integration-and-daily-sync.md) |
| D82 | D79 gives a card that is found but cannot be used its own message, so that message would show that the card number exists, against AD-UC-11 Q4 (one general message for every rejection; S-F00-01 SR-002). | **MSG-17 becomes the one rejection message for every card rejection** (not found, expired, locked or no declared email): «Không thể đăng nhập bằng số thẻ này. Bạn kiểm tra lại số thẻ hoặc hỏi quầy thông tin ở tầng trệt nhé.» It replaces «Không thể đăng nhập. Bạn kiểm tra thông tin rồi thử lại.» on S-F00-01, still never says whether the card exists, and keeps the D79 pointer to the information desk. Supersedes the message part of D79. Applied by Claude while carrying out D79 on 03/12/2026, at Chi's request to apply the decisions. | FR-04-01, FR-04-22; S-F00-01; ui-conventions MSG-17; AD-UC-11 Q4 |
| D83 | A withdrawn book (D78) can appear again in a later import. Does it get a new QR code, and does it go back to the label list? | **It is marked "in the catalogue" again and keeps its QR code and its label-printed status.** No new code is generated: FR-02-07 makes a code only for a title that has never had one, so the labels already on its copies work again. It is back in the «Chưa in nhãn» list only if its label was never printed. Proposed by Claude, chosen by Chi, 03/12/2026. | FR-02-07, FR-04-09; AD-UC-15 `s8`; AD-UC-10 `d5`; [w0-scope.md](../function-list/w0-scope.md) BR-07, BR-21; [ADR-004](../architecture/adr/adr-004-shared-qr-code-per-book-title.md) |
| D84 | D7 gives the staff session no time-out and D60 checks accounts only at sign-in, so a staff member whose role is withdrawn (left the library, moved to another job) keeps the staff page until they sign out. | **The staff account and role are checked again in the Library Internal System each time the staff page opens and before each staff action** (print or reprint labels, «Đã in xong», remove a review, dismiss a report). **If the account or the role is gone, the action is not done, the staff session ends and S-F00-03 opens.** If the internal system does not answer, the action is not done, MSG-04 shows and the session is kept. D7 stands: there is still no time-out. New FR-04-23 (Must). Proposed by Claude, chosen by Chi, 03/12/2026. | FR-04-08, FR-04-23; AD-UC-10, AD-UC-13 `s0`, `d0`, `s1`; SD-UC-10, SD-UC-13; S-F00-03, S-F02-03, S-F02-04, S-F04-01; [w0-scope.md](../function-list/w0-scope.md) BR-03; [ADR-003](../architecture/adr/adr-003-staff-session-ends-on-sign-out.md) |
| D85 | FR-03-08 "Remove a saved book" is Could, but a saved list that can only grow becomes hard to use, and removal is the only action FR-03-26 (Should) offers for a withdrawn book. | **FR-03-08 goes from Could to Should (rule R2).** «Bỏ khỏi danh sách» on S-F03-03 is no longer a Could part of that screen. Decided by Chi, 03/12/2026. | FR-03-08; [w4-priorities.md Priority changes](../function-list/w4-priorities.md#priority-changes); S-F03-03 #6; [screen-list.md](../external-design/screen-list.md) notes |
| D86 | After an author edits a reported review (D77), may a reader who reported the old text report the new text? | **Yes. The duplicate-report rule (FR-02-21) applies only while the review is unchanged since that reader's last report. After an edit the same reader may report it once more**, and the new report joins the open reports of that review on S-F02-04. Proposed by Claude, chosen by Chi, 03/12/2026. | FR-02-21; AD-UC-14 `d2`; SD-UC-14; S-F02-01; [w0-scope.md](../function-list/w0-scope.md) BR-14 |
| D87 | Popular books (FR-03-19, QR scans) and trending books (FR-03-20, loans) are counted from past data, which can include books the library has withdrawn (D78). | **Every recommendation list (personalised, popular and trending) holds only books that are still in the catalogue.** Proposed by Claude, chosen by Chi, 03/12/2026. | FR-03-11, FR-03-19, FR-03-20; AD-UC-09 `s3`, `s4`; SD-UC-09; S-F03-07; [w0-scope.md](../function-list/w0-scope.md) BR-20 |
| D88 | With D65 a signed-out reader sees no «Sửa» or «Xoá đánh giá», so nothing opens M-F00-01 for editing or deleting an own review; the reader must sign in from the OPAC main menu, lands there (D34) and must find the book again. screen-transition and usage-flow draw the shorter path. | **S-F02-01 and S-F02-02 show the Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn» under the review editor to every signed-out reader.** It opens M-F00-01 (MSG-01); after sign-in the reader returns to the same book page (D1) and «Sửa» / «Xoá đánh giá» show on the reader's own review. D65 stands. Proposed by Claude, chosen by Chi, 03/12/2026 (screen review). | D65, D1; FR-02-03, FR-02-04, FR-04-08; S-F02-01, S-F02-02; AD-UC-04, AD-UC-05, AD-UC-06; screen-transition; usage-flow |
| D89 | S-F01-01 shows «Lưu vào danh sách» when the shelf location is unavailable (MSG-06), but AD-UC-01 ends that branch. | **Save stays available:** the book is still a physical book, and S-F03-03 already shows MSG-06 on its row (FR-01-07). AD-UC-01 continues from `s3` to the reader's next choice. Proposed by Claude, chosen by Chi, 03/12/2026. | FR-01-07, FR-03-06; S-F01-01; AD-UC-01 |
| D90 | When an author edits or deletes an own review that staff removed (D77), the system answers "not your review", which is wrong for the author. | **New shared message MSG-19 «Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa.»** (error Banner). FR-02-11 covers the case. Proposed by Claude, chosen by Chi, 03/12/2026. | FR-02-11, FR-02-03, FR-02-04; S-F02-01, S-F02-02; SD-UC-04; ui-conventions MSG-19 |
| D91 | Must every Toast text have its own state image? S-F02-01 / S-F02-02 draw only «Đã đăng đánh giá.». | **No.** A state that shows a new element or layout gets its own image (edit mode, MSG-16, the MSG-19 / not-your-review Banner). Further Toast texts of the same screen are listed in the spec's States table and share the one Toast image. Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §8; S-F02-01, S-F02-02 |
| D92 | Six screens reuse MSG-04 «Không tải được trang…» when sending a form fails, which says the wrong thing. | **New shared message MSG-20 «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.»** (error Banner) for a failed send; «Thử lại» repeats the same send. MSG-04 stays for a failed load. Proposed by Claude, chosen by Chi, 03/12/2026. | FR-04-20; S-F00-01, S-F00-02, S-F00-03, S-F02-01, S-F02-02, S-F02-03, S-F03-02, S-F03-06; ui-conventions MSG-20 |
| D93 | Disabled or validate on press? «In nhãn» stays enabled with no book ticked, «Gửi» on S-F03-06 is disabled while empty, S-F00-02 turns its Primary into a disabled Secondary. | **A Primary button is never disabled only because input is missing: on press the input is checked and the error shows where it belongs** (Inline error, or a Banner for a list, as FR-02-17). A button is disabled only while it is sending («Đang gửi…») or when its action can no longer work (S-F00-02 after 5 wrong codes). Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §3; S-F00-02, S-F02-03, S-F03-06 |
| D94 | Which actions ask for confirmation? Deleting or removing a review has a modal; «Bỏ khỏi danh sách» and «Bỏ qua báo cáo» act at once. | **Confirm only an action that removes content for good or removes another person's content** (Xoá đánh giá, Gỡ đánh giá). **An action that can simply be done again acts at once and shows a Toast** (Bỏ khỏi danh sách, Bỏ qua báo cáo). No undo button; the five modals stay the only modals. Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §3, §4; S-F03-03, S-F02-04 |
| D95 | "Already done" is a Toast on S-F01-01 (already saved) and an error Banner on S-F02-01 (already reported); the kind of Banner for MSG-06, 07, 08 and 18 differs between screens. | **"Already done" is an informational Toast everywhere.** The shared-wording table of ui-conventions §4 gets a column "Kind" that fixes info / warning / error for every message: MSG-06, MSG-07, MSG-08 warning (the shelf details are still useful); MSG-18 info; the other messages keep the component they already use. Proposed by Claude, chosen by Chi, 03/12/2026. | FR-03-24, FR-02-21; S-F01-01, S-F01-02, S-F02-01, S-F03-03; ui-conventions §4 |
| D96 | In a delete or remove modal the first button, the one that gets focus, is the Destructive button, so Enter deletes. | **In M-F02-01-01 and M-F02-04-01 focus starts on «Huỷ».** Every modal closes with Esc (same as «Huỷ» / «Đóng»); Enter in a form field sends the form. Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §5; M-F02-01-01, M-F02-04-01 |
| D97 | ui-conventions and ui-tokens.css disagree on 13 values (header height, modal width, modal title size, Toast offset, number-marker offset, Banner left border, radius, Selection counter colour…). | **The CSS wins where the exported images already use it**, and the text of ui-conventions is corrected (no image is re-exported for this). Radius has two levels: 8px for buttons, inputs, cards, banners, tiles and modals; 4px for small parts (book cover, checkbox, skeleton). Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §3, §6, §8; [ui-tokens.css](../external-design/screens/src/ui-tokens.css) |
| D98 | Labels used on screens but missing from the §1 table: «Lưu sở thích», «Cập nhật tiến độ», «Huỷ» outside a modal, «Chọn tầng», «Đổi hình thức». | **«Lưu sở thích» becomes «Lưu thay đổi»** (one action, one name). **«Cập nhật tiến độ» is added**; **«Huỷ» also leaves an in-place edit** without saving. «Chọn tầng» is the label of a Segmented control, not a button. «Đổi hình thức» is removed from ui-components (no screen uses it). Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §1; S-F03-02; ui-components |
| D99 | No sort order is written for most lists, and the reading history and saved list have no rule for a long list. | **Reviews newest first; reading history most recent date first; saved books most recently saved first; reported-reviews queue oldest report first; format filter results in catalogue order; recommendations by match.** Reading history and saved books show 20 rows, then «Xem thêm» adds 20 more. Proposed by Claude, chosen by Chi, 03/12/2026. | FR-02-02, FR-03-01, FR-03-07, FR-02-14, FR-03-12, FR-03-11; ui-conventions §3 |
| D100 | Smaller gaps of ui-conventions found by the screen review. | **Defaults adopted:** named icon set; review text cut after 4 lines with «Xem thêm», chat bubbles never cut; chatbot question max 500 characters; «Vừa cập nhật» for the first minute, then the date; only the chatbot composer is fixed, the Toast floats above it; changing page scrolls to the top of the list; if the server no longer accepts the reader session while a page is open, the action opens M-F00-01 and keeps what was typed (D66 has no time-out); S-F03-06 after «Để sau» stays as it is and «Gửi» asks again; book titles keep their catalogue capitalisation; new-style accents («Xoá», «Huỷ») everywhere. Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §1–§5 |
| D101 | Printing labels for a full page needs one tick per book, and the list is sorted by shelf location without showing it. | **S-F02-03 adds the Checkbox «Chọn cả trang»** above the list (ticks or unticks the 20 rows of the page shown; ticks on other pages are kept) **and shows each book's primary Shelf location line on its row.** Proposed by Claude, chosen by Chi, 03/12/2026. | FR-02-23, FR-02-08; S-F02-03; AD-UC-10 `a1`, `a12` |
| D102 | A message about one row (MSG-06 or MSG-18 on one saved book in S-F03-03, "no QR code" on one book in S-F02-03) is drawn as a Banner inside the card, but a Banner is a whole-screen message at the top of the content. | **New component "Row notice":** one line, icon + text, inside the row **in place of the Shelf location line**, no box and no background; warning icon and `colour/warning-text` for MSG-06 and "no QR code", info icon and `colour/info-text` for MSG-18. A Banner stays a whole-screen message. Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §3, §4; S-F03-03; S-F02-03 |
| D103 | When a modal opens, the Primary button of the screen behind it stays visible under the dark overlay, so two red buttons are seen at once. | **The one-Primary rule counts only what the user can press.** A Primary button under the modal overlay does not count and is not hidden. Proposed by Claude, chosen by Chi, 03/12/2026. | ui-conventions §3 Rules; M-F00-01, M-F02-03-01 |

### Requirement changes from the decisions of 03/12/2026

The cost owner updates the matching rows of [w2-cost.md](../function-list/w2-cost.md) if effort changes.

| FR | Change | Decision |
|---|---|---|
| FR-01-08 | Marked "not used" in the summary. | D76 |
| FR-02-04 | Adds: the open reports of the deleted review close. | D73 |
| FR-02-14 | One item per reported review, with the number of reports. | D73 |
| FR-03-02, FR-03-13 | "In the results of this platform" → "in the format filter results". | D62 |
| FR-04-01 | Adds: the reader session ends when the reader closes the browser. | D66 |
| FR-04-09, FR-04-10 | "The daily sync time" → "02:00 each day". | D72 |
| FR-04-11 | The retry repeats the whole run; QR generation and history from loans wait for a fully successful run. | D70 |
| FR-04-18 | Adds: no lock-out in this product. | D71 |
| FR-02-03 | Adds: open reports stay open and the review is marked as edited; a removed review cannot be edited. | D77 |
| FR-02-13 | Adds: a removed review is hidden from its author too. | D77 |
| FR-02-14 | Adds: the current text and the mark «Đã sửa». | D77 |
| FR-04-09 | Adds: a book missing from a successful import is marked "no longer in the catalogue"; its history, reviews and saved entries are kept. | D78 |
| FR-02-16 | Adds: a book no longer in the catalogue counts as "not linked to any book". | D78 |
| FR-03-26 (new) | Show a saved book that is no longer in the catalogue. Should (follows FR-03-07). Work items FE + BE. | D78 |
| FR-04-01 | Depends on FR-04-22; the INT work item also reads the card's validity. | D79 |
| FR-04-22 (new) | Reject sign-in with a card that cannot be used (expired, locked or no email). Must (rule R1). Work items FE + BE. | D79 |
| FR-03-13 | Adds: no privacy notice; no deletion by the product. | D81 |
| FR-04-01, FR-04-22 | Every card rejection shows MSG-17, the same message whatever the reason. | D82 |
| FR-02-07 | A code is generated only for a title that has never had one; a book back in the catalogue keeps its code. | D83 |
| FR-04-09 | Adds: a withdrawn book that appears again is marked "in the catalogue" with its QR code and label status kept. | D83 |
| FR-04-08 | Adds: for a staff session the role is checked again on every request. | D84 |
| FR-04-23 (new) | End the staff session when the staff role is withdrawn. Must (rule R1). Work items BE + INT. | D84 |
| FR-03-08 | Priority Could → Should (rule R2), new row in Priority changes. | D85 |
| FR-02-21 | A second report is accepted when the review was edited after the reader's last report. | D86 |
| FR-03-11, FR-03-19, FR-03-20 | Recommend only books still in the catalogue. | D87 |
| FR-02-11 | Adds: an edit or delete of an own review that staff removed is rejected with MSG-19. | D90 |
| FR-04-20 | A failed send shows MSG-20 and keeps what the user typed; MSG-04 stays for a failed load. | D92 |
| FR-02-23 | FE work item adds «Chọn cả trang» and the shelf location on each row. | D101 |

## Group decisions 06122026

Decisions taken by Chi on 06/12/2026, while the repository was brought in line with the teacher's LabDesk example and
the questions still left in the documents were closed. D111–D113 were computed by Claude and chosen by Chi; D115–D118 close the findings of the AI critic run and the screen fixes of the same day.

| ID | Question | Decision | Applies to |
|---|---|---|---|
| D104 | ui-conventions v0.16 §3 Modal placed a modal taller than the frame (the label preview M-F02-03-01) "16px / 32px from the top", while the fix list of 03/12/2026 asked for 32px. Which offset applies? | **32px below the top edge of the viewport, on Reader and Staff widths**; the modal scrolls inside. Replaces the "16px / 32px" wording. Decided by Chi, 06/12/2026. | [ui-conventions.md](../external-design/ui-conventions.md) §3 Modal; M-F02-03-01 ([screen-spec-s-f02-03.md](../external-design/screens/specs/screen-spec-s-f02-03.md) §3.1, [m-f02-03-01-notes.md](../external-design/screens/notes/m-f02-03-01-notes.md)) |
| D105 | The teacher's README ends "Your own repository follows the same map and the same README sections". This repository did not: `scope.md`, `fr-list.md` and `cost.md` instead of W0–W6, `use-case.md` with a separate `sequence-index.md`, `system-architecture.md`, no `ai-log.md` (dropped from the task list on 24/11/2026), and a README of its own design. Follow the map? | **Yes, with three kept differences.** Files follow the teacher's map: W0–W6 in [function-list/](../function-list/), [use-case-diagram.md](../use-case/use-case-diagram.md) with the sequence-diagram index as its section 5, [architecture.md](../architecture/architecture.md), [ai-log.md](ai-log.md); the README has the teacher's eight sections. Kept: **file names stay lower case** (D54, `ad-uc-01.md`, not `AD-UC-01.md`); the screens folder keeps **`specs/`, `notes/`, `src/` and `img/<screen-id>/`**; this decision index is kept, because every document cites its IDs. Decided by Chi, 06/12/2026. | Whole repository; [README.md](../../README.md) §2 and §7; [AGENTS.md](../../AGENTS.md) |
| D106 | [architecture.md](../architecture/architecture.md) §8 leaves the implementation choices open, and the old task list held "choose the technology for DBIZ3". Choose now? | **No. The technology is chosen at the start of DBIZ3** and each choice is recorded there as a decision row or an ADR: programming language and framework; database product; hosting (with the test and deploy tool of FR-04-13, FR-04-14); AI model; how the OTP email is sent without an external email service ([ADR-002](../architecture/adr/adr-002-reader-otp-without-external-email-service.md)); how data is read from the Library Internal System ([ADR-006](../architecture/adr/adr-006-read-only-library-integration-and-daily-sync.md)). The design package does not depend on any of these. Decided by Chi, 06/12/2026. | [architecture.md](../architecture/architecture.md) §7.1, §8; ADR-002; ADR-006; [README.md](../../README.md) §7 |
| D107 | The daily sync (D70, D72) means catalogue and shelf data can be old. How old may it be, and do reader screens say when it was updated? ([architecture.md](../architecture/architecture.md) §7.1 asked for confirmation.) | **Synced data (catalogue, shelf locations) may be up to 24 hours old. Reader screens show no "updated at" time.** Decided by Chi, 06/12/2026. | [architecture.md](../architecture/architecture.md) §7.1; [ADR-006](../architecture/adr/adr-006-read-only-library-integration-and-daily-sync.md); reader screens |
| D108 | Does the staff session need protection beyond the rules already decided? ([architecture.md](../architecture/architecture.md) §7.1 said storage, revocation and further safeguards need team approval.) | **No further protection.** The staff session is covered by D7 (ends only on «Đăng xuất»), D80 (no time-out added) and D84 (account and role checked again before each staff action). How the session is stored and ended is a DBIZ3 detail. Decided by Chi, 06/12/2026. | [architecture.md](../architecture/architecture.md) §7.1; [ADR-003](../architecture/adr/adr-003-staff-session-ends-on-sign-out.md) |
| D109 | Which priorities are in release 1? D43 sized the capacity for Must + Should, but no row said whether the Could use cases (UC-08, UC-09, UC-13, UC-14) are built; S-F04-01 shows «Đánh giá bị báo cáo» only "if the Could feature is built", and AD-UC-01 Q3, AD-UC-02 Q3, AD-UC-04 Q4 and AD-UC-06 Q2 waited "until the release scope is fixed". | **Release 1 = Must + Should.** Could functions are fully designed and are built only if hours remain, in the order **UC-13, UC-14, UC-08, UC-09**. The card «Đánh giá bị báo cáo» on S-F04-01 appears only when UC-13 is built. Decided by Chi, 06/12/2026. | [w4-priorities.md](../function-list/w4-priorities.md); W5; [screen-list.md](../external-design/screen-list.md); S-F04-01; AD-UC-01 Q3, AD-UC-02 Q3, AD-UC-04 Q4, AD-UC-06 Q2 |
| D110 | With D105, what replaces `scope.md`, `fr-list.md` and `cost.md`, and what may AI agents read? The rule of 23/11/2026 (D51) blocked only `cost.md` and the local `docs/archive/` copy of the workbook, but an agent that builds needs the effective priorities (teacher's rule 5). | **W0–W6 replace them:** [w0-scope.md](../function-list/w0-scope.md), [w1-function-list.md](../function-list/w1-function-list.md) (source of truth for FRs), [w2-cost.md](../function-list/w2-cost.md), [w4-priorities.md](../function-list/w4-priorities.md) (source of truth for priorities), [w5-handover.md](../function-list/w5-handover.md), [w6-cash-flow.md](../function-list/w6-cash-flow.md); there is no W3, as in the teacher's set. **AI agents never read `docs/archive/` and do not read W2, W5 and W6 when they build or analyse; W4 may be read.** The only exception is a user who asks for cost, effort, capacity or cash-flow work in so many words. The local archive copy of the workbook was deleted; the workbook stays only in Git history at commit [cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/tree/cd61897/%5BDBIZ%202%5D%20GROUP%20H). Supersedes the file part of D51. Decided by Chi, 06/12/2026. | [function-list/](../function-list/); [AGENTS.md](../../AGENTS.md); [.claude/settings.json](../../.claude/settings.json); [README.md](../../README.md) |
| D111 | After D78, D79, D84 and D85 (03/12/2026) added FR-03-26, FR-04-22, FR-04-23 and raised FR-03-08, Must + Should rose to 374.4 p-h, over the 360 p-h team capacity (D38, D43). What is cut? | **FR-02-22 (post a review anonymously), FR-03-02 (history entry when an online book is opened) and FR-03-04 (mark reading status and progress) are lowered from Should to Could (rule R3).** Must + Should = 353.6 p-h, within 360 p-h. The screens keep these functions; only their priority labels change. Computed by Claude, chosen by Chi, 06/12/2026. | [w4-priorities.md](../function-list/w4-priorities.md) Priority changes; [w1-function-list.md](../function-list/w1-function-list.md) summary; W2, W5, W6; [screen-list.md](../external-design/screen-list.md); S-F02-01, S-F02-02, S-F03-01, S-F03-02 |
| D112 | The six L3 rows added on 03/12/2026 (FR-03-26-FE, FR-03-26-BE, FR-04-22-FE, FR-04-22-BE, FR-04-23-BE, FR-04-23-INT) had no size and their FRs no function-point type, so W2, W5 and W6 still showed the totals of 23/11/2026. The cash-flow sheet of the frozen 23/11 workbook also had three errors: the year-0 net cash flow of the base scenario was typed as -71,462,000 instead of being the investment; the pessimistic heading 51,942,000 was not used by its table; the decision signals were typed instead of computed. | **All six rows are size S; FR-03-26, FR-04-22 and FR-04-23 are FP type NC. W2, W5 and W6 are recomputed, and the three errors are corrected:** year 0 is the investment, the heading is the figure its table uses, and every decision signal is computed from the rule. Computed by Claude, chosen by Chi, 06/12/2026. | [w1-function-list.md](../function-list/w1-function-list.md) FR-03-26, FR-04-22, FR-04-23; W2; W5; W6 |
| D113 | On what basis is the yearly benefit of each priority tier estimated in W6? | **Library-staff time saved, valued at 75,000 VND per hour.** Must: 42,000,000 VND a year (desk questions about shelf locations, 25 a day × 4 min × 300 days = 500 h; QR labels 60 h). Should: 18,000,000 VND a year (10 questions a day × 4 min × 300 days = 200 h; data checks 40 h). Could: 12,000,000 VND a year (chatbot, 8 questions a day × 4 min × 300 days = 160 h). These are team estimates, to be checked with the library after one semester of use. **Result:** the base scenario (Must + Should) has a positive NPV and the signal ACCEPT; the Must-only and full-scope scenarios do not reach ACCEPT (REJECT / REVIEW). Computed by Claude, chosen by Chi, 06/12/2026. | W6; W5 |
| D114 | ui-conventions was to reach v1.0 only after "the final W1/W4 workbook" was verified, but the workbook has been frozen since 23/11/2026. When is v1.0, and when do the "Draft" status lines change? | **ui-conventions reaches v1.0 when every PNG has been re-exported from its HTML source and checked against W1.** Status lines change from "Draft" to "Reviewed by Chi, <date>" only after Chi approves the pull request that brings them; no agent writes "Reviewed" before that. Decided by Chi, 06/12/2026. | [ui-conventions.md](../external-design/ui-conventions.md) version line; status lines of every spec, notes file, activity and sequence diagram and [architecture.md](../architecture/architecture.md) |
| D115 | D61 makes the popular books of UC-09 the books with the most QR scans, but the scan counter FR-02-06 is Could and not in the build order of D109, and W4 said scan counts "only feed analysis and AI training". UC-09 would have no data if it is built alone. | **FR-02-06 is built together with UC-09**, whenever UC-09 is built (last in the D109 order). Its priority stays Could; nothing is added to release 1. Raised by the AI critic and the project-docs review, decided by Chi, 06/12/2026. | [w4-priorities.md](../function-list/w4-priorities.md) FR-02-06 row; [AD-UC-09](../activity/ad-uc-09.md); D61; D109 |
| D116 | AD-UC-11 decision d3 had overlapping guards: a wrong code typed on an expired OTP satisfied both [Incorrect] and [Expired or already used] (found by the AI critic run of 06/12/2026; SD-UC-11 had the same order). Which check comes first? | **The system checks "expired or already used" first, and that attempt is not counted as a wrong attempt.** The guard [Incorrect] becomes [Incorrect, OTP still active]. Proposed by Claude, chosen by Chi, 06/12/2026. | [AD-UC-11](../activity/ad-uc-11.md) d3; [SD-UC-11](../use-case/sd-uc-11.md); S-F00-02; [w1-function-list.md](../function-list/w1-function-list.md) FR-04-17, FR-04-19 |
| D117 | The AI critic run of 06/12/2026 found action text written as button clicks («Choose Print labels», «Select Save», «Choose Sign out», «Select Report on a review») in AD-UC-10, 12, 13, 14, and activity-index.md had no rule on action text. | **Drawing rule: action and decision text uses business verbs; an on-screen label may appear only inside «»; screen IDs and component names appear only in §5 of each activity diagram.** The logged nodes are reworded, and screen-list.md and the sequence diagrams that quote them change in the same commit. Proposed by Claude, chosen by Chi, 06/12/2026. | [activity-index.md](../activity/activity-index.md) drawing rules; AD-UC-10, AD-UC-12, AD-UC-13, AD-UC-14; SD-UC-10, SD-UC-12, SD-UC-13, SD-UC-14; [screen-list.md](../external-design/screen-list.md) |
| D118 | Two gaps found on S-F02-04 while the screen was completed: D92 does not list S-F02-04 among the screens that show MSG-20, though removing or dismissing a review is a send (FR-04-20); and D100 lists S-F02-04 for the 4-line cut with «Xem thêm», though a queue card is a button and the detail panel already shows the whole review. | **S-F02-04 shows MSG-20 when removing a review or dismissing a report fails (D92 extended). On S-F02-04 the queue card shows a one-line snippet ending with «…», and the detail panel shows the whole review; the 4-line cut of D100 applies to S-F02-01 and S-F02-02 only.** Proposed by Claude, chosen by Chi, 06/12/2026. | [screen-spec-s-f02-04.md](../external-design/screens/specs/screen-spec-s-f02-04.md); [ui-conventions.md](../external-design/ui-conventions.md) §2 Cut text and Review text in a list; D92; D100 |

### Requirement changes from the decisions of 06/12/2026

| FR | Change | Decision |
|---|---|---|
| FR-02-22, FR-03-02, FR-03-04 | Effective priority Should → Could (rule R3), new rows in W4 Priority changes. | D111 |
| FR-03-26, FR-04-22, FR-04-23 | FP type NC; their L3 rows (FE, BE, INT) size S. | D112 |
| FR-02-06 | Priority unchanged (Could); built together with UC-09. | D115 |
| FR-04-20 | MSG-20 also on S-F02-04. | D118 |
| FR-04-17, FR-04-19 | Criteria apply to an OTP that is not expired and not used; an expired or used OTP is rejected first and not counted. Wording only, sizes unchanged. | D116 |

# Shared documents

## ui-conventions

Sources: [ui-conventions.md](../external-design/ui-conventions.md) header table "Step 2 decisions" (Q1–Q7), §7 "Open questions" and "Closed on …" lists,
the "Status" column of the §1 modal table, the font and colour notes, and §7 "New FRs proposed by this document".
The consistency review of 19/11/2026 was not repeated row by row (removed from the task list by Chi on 23/11/2026);
the condition for v1.0 is D114.

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| UI Q1 | Interface language | **Vietnamese** — the website is for Vietnamese users; every interface text is Vietnamese with full diacritics; no language switch (no FR asks for one). | 14/11/2026 · group | ui-conventions §1 |
| UI Q2 | Reader frame | 360px, exported 3x (1080px). | 14/11/2026 · group | ui-conventions §6; Reader specs |
| UI Q3 | Staff frame | 1280px, exported 1x. | 14/11/2026 · group | ui-conventions §6; staff specs |
| UI Q4 | Follow the look of the current OPAC? | **Yes: use the colour palette of the current OPAC (opac.nlv.gov.vn).** No logo, library name or OPAC images are copied. **The "no logo, library name or images" part is superseded by [D67](#group-decisions-03122026)** (mockups show the National Library of Vietnam wordmark and real book covers). | 13/11/2026 · group | ui-conventions §6 colours; §3 Floor plan |
| UI Q5 | Fonts | **Two fonts:** Plus Jakarta Sans for titles (D28, 22/11/2026; was SVN-Gilroy, the current OPAC font), Inter for all other text. | 13/11/2026, confirmed 14/11/2026, changed 22/11/2026 (D28) · group | ui-conventions §6 `font/heading`, `font/body`, font notes |
| UI Q6 | Wireframe fidelity | **Superseded by [D67](#group-decisions-03122026).** Was: mid: token colours, real text, grey "Cover" blocks, no images. | 14/11/2026 · group | ui-conventions §3 Book row, §6 intro |
| UI Q7 | Screens narrower or wider than the frame | See D8, D44 and D45 (ui-conventions §6.1: Reader supported from 360px, one column up to 640px; Staff from 1280px, not on smaller screens). | 22/11/2026 · group decision | ui-conventions §5, §6.1; every spec §8 |
| UI Q8 | Library card number format | Exactly 7 digits; may start with 0 (keep leading zeros, store as text); no spaces. | 13/11/2026 · group (ui-conventions v0.3, v0.4) | ui-conventions §2; S-F00-01 |
| UI Q9 | How is the reviewer's name shown? | The reader chooses, per review: the full name exactly as registered on the library card account, or «Bạn đọc ẩn danh» (Checkbox «Đăng ẩn danh», unchecked by default; FR-02-22). | 13/11/2026 · group (ui-conventions v0.4, v0.5) | ui-conventions §2 Reviewer name; S-F02-01, S-F02-02 |
| UI Q10 | The brand colour is red and red also means error: how are they kept apart? | Two separate tokens, `colour/brand-red` #8B0000 (current OPAC colour) and `colour/error-red` #C62828. The Primary button is always a solid brand-red fill with white text and no icon; an error is never a solid fill (light #FDECEA background, red border and text, "!" icon, under the field; the field gets a 2px red border). | 14/11/2026 · group | ui-conventions §6 colour notes; §3 Inline error |
| UI Q11 | OTP code length | 6 digits (FR-04-04 updated in W1 on 14/11/2026). | 14/11/2026 · group | ui-conventions §2; S-F00-02 |
| UI Q12 | Where does MSG-06 send the reader? | The information desk on the ground floor. Same as AD-UC-01 Q2. | 14/11/2026 · group | ui-conventions §4 MSG-06 |
| UI Q13 | Accept the FRs proposed by ui-conventions (FR-02-22 anonymous review, FR-04-19 OTP attempts left, FR-04-20 network or loading error)? | **Accepted**; they are rows 132–137 of W1_FunctionList (FE + BE rows). Their initial priorities (former §7 open question 1, "confirm with the group") are resolved from documents: W4_Prioritization records FR-02-22 Should, FR-04-19 Should, FR-04-20 Must (workbook read 22/11/2026); FR-02-22 was lowered to Could by D111. They were costed in W2 on 23/11/2026. | 19/11/2026 · team; priorities resolved from documents 22/11/2026 | ui-conventions §2, §4 MSG-04; screen-list notes |
| UI Q14 | May a reader report their own review? | No: Report is offered only on other readers' reviews. Same as AD-UC-14 Q2. | 19/11/2026 · team | ui-conventions §3 Review item |
| UI Q15 | Label sheet for M-F02-03-01 (former §7 open question 2) | See D4 | 22/11/2026 · group decision | ui-conventions §3 Label sheet |
| UI Q16 | The §3 rule "one Primary button per screen" had an exception for M-F02-03-01 («In» and «Đã in xong» both Primary). Keep it? | See D17 — no exception; «In» is Primary, «Đã in xong» is Secondary. | 22/11/2026 · group decision | ui-conventions §1 labels, §3 Secondary button, Label sheet, Rules |
| UI Q17 | Exact titles of the modals M-F02-01-01, M-F02-01-02 and M-F02-03-01 (were `[NEEDS CLARIFICATION: confirm exact title in modal notes]`) | Resolved from documents (element 1 of each modal's notes): M-F02-01-01 «Xoá đánh giá?», M-F02-01-02 «Báo cáo đánh giá?», M-F02-03-01 «Xem trước trang nhãn mã QR». M-F02-04-01 keeps «Gỡ đánh giá?», not «Gỡ đánh giá này?» (19/11 review). | 22/11/2026 · resolved from documents | ui-conventions §1 modal table |

### New FRs proposed by ui-conventions (moved from §7)

Accepted by the team on 19/11/2026 and reported as present in [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx), sheet W1_FunctionList, rows 132–137 (FE + BE L3 rows each), per the 19/11 review. All five are in [w1-function-list.md](../function-list/w1-function-list.md).
IDs are the next free numbers in W1 (FR-02-21 and FR-04-18 were the last ones on 14/11/2026).

| FR | Feature | Name | Actor | EARS acceptance criterion | Used in |
|---|---|---|---|---|---|
| FR-02-22 | F-02 | Post a review under the reader's name or anonymously | Library Core System | WHEN a signed-in reader submits or edits a review, the system SHALL let the reader choose to post it anonymously, and SHALL display the reader's full name as registered on the library card account, or "Bạn đọc ẩn danh" when the reader chose to post anonymously. | Section 2 Reviewer name; Checkbox "Đăng ẩn danh" on S-F02-01, S-F02-02; Review item |
| FR-04-19 | F-04 | Show the remaining OTP attempts | Library Core System | IF a reader submits an incorrect OTP and fewer than 5 incorrect attempts have been made for that OTP, THEN the system SHALL display the number of attempts left. | Section 2 OTP attempts left; S-F00-02 |
| FR-04-20 | F-04 | Handle a network or loading error | Library Core System | IF a screen cannot load or save its data because of a network or server error, THEN the system SHALL keep the data already shown, display an error message that the page could not load, and SHALL allow the user to try again. | MSG-04; Banner error on every screen |
| FR-02-23 (in W1 since 23/11/2026) | F-02 | List physical books awaiting a QR label | Library Core System | WHEN signed-in On-site Staff open QR label printing, the system SHALL list the physical books in the synced catalogue that have not yet had a QR label printed, 20 per page, ordered by floor, room and shelf code of each book's primary shelf location returned by the sync. | S-F02-03 list; Pagination; Selected books count |
| FR-04-21 (in W1 since 23/11/2026) | F-04 | Sign out of the staff page | Library Core System | WHEN signed-in On-site Staff choose Sign out, the system SHALL end the staff session and SHALL open the staff sign-in screen. The system SHALL keep the staff session valid until the staff member signs out (no time-out). | Screen header «Đăng xuất» on S-F04-01, S-F02-03, S-F02-04 |

FR-02-23 and FR-04-21 come from Group decision 22/11/2026 (D3, D7). They were added to W1 and W4 on 23/11/2026.
Same decision, changed FR: **FR-02-08** adds "…and WHEN the staff confirm that the sheet was
printed («Đã in xong»), the system SHALL record that a label has been printed for each book on the sheet." (wording
of the follow-up Group decision 22/11/2026, D12; FR-02-23 ordering uses the primary shelf location, D13).
~~New or changed FRs are written directly in the workbook; no separate file is kept for them.~~ Superseded by D51: new or changed FRs are written directly in [w1-function-list.md](../function-list/w1-function-list.md).

## screen-list

Sources: [screen-list.md](../external-design/screen-list.md) "Notes on the table", "Modals and overlays", "What is deliberately not a screen" (decision
narratives and inline group-decision citations).

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| SL-1 | Which new FRs come from the 22/11/2026 decisions, and do they raise screen priorities? | See D3, D7, D12, D13: FR-02-23 (list physical books awaiting a QR label), FR-04-21 (staff sign-out, no staff time-out) and the FR-02-08 change (record on «Đã in xong»). FR-04-21 is Should and does not raise the priority of S-F00-03, S-F02-03, S-F02-04 or S-F04-01 (priority rule L8-14). They are in W1 and W4 since 23/11/2026 and were costed in W2 the same day. | 22/11/2026 · group decision | screen-list "Notes on the table"; S-F02-03, S-F04-01 rows |
| SL-2 | Is modal M-F00-02 "Staff sign-in required" still needed? | No; dropped on 2026-11-08 because staff sign in on S-F00-03 before the staff page opens. See L8-02. | 2026-11-08 · team | screen-list "What is deliberately not a screen" |
| SL-3 | M-F02-03-01: button types, and what happens to the ticks after «Đóng»? | See D17 («In» Primary; «Đã in xong», «Đóng» Secondary) and D18 (ticks kept on S-F02-03 so staff can print again straight away). | 22/11/2026 · group decision | screen-list M-F02-03-01 and S-F02-03 rows |

## screen-transition

Sources: [screen-transition.md](../external-design/screen-transition.md) prose under both diagrams and "Checks before you save" (decision narratives and inline
citations).

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| ST-1 | Where does the reader land after sign-in or «Huỷ», and is the pending action kept? | See L8-01 and D1 (the eight "[OTP accepted]" arrows are one rule; «Huỷ» follows the same return rule and is not drawn). | 2026-11-08 · team; 22/11/2026 · group decision | Reader diagram, sign-in return rule |
| ST-2 | How does the reader leave S-F02-02, and does it have Back? | «Xem sách trên OPAC» to the existing Book Detail (L8-08); no Back (D5). | 2026-11-08 · team; 22/11/2026 · group decision | Reader diagram; check "No dead end" |
| ST-3 | When can the reader go from S-F03-07 to S-F03-02? | Any time through «Sở thích» (D10b), or through «Thiết lập sở thích đọc ngay» when there is no reading data yet. | 22/11/2026 · group decision | Reader diagram; usage-flow path UC-09 to UC-07 |
| ST-4 | How do staff leave the staff screens; is there a session time-out arrow? | «Đăng xuất» on S-F04-01, S-F02-03, S-F02-04 → S-F00-03 (FR-04-21; D7); no time-out, so no "session expired" arrow. | 22/11/2026 · group decision | Staff diagram |
| ST-5 | Why do the usage-flow paths assume joined flows? | The single-use-case flows were joined on 2026-11-09 (L8-22). | 2026-11-09 · team | Check "Usage-flow paths" |

## usage-flow

Sources: [usage-flow.md](../external-design/usage-flow.md) "Note" (Inputs check rows logged as open questions) and prose citing activity-index open
questions.

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| UF-1 | activity-index Inputs check rows 3, 4, 5 and 7 were "logged as open questions" in usage-flow: are they open questions? | No: they were work items in their source documents (Use Case Diagram, sequence diagrams) and do not change the usage flows (the same items as Inputs check 3, 4, 5, 7). All four were closed on 23/11/2026: row 3 by UC-15 (D48), rows 4, 5 and 7 by SD-UC-01 … SD-UC-14. | 22/11/2026 · reclassified under the 22/11 decision-index rule | usage-flow "Note" |
| UF-2 | Keep the flows that had one use case on each path? | Joined into 3 Reader flows and 1 staff flow. See L8-22. | 2026-11-09 · team | usage-flow, all four flows; checks |
| UF-3 | Keep the arrow UC-05 to UC-04 although AD-UC-05 has no branch to UC-04? | Kept: S-F02-01 hosts both use cases. See L8-17; AD-UC-05 v1.2 calls UC-04 since 23/11/2026. | 2026-11-08 · team | usage-flow "Reader: read and review a book" |
| UF-4 | Which use case owns FR-01-03; what does the arrow UC-01 to UC-02 mean? | UC-01; the arrow stands for browsing the map further. See L8-18. | 2026-11-08 · team | usage-flow "Reader: find my way in the library" |
| UF-5 | Which diagram owns the history entry when an online book is opened (FR-03-02)? | UC-07 (`e1`), triggered by AD-UC-03 `s5`. See L8-19. | 2026-11-08 · team | usage-flow "Use cases without a flow" |
| UF-6 | Name and ID of the planned sync use case | **Superseded by D48 (UC-15).** Was: listed without an ID as "Sync data from the library internal system (planned)" until the Integrator gives it an ID and draws its diagram. See L8-20. | 2026-11-08 · team | usage-flow "Use cases without a flow"; screen-list "What is deliberately not a screen" |

# Screens and modals

Cross-review, group review and the final consistency review of the specs and notes were removed from the task list by
Chi on 23/11/2026. The status lines of the specs and notes stay "Draft" until D114 is met.

## S-F00-01

Sources: [screen-spec-s-f00-01.md](../external-design/screens/specs/screen-spec-s-f00-01.md) §9; [s-f00-01-notes.md](../external-design/screens/notes/s-f00-01-notes.md) "Open questions".

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F00-01 Q-Cancel | On «Huỷ», should the sign-in origin keep or drop the pending action? | See D1 | 22/11/2026 · group decision | S-F00-01 §3.1, §5 #3 and #5, SR-004; S-F00-02; M-F00-01 |
| S-F00-01 notes Q-Format | What format does the library card number have? | Exactly seven digits, kept as text so a leading zero is not lost (ui-conventions §2). | 13/11/2026 (ui-conventions v0.3) · team | S-F00-01 #2, SR-001 |

## M-F00-01

Sources: [m-f00-01-notes.md](../external-design/screens/notes/m-f00-01-notes.md) "Open questions" (the modal's spec is [screen-spec-s-f00-01.md](../external-design/screens/specs/screen-spec-s-f00-01.md) §3.1).

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| M-F00-01 notes Q-Shared | Do all entry screens use the same sign-in prompt? | Yes: one shared modal M-F00-01 on all seven entry screens (S-F01-01, S-F02-01, S-F02-02, S-F03-02, S-F03-03, S-F03-06, S-F03-07); see L8-01 (activity index). Pending action kept after «Huỷ» and continued after OTP: see D1. | 08/11/2026 · team; 22/11/2026 · group decision (D1) | M-F00-01; S-F00-01 §3.1 |

## S-F00-02

Sources: [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md) §9; [s-f00-02-notes.md](../external-design/screens/notes/s-f00-02-notes.md) "Open questions".

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F00-02 Q-Email | Mask the email address on the OTP screen? | See D2 (no masking). Wording «Mã đã được gửi tới <email>.»: see D15. | 22/11/2026 · group decision | S-F00-02 #13, §4 Default, SR-006 |
| S-F00-02 Q-Cancel | On «Huỷ», how is the pending action restored without a valid session? | See D1 | 22/11/2026 · group decision | S-F00-02 §1, §5 #5, SR-005, SR-006 |
| S-F00-02 notes Q1 | Should the form display a masked email address? | See D2 | 22/11/2026 · group decision | S-F00-02 notes #13 |
| S-F00-02 notes Q2 | On «Huỷ», how does the origin restore a protected action without a valid session? | See D1 | 22/11/2026 · group decision | S-F00-02 notes Actions |
| S-F00-02 notes Q-Attempts | Show the number of attempts left? | Yes, 4 to 1 (ui-conventions §2; FR-04-19). | 14/11/2026 (ui-conventions v0.6) · team | S-F00-02 #8, SR-002 |

## S-F00-03

Sources: [screen-spec-s-f00-03.md](../external-design/screens/specs/screen-spec-s-f00-03.md) header, §2, §9, "Review handoff"; [s-f00-03-notes.md](../external-design/screens/notes/s-f00-03-notes.md) "Open questions".

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F00-03 Q1 | Is a separate HTML export required besides the Draw.io source? | **Resolved from documents:** no. `huong-dan/screen-spec-chung.md` §4.1 accepts the wireframe source as HTML, `.drawio` or a Figma link; the source was `wireframes-f00-f02-f04.drawio`. **Superseded by D29 and D67:** the source is [s-f00-03.html](../external-design/screens/src/s-f00-03.html); the draw.io file was removed 03/12/2026. | 22/11/2026 · resolved from documents (also the screen-spec review of 22/11/2026, §3) | S-F00-03 header "Wireframe source" |
| S-F00-03 Q5 | The form sat against the left edge of the 1280px frame | See D29: centred Sign-in card; source now [s-f00-03.html](../external-design/screens/src/s-f00-03.html) (replaces the S-F00-03 page of `wireframes-f00-f02-f04.drawio`, removed 03/12/2026, D67); all 9 PNGs re-exported. | 22/11/2026 · group decision (D29) | S-F00-03 header, §2, §3 #1, notes |
| S-F00-03 Q2 | Which Default / Loading / Error PNG exports exist, and are they re-exported at 1280px? | **Resolved from documents:** `screens/img/` holds [s-f00-03.png](../external-design/screens/img/s-f00-03/s-f00-03.png), -loading, -error, -error-2, each with a -numbered copy, all 1280 × 900 px (checked 22/11/2026). Colour tokens checked on 23/11/2026: [s-f00-03.html](../external-design/screens/src/s-f00-03.html) uses only [ui-tokens.css](../external-design/screens/src/ui-tokens.css) colours, and the images are exported from it. | 22/11/2026 · resolved from the image files | S-F00-03 §2 |
| S-F00-03 Q3 | Correct the Draw.io colours to v0.8 tokens and verify the 1280px width (the §7 review had flagged 1693px). | **Resolved from documents (width):** all exports are now 1280px. Colour tokens: see S-F00-03 Q2. | 22/11/2026 · resolved from the image files | S-F00-03 §2 |
| S-F00-03 Q4 | Staff layout below the 1280px design frame? | See D45 (supersedes D8): not supported below 1280px. | 22/11/2026 · group decision | S-F00-03 §8 |
| S-F00-03 notes Q-Rejection | Do a wrong account and an account without the staff role show different messages? | No: one generic rejection for both (FR-04-18); see L8-03 (activity index). | 08/11/2026 · team | S-F00-03 #6, §4 Error, SR-003 |

## S-F01-01

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F01-01 Q1 | Is «Đã lưu sách vào danh sách của bạn.» the approved success Toast wording for FR-03-06? | **Yes.** The screen owner writes the screen's own wording following the ui-conventions §4 patterns; the text follows the Success pattern "what is done" (like «Đã đăng đánh giá.»). The wording was checked on 23/11/2026 when the images were re-exported. | 22/11/2026 · Resolved from documents (ui-conventions §4 "Patterns" and Success row) | S-F01-01 §3 #8, §4 Success; notes #10 |
| S-F01-01 Q2 | Should the already-saved feedback (FR-03-24) stay an informational Toast? | **Yes.** ui-conventions §4 "Already done" gives exactly «Sách này đã có trong danh sách của bạn.» (FR-03-24); §3 Toast has an informational state. | 22/11/2026 · Resolved from documents (ui-conventions §3 Toast, §4) | S-F01-01 §3, §4 Message — already saved |
| S-F01-01 Q3 | Multiple physical copies: grouped, or one shelf-location line each? | **One Shelf location line per physical copy**, the primary shelf location from the sync listed first: see D27. | 22/11/2026 · Resolved from documents (AD-UC-01 Q1, decided 04/11/2026; ui-conventions §2 Shelf location; FR-01-01); order: D27 | S-F01-01 §3 #3, SR-001 |
| S-F01-01 Q4 | Are the final numbered and state exports separate 1080px images that comply with v0.8? | **Size: yes** — every default, state and numbered PNG of S-F01-01 is a separate file 1080px wide (checked 22/11/2026). Re-exported on 23/11/2026 from [s-f01-01.html](../external-design/screens/src/s-f01-01.html); the final check of every image is the condition of D114. | 22/11/2026 · Resolved from files ([screens/img/s-f01-01/](../external-design/screens/img/s-f01-01/)) | S-F01-01 §2, checklist |
| S-F01-01 Q5 | Committed wireframe source path under `screens/src/`? | **Source committed on 23/11/2026:** [s-f01-01.html](../external-design/screens/src/s-f01-01.html), named in the spec header (D67: the HTML file is the mockup source). | 22/11/2026 · Resolved from files (`screens/src/` listing) | S-F01-01 header "Wireframe source" |
| S-F01-01 notes Q1 | UI Conventions §3 names no standalone "Book title" component. | Use **Section title** ("heading for a group of content, including book sections", used on S-F01-01). Notes #2 component changed from "Heading / text" to Section title; spec §3 #2 already used it. | 22/11/2026 · Resolved from documents (ui-conventions §3 Section title) | notes #2; spec §3 #2 |
| S-F01-01 notes Q2 | Exact wording of the successful-save Toast. | Same as S-F01-01 Q1. | 22/11/2026 · Resolved from documents | notes #10 |
| S-F01-01 notes Q3 | Must the second copy's floor, room and shelf codes be confirmed against synced data? | **No confirmation needed.** The screen shows the synced shelf location of each copy (FR-01-01; data source in spec §3 #3); the wireframe values are examples (ui-conventions Q6: mid-fidelity wireframes with example text). | 22/11/2026 · Resolved from documents (FR-01-01; ui-conventions Q6) | notes #5; spec §8 |
| D27 (S-F01-01) | AD-UC-01 Q1 (one line per copy) vs D13 (primary shelf location) on S-F01-01 | See D27 | 22/11/2026 · group decision (D27) | S-F01-01 §3 #3, §4 Default, SR-001; notes #4, Default; ui-conventions §2 Shelf location |

## S-F01-02

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F01-02 Q1 | The numbered image has no marker 2 for the title: update the image, or keep the title inside element 1? | **Already fixed in the image:** the current [s-f01-02-numbered.png](../external-design/screens/img/s-f01-02/s-f01-02-numbered.png) shows marker 1 on Back and marker 2 on the title. Spec §3 rows 1 (Back button) and 2 (Screen title) now match the notes. | 22/11/2026 · Resolved from files ([s-f01-02-numbered.png](../external-design/screens/img/s-f01-02/s-f01-02-numbered.png)) | S-F01-02 §3 #1, #2; checklist |
| S-F01-02 Q2 | Exact floor inventory and complete room-code inventory from synced data? | **Not needed for the spec.** Floors, rooms and room codes are read from the synced floor and room data when the map opens (FR-01-02; room codes are those of the Library Internal System, AD-UC-02 business rules / FR-01-04). Wireframe values (Tầng 1–3, R-201–R-204) are examples. | 22/11/2026 · Resolved from documents (FR-01-02; AD-UC-02 §1) | S-F01-02 §8, SR-001, SR-010; notes #4 |
| S-F01-02 Q3 | Floor-plan geometry / data source? | **Block plan, one tile per room, no real library drawing**, built from the synced floor and room data. | 22/11/2026 · Resolved from documents (ui-conventions §3 Floor plan and Room tile, Q4; FR-01-02) | S-F01-02 §3 #4, §8 |
| S-F01-02 Q4 | Are all state images exported separately at 1080px and compliant with v0.8? | **Size: yes** — every default, state and numbered PNG of S-F01-02 is a separate file 1080px wide (checked 22/11/2026). Re-exported on 23/11/2026 from [s-f01-02.html](../external-design/screens/src/s-f01-02.html); the final check of every image is the condition of D114. | 22/11/2026 · Resolved from files ([screens/img/s-f01-02/](../external-design/screens/img/s-f01-02/)) | S-F01-02 §2, checklist |
| S-F01-02 Q5 | Committed wireframe source path under `screens/src/`? | **Source committed on 23/11/2026:** [s-f01-02.html](../external-design/screens/src/s-f01-02.html), named in the spec header. | 22/11/2026 · Resolved from files | S-F01-02 header |
| S-F01-02 notes Q2 | Confirm the complete synced floor and room-code inventory. | Same as S-F01-02 Q2. | 22/11/2026 · Resolved from documents | notes #4 |
| S-F01-02 §3 #5 label | The spec used the English label "Your book is here" for the book's room. | **«Sách của bạn ở đây»**, as in ui-conventions §3 Room tile and §5, and in the S-F01-02 notes #5. Corrected in spec §3 #5, §4 Success, SR-008. | 22/11/2026 · Resolved from documents (ui-conventions §3, §5) | S-F01-02 §3 #5, §4, SR-008 |
| S-F01-02 notes Q1 | MSG-07 says shelf details remain "above", but a reader who opens the map from the OPAC menu has none. | See D23 | 22/11/2026 · group decision (D23) | S-F01-02 §3 #7, §4 Error, §5 #4, SR-006, §7 FR-01-10; notes #7, States, Actions; ui-conventions §4 MSG-12 |

## S-F02-01

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F02-01 Q1 | May a reader report their own review? | See AD-UC-14 Q2: **No.** «Báo cáo đánh giá» only on other readers' reviews; own reviews show «Sửa» and «Xoá đánh giá». | 19/11/2026 · team (AD-UC-14 Q2) | S-F02-01 SR-002, §3 #7–#8; M-F02-01-02 |
| S-F02-01 Q3 | Does «Xem thêm đánh giá» (#9) append the next 10 reviews or replace the page? | **Append** below the list; the button hides when no published reviews remain. The product has two separate components: Load more button (reviews, S-F02-01/S-F02-02) and Pagination («Trang trước» / «Trang sau», replaces the page, S-F02-03/S-F03-01). D6 makes S-F02-02 behave the same, and S-F02-02 #10 appends. | 22/11/2026 · Resolved from documents (ui-conventions §3 Load more button vs Pagination; D6; FR-02-02) | S-F02-01 §3 #9, §5 row 10; notes #9 |
| S-F02-01 Q6 | Confirm modal titles «Xoá đánh giá?» (M-F02-01-01), «Báo cáo đánh giá?» (M-F02-01-02) and the cancel label «Huỷ». | **Confirmed.** ui-conventions §1 makes the modal notes the source of truth for modal titles, and the notes give these titles; «Huỷ» is the standard "Cancel (in a modal)" label. Listed as answered (ui-conventions §1) in the review of 22/11/2026. The ui-conventions §1 modal table was filled with these titles on 23/11/2026. | 22/11/2026 · Resolved from documents (ui-conventions §1; M-F02-01-01 / M-F02-01-02 notes) | S-F02-01 §3.1, §3.2; ui-conventions §1 |
| S-F02-01 SR-004 | When is «Xem thêm đánh giá» shown? | See D6 (shown whenever more published reviews remain, not "more than 10 remain"). | 22/11/2026 · group decision (D6) | S-F02-01 SR-004, §3 #9; notes #9 |
| S-F02-01 notes Q1 | May a reader report their own review? | Same as S-F02-01 Q1 (see AD-UC-14 Q2). | 19/11/2026 · team (AD-UC-14 Q2) | notes #8 |
| S-F02-01 notes Q3 | Append or replace? | Same as S-F02-01 Q3. | 22/11/2026 · Resolved from documents | notes #9 |
| S-F02-01 Q4 | Is Book row approved for #2 Book context (ui-conventions §3 did not list S-F02-01)? | See D21 | 22/11/2026 · group decision (D21) | S-F02-01 §3 #2; ui-conventions §3 Book row |
| S-F02-01 Q5 | Should M-F02-01-01 and M-F02-01-02 quote the selected review text? | See D22 | 22/11/2026 · group decision (D22) | S-F02-01 §3.1 #1, §3.2 #1 |
| S-F02-01 notes Q4 | Is Book row approved as the book-context block? | See D21 | 22/11/2026 · group decision (D21) | notes #2 |
| S-F02-01 Q2 | Destination URL of the review-guideline link (#5 «Xem quy định viết đánh giá của thư viện»)? | See D20: the link is removed; #5 is now the hint line MSG-14 under the review field. | 22/11/2026 · group decision (D20) | S-F02-01 §3 #5, §5 (link row removed) |
| S-F02-01 notes Q2 | Destination URL of the library review guideline? | See D20 (same as S-F02-01 Q2). | 22/11/2026 · group decision (D20) | notes #5 |

## M-F02-01-01

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| M-F02-01-01 notes Q2 | Cancel label «Huỷ» (UI conventions) or "Keep review" (assignment guide)? | **«Huỷ».** ui-conventions §1 standard label "Cancel (in a modal) = Huỷ"; ui-conventions is the file every notes file follows. The guide file that said "Keep review" was removed on 23/11/2026. | 22/11/2026 · Resolved from documents (ui-conventions §1; S-F02-01 Q6) | M-F02-01-01 #3; S-F02-01 §3.1 #3 |
| M-F02-01-01 notes Q1 | Does the modal need to identify the selected review text? | See D22 | 22/11/2026 · group decision (D22) | M-F02-01-01 #1 |

## M-F02-01-02

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| M-F02-01-02 notes Q2 | May a reader report their own review? | See AD-UC-14 Q2: **No**; the modal opens only from «Báo cáo đánh giá» on another reader's review. | 19/11/2026 · team (AD-UC-14 Q2) | M-F02-01-02 |
| M-F02-01-02 notes Q1 | Should the confirmation body quote the selected review? | See D22 | 22/11/2026 · group decision (D22) | M-F02-01-02 #1 |

## S-F02-02

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F02-02 Q1 | What does Back do when the page is opened by scanning the QR code? | See D5 (no Back button in any state; exit by the OPAC Text link). | 22/11/2026 · group decision (D5) | S-F02-02 §1, §3 #1, SR-008; notes #1 |
| S-F02-02 Q2 | Does S-F02-02 have «Xem thêm đánh giá»? | See D6 (yes, same as S-F02-01, 10 per page, shown while more published reviews remain). | 22/11/2026 · group decision (D6) | S-F02-02 §3 #10, §5 row 1, SR-009; notes #10 |
| S-F02-02 Q3 | May S-F02-02 show «Báo cáo đánh giá» on other readers' reviews? | **No.** Report (UC-14) only on S-F02-01, because AD-UC-06 has no Report call. | 08/11/2026 · team (L8-07) | S-F02-02 SR-001, §3 #8–#9 |
| S-F02-02 notes Q1 | Back action when opened from the QR scan. | See D5. | 22/11/2026 · group decision (D5) | notes #1 |
| S-F02-02 notes Q2 | AD-UC-06 says "same review panel as S-F02-01"; confirm Report stays absent. | **Absent.** Same as S-F02-02 Q3. | 22/11/2026 · Resolved from documents (L8-07; AD-UC-06) | notes #8–#9 |
| S-F02-02 notes Q4 | Next-page navigation for reviews? | See D6. | 22/11/2026 · group decision (D6) | notes #10 |
| S-F02-02 §2 numbering | Why are elements numbered #1–#10 / #11–#15? | Numbered image re-exported 22/11/2026 after D5 (Back removed) and D6 (Load more added). | 22/11/2026 · group decision (D5, D6) | S-F02-02 §2 |
| S-F02-02 Q5 | Is Book row approved for #2 Book information (ui-conventions §3 did not list S-F02-02)? | See D21 | 22/11/2026 · group decision (D21) | S-F02-02 §3 #2; ui-conventions §3 Book row |
| S-F02-02 notes Q5 | Is Book row approved as the QR book-information block? | See D21 | 22/11/2026 · group decision (D21) | notes #2 |
| S-F02-02 Q4 | Destination URL of the review-guideline link (#6 «Xem quy định viết đánh giá của thư viện»)? | See D20: the link is removed; #6 is now the hint line MSG-14 under the review field. | 22/11/2026 · group decision (D20) | S-F02-02 §3 #6, §5 (link row removed) |
| S-F02-02 notes Q3 | URL for «quy định viết đánh giá» not supplied. | See D20 (same as S-F02-02 Q4). | 22/11/2026 · group decision (D20) | notes #6 |

## S-F02-03

Sources: [screen-spec-s-f02-03.md](../external-design/screens/specs/screen-spec-s-f02-03.md) §1, §3, §5–§7, §9; [s-f02-03-notes.md](../external-design/screens/notes/s-f02-03-notes.md) "Open questions" and "Decision update" paragraphs.

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F02-03 Q3 | How do staff find the physical books to select? | See D3, D3c, D3d, D12, D13. (Earlier answer, 21/11/2026: "newly synced physical books, newest first, with pagination" — superseded.) | 22/11/2026 · group decision | S-F02-03 §1, #4, §4, SR-006; FR-02-23 |
| S-F02-03 Q4 | What is on each QR label and how many labels per A4 sheet? | See D4. (Earlier answer, 21/11/2026: QR + title + shelf location, 2 × 5 — superseded.) | 22/11/2026 · group decision | M-F02-03-01 #2, SR-007 |
| S-F02-03 Q-Selection | Must ticks carry across pages? | See D3b | 22/11/2026 · group decision | S-F02-03 #3, #13, §5 #2–#3, SR-010 |
| S-F02-03 Q-SignOut | Do staff need a sign-out action, and when does the staff session end? | See D7 | 22/11/2026 · group decision | S-F02-03 #14, §5 #9, SR-011 |
| S-F02-03 Q-Printed | When is a book recorded as label-printed? | See D12 (button type: see D17) | 22/11/2026 · group decision | S-F02-03 §1, §5 #4, #10, SR-005, SR-012; FR-02-08 |
| S-F02-03 Q-Shelf | Which location is used for a title whose copies sit on several shelves? | See D13 | 22/11/2026 · group decision | S-F02-03 #4, SR-006, SR-007 |
| S-F02-03 Q-Wording | Empty-state wording (#11) and the «Đã chọn <n> sách» component | See D15 (wording), D16 (Selection counter) | 22/11/2026 · group decision | S-F02-03 #11, #13 |
| S-F02-03 notes Q1 | Q3: How should staff find physical books to select? | See D3, D12 | 22/11/2026 · group decision | S-F02-03 notes #4 |
| S-F02-03 notes Q2 | Should checked books carry over when staff change pages? | See D3b | 22/11/2026 · group decision | S-F02-03 notes #13 |

## M-F02-03-01

Sources: [m-f02-03-01-notes.md](../external-design/screens/notes/m-f02-03-01-notes.md) "Open questions" and "Decision update"; [screen-spec-s-f02-03.md](../external-design/screens/specs/screen-spec-s-f02-03.md) §3.1, §4, §5, §6.

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| M-F02-03-01 notes Q1 | Q4: Which fields besides the QR code go on the label? | See D4 (QR left; title max 2 lines; «Tầng n · Phòng code · Kệ code»; «Quét để xem thông tin và đánh giá»). Superseded the drawn default "QR, title and shelf location". | 22/11/2026 · group decision | M-F02-03-01 #2 |
| M-F02-03-01 notes Q2 | Q4: How many labels per A4 page? | See D4 | 22/11/2026 · group decision | M-F02-03-01 #2, SR-007 |
| M-F02-03-01 notes Q3 | When is a book recorded as label-printed? | See D12 | 22/11/2026 · group decision | M-F02-03-01 #6 |
| M-F02-03-01 notes Q4 | Which shelf location goes on the label when copies sit on several shelves? | See D13 | 22/11/2026 · group decision | M-F02-03-01 #2 |
| M-F02-03-01 Q-Button | Which button is Primary in the preview: «In» or «Đã in xong»? | See D17 («In» Primary; «Đã in xong» Secondary; no exception to one Primary per screen) | 22/11/2026 · group decision | S-F02-03 §3.1 #6, SR-008; M-F02-03-01 notes #6 |
| M-F02-03-01 Q-Ticks | Are ticks kept after «Đóng»? | See D18 | 22/11/2026 · group decision | S-F02-03 §4 modal "Closed without confirming", §5 #8, SR-012; M-F02-03-01 notes #4 |

## S-F02-04

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F02-04 Q1 | Is the two-column layout (open-report queue left, selected review right, at 1280px) approved? | See D45 (staff screens are supported from 1280px, so the two columns never stack; was D8, from 1024px). | 22/11/2026 · group decision (D8) | S-F02-04 §3 #2–#3, §8 |
| S-F02-04 Q2 | Should S-F02-04 show a report-reason field? | **No.** The reader gives no reason when reporting, so there is nothing to show. Listed as answered in the review of 22/11/2026. | 22/11/2026 · Resolved from documents (AD-UC-14 Q1; L8-10; FR-02-09) | S-F02-04 §3 #3 |
| S-F02-04 Q3 (Toasts) | Separate Toasts for Remove and Dismiss? | **Yes:** «Đã gỡ đánh giá.» (FR-02-10) and «Đã bỏ qua báo cáo.» (FR-02-20) — two different actions, each Toast says what was done. The modal-quote part of Q3: see S-F02-04 Q3 (D22). | 22/11/2026 · Resolved from documents (screen-spec guide §3; ui-conventions §1, §4 Success; review of 22/11/2026) | S-F02-04 §3 #9, SR-005 |
| S-F02-04 #11 / SR-007 / FR-04-21 | Staff sign-out and session time-out. | See D7 («Đăng xuất» in the header in every state; session ends only on sign-out → S-F00-03; new FR-04-21). | 22/11/2026 · group decision (D7) | S-F02-04 §1, §3 #11, §5 row 8, SR-007, §7 FR-04-21; notes #11 |
| S-F02-04 notes Q1 | Is a two-column queue plus detail view acceptable? | Yes, at 1280px; see D45 (supersedes D8). Same as S-F02-04 Q1. | 22/11/2026 · group decision (D8) | notes #2–#3 |
| S-F02-04 notes Q2 | Separate success message for Dismiss vs Remove? | Same as S-F02-04 Q3 (Toasts). | 22/11/2026 · Resolved from documents | notes #9 |
| S-F02-04 notes Q3 | Staff-approved display field for report reason? | Same as S-F02-04 Q2. | 22/11/2026 · Resolved from documents | notes #3 |
| S-F02-04 Q3 | Should M-F02-04-01 quote the selected review text? | See D22 | 22/11/2026 · group decision (D22) | S-F02-04 §3.1 #1 |

## M-F02-04-01

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| M-F02-04-01 Default (D7) | Why is «Đăng xuất» visible behind the modal? | See D7 (staff header «Đăng xuất» in every state of S-F02-04). | 22/11/2026 · group decision (D7) | notes, States drawn: Default |
| M-F02-04-01 notes Q1 | Should the modal include the selected review text or only the action consequence? | See D22 | 22/11/2026 · group decision (D22) | M-F02-04-01 #1 |

## S-F03-01

Sources: [screen-spec-s-f03-01.md](../external-design/screens/specs/screen-spec-s-f03-01.md) header, §2, §3, §4, §9, checklist, "Review handoff"; [s-f03-01-notes.md](../external-design/screens/notes/s-f03-01-notes.md) "Open questions". Q1 (the initial selection, numbered Q5 in `screen-spec-chung.md`): see D19.

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F03-01 Q2 | Final wording of the no-results message? | **Resolved from documents:** «Không tìm thấy sách. Hãy chọn hình thức khác.» — identical in [ui-conventions.md](../external-design/ui-conventions.md) §4 (No results, FR-03-23) and the wireframe notes #7. | 22/11/2026 · resolved from documents | S-F03-01 #5, §4 Empty |
| S-F03-01 Q3 | Trigger and content of the error state; does FR-04-20 apply? | **Resolved from documents:** a network/load failure shows the MSG-04 Banner with «Thử lại», keeping the selected format and data shown (the wireframe notes #8, #9 and Error row; [screen-list.md](../external-design/screen-list.md) lists S-F03-01 under FR-04-20). Added #8, #9, §5 #11, SR-013 and FR-04-20 in §7. | 22/11/2026 · resolved from documents | S-F03-01 #8, #9, §4 Error, §5 #11, SR-013, §7 |
| S-F03-01 Q4 | Exact W0 Table 4 field names for title, author, cover and access format? | **Resolved from documents:** W0 Table 4 names only the data group "Book catalogue" (titles, authors, access formats); `Book catalogue › title / author / access format` is the level used by all specs. The cover was a grey placeholder with no data (UI Q6); since D67 mockups show real book covers. | 22/11/2026 · resolved from documents (also the review of 22/11/2026) | S-F03-01 #4 |
| S-F03-01 Q5 | Has [s-f03-01-success.png](../external-design/screens/img/s-f03-01/s-f03-01-success.png) been uploaded? | **Resolved from documents:** yes, [s-f03-01-success.png](../external-design/screens/img/s-f03-01/s-f03-01-success.png) exists (1080 px wide). | 22/11/2026 · resolved from the image files | S-F03-01 §2 |
| S-F03-01 Q6 | Do the notes carry the metadata `Reader · 360px · v0.8 · <author>`? | **Resolved from documents:** yes, [s-f03-01-notes.md](../external-design/screens/notes/s-f03-01-notes.md) line 3. | 22/11/2026 · resolved from documents | S-F03-01 notes |
| S-F03-01 Q7 | Where is the source of the wireframe? | **Resolved from documents (fact):** there is no S-F03-01 source in `screens/src/`; the state images are cropped from [s-f03-01-states.png](../external-design/screens/img/s-f03-01/s-f03-01-states.png). **Source committed on 23/11/2026:** [s-f03-01.html](../external-design/screens/src/s-f03-01.html), named in the spec header. | 22/11/2026 · resolved from the files | S-F03-01 header "Wireframe source" |
| S-F03-01 Q8 | With «Cả hai», how is a book with both formats labelled? (notes Q2) | See D9 | 22/11/2026 · group decision | S-F03-01 #4, SR-004 |
| S-F03-01 Q9 | Pagination or «Xem thêm» for a long list? (notes Q3) | See D9 | 22/11/2026 · group decision | S-F03-01 #10, §5 #10, SR-011 |
| S-F03-01 Q10 | What happens to the page when the reader changes the access format? | See D14 | 22/11/2026 · group decision | S-F03-01 §5 #2, #7, SR-012 |
| S-F03-01 notes Q2 | How should a book with both formats be labelled? | See D9 | 22/11/2026 · group decision | S-F03-01 notes #6 |
| S-F03-01 notes Q3 | Pagination or «Xem thêm»? | See D9 | 22/11/2026 · group decision | S-F03-01 notes Results |
| S-F03-01 Q1 | Which access format is selected when S-F03-01 first opens? (spec §9 row 1; the spec cited it as "Q5", its number in `screen-spec-chung.md`) | See D19 | 22/11/2026 · group decision (D19) | S-F03-01 §3 #3, §4 Default, SR-009 |
| S-F03-01 notes Q1 | Initial state of the three-option selector on first entry? | See D19 | 22/11/2026 · group decision (D19) | notes States drawn: Default |

## S-F03-02

Sources: [screen-spec-s-f03-02.md](../external-design/screens/specs/screen-spec-s-f03-02.md) §9; [s-f03-02-notes.md](../external-design/screens/notes/s-f03-02-notes.md) "Open questions" (same numbering).

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F03-02 Q1 | What is the initial status of automatically added history entries? | «Đang đọc» (Reading) with 0 % progress until the reader changes it. Same as AD-UC-07 Q1. | 04/11/2026 · team (default adopted) | S-F03-02 history entries (#4–#6) |
| S-F03-02 Q2 | If a reader borrows the same physical book twice, are there two history rows? | Yes, one history entry per borrow record (FR-03-03). Same as AD-UC-07 Q2. | 04/11/2026 · team (default adopted) | SR-F03-02-005 |
| S-F03-02 Q3 | Can a book be marked «Đã đọc xong» when progress is under 100 %? | Yes; status and progress are separate inputs and are saved as entered. Same as AD-UC-07 Q4. | 04/11/2026 · team (default adopted) | SR-F03-02-004 |
| S-F03-02 Q5 | Which component is used to choose several subject preferences: Checkbox or a chip component? | **Multi-select chips**, not Checkbox. Resolved from documents: [ui-conventions.md](../external-design/ui-conventions.md) §3 (v0.8) defines "Multi-select chips — choose multiple reading interests (FR-03-05), used on S-F03-02"; confirmed in the screen-spec review of 22/11/2026, S-F03-02 row 5. | 22/11/2026 · resolved from documents | S-F03-02 #13, §2 Default, §4 Default, §5 row 7, §8; notes #13 |
| S-F03-02 Q4 | Exact Vietnamese text of the empty reading-history state? | See D24 | 22/11/2026 · group decision (D24) | S-F03-02 §3 #15, §4 Empty; ui-conventions §4 MSG-13 |
| S-F03-02 notes Q4 | Exact Vietnamese text of the empty reading-history state? | See D24 | 22/11/2026 · group decision (D24) | notes #15 |


## S-F03-03

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F03-03 Q1 | Confirm the example titles, authors and shelf codes against the synced catalogue. | **No confirmation needed.** The list shows the reader's saved books with their synced shelf locations (FR-03-07); wireframe values are examples (ui-conventions Q6). | 22/11/2026 · Resolved from documents (FR-03-07; ui-conventions Q6) | S-F03-03 §8 |
| S-F03-03 Q2 | Is «Đã bỏ sách khỏi danh sách.» accepted as the removal Toast? | **Yes.** Screen owner's wording following the ui-conventions §4 Success pattern "Đã …"; this is what the 21/11 wireframe review (item 9) asked for. | 22/11/2026 · Resolved from documents (ui-conventions §4; wireframe review of 21/11/2026 S-F03-03 #9) | S-F03-03 §3 #10; notes #10 |
| S-F03-03 Q3 | Is MSG-04 / FR-04-20 the network-error treatment for this screen? | **Yes.** FR-04-20 applies to every screen that loads or saves data, S-F03-03 included; MSG-04 is the shared "any screen, load failed" message. "Provisional mapping" wording removed from §4, SR-009, §7. | 22/11/2026 · Resolved from documents ([screen-list.md](../external-design/screen-list.md) notes on FR-04-20; ui-conventions §4 MSG-04) | S-F03-03 §4 Error, SR-009, §7 |
| S-F03-03 Q4 | Confirm the empty-list copy against the shared messages. | **Confirmed:** ui-conventions §4 Empty state example is exactly «Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách.» (FR-03-25). Also listed as answered in the review of 22/11/2026. | 22/11/2026 · Resolved from documents (ui-conventions §4) | S-F03-03 §3 #7, §4 Empty |
| S-F03-03 Q5 | Priority: Must (separate UC-12 screen list) or Should (global screen list)? | **Should.** Priority = highest W4 priority among the FRs of the screen's own use case (UC-12: FR-03-06, FR-03-07, FR-03-24, FR-03-25 Should; FR-03-08 Could); borrowed FR-04-08 / FR-01-07 do not raise it. The separate UC-12 list is no longer in the repository. | 22/11/2026 · Resolved from documents ([screen-list.md](../external-design/screen-list.md) row S-F03-03 and priority note; L8-14; W4) | S-F03-03 header Priority |
| S-F03-03 Q6 | Are all state panels exported at 1080px and compliant with v0.8? | **Size: yes** — every default, state and numbered PNG of S-F03-03 is a separate file 1080px wide (checked 22/11/2026). Re-exported on 23/11/2026 from [s-f03-03.html](../external-design/screens/src/s-f03-03.html); the final check of every image is the condition of D114. | 22/11/2026 · Resolved from files ([screens/img/s-f03-03/](../external-design/screens/img/s-f03-03/)) | S-F03-03 §2, checklist |
| S-F03-03 Q7 | Committed wireframe source path under `screens/src/`? | **Source committed on 23/11/2026:** [s-f03-03.html](../external-design/screens/src/s-f03-03.html), named in the spec header. | 22/11/2026 · Resolved from files | S-F03-03 header |
| S-F03-03 notes Q1 | Confirm the example book data. | Same as S-F03-03 Q1. | 22/11/2026 · Resolved from documents | notes |
| S-F03-03 notes Q2 | Is «Đã bỏ sách khỏi danh sách.» accepted? | Same as S-F03-03 Q2 (notes #10 now gives the exact text, no "e.g."). | 22/11/2026 · Resolved from documents | notes #10 |

## S-F03-06

Sources: [screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md) §9; [s-f03-06-notes.md](../external-design/screens/notes/s-f03-06-notes.md) "Open questions" (same numbering).

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F03-06 Q1 | What is the maximum AI reply time before the fallback notice is shown? | 10 seconds. Same as AD-UC-08 Q1. | 04/11/2026 · team (default adopted) | SR-F03-06-002; §4 Loading and Error |
| S-F03-06 Q2 | Is the "temporarily unavailable" notice saved in the reader's conversation history? | No; only the reader's message is saved. Same as AD-UC-08 Q2. | 04/11/2026 · team (default adopted) | SR-F03-06-003 |
| S-F03-06 Q3 | Can readers clear or delete their chatbot conversation history? | No delete function in release 1; conversations are kept for the whole release. Same as AD-UC-08 Q3. | 04/11/2026 · team (default adopted) | SR-F03-06-004 |
| S-F03-06 Q4 | Link text on the book card: «Xem chi tiết sách» or «Xem sách»? | See D25 | 22/11/2026 · group decision (D25) | S-F03-06 §3 #6 |
| S-F03-06 notes Q4 | Link text on the book card? | See D25 | 22/11/2026 · group decision (D25) | notes #6 |

## S-F03-07

Sources: [screen-spec-s-f03-07.md](../external-design/screens/specs/screen-spec-s-f03-07.md) §9; [s-f03-07-notes.md](../external-design/screens/notes/s-f03-07-notes.md) "Open questions" (same numbering).

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F03-07 Q1 | Which measure defines "popular books" in the cold-start state if QR scan counting is cut? | **Superseded by [D61](#group-decisions-03122026): QR scan count.** Was: the number of loans in the synced loan records (FR-04-10). Same as AD-UC-09 Q1. | 04/11/2026 · team (default adopted) | SR-F03-07-004 |
| S-F03-07 Q2 | What counts as "trending" when a short list is topped up (FR-03-20)? | The most borrowed books of the same subject in the last 30 days. Same as AD-UC-09 Q2. | 04/11/2026 · team (default adopted) | SR-F03-07-003; #10 |
| S-F03-07 Q3 | How many recommendations does S-F03-07 show at most? | 10 books. Same as AD-UC-09 Q3. | 04/11/2026 · team (default adopted) | SR-F03-07-002 |
| S-F03-07 Q4 | Should each row show a recommendation reason (e.g. «Khớp sở thích: Kinh tế», «vì bạn đã đọc X»)? | See D11 | 22/11/2026 · group decision | SR-F03-07-010; notes #13 |
| S-F03-07 Q5 | Is the header shortcut «Sở thích» shown in every state or only in cold-start? | See D10b | 22/11/2026 · group decision | #3, §1, §5 row 3, SR-F03-07-009; notes #3 |
| S-F03-07 Q6 | Do books added from trending titles carry a «Xu hướng» tag? | See D10a | 22/11/2026 · group decision | #13, SR-F03-07-008; notes #13 |

## S-F04-01

Sources: [screen-spec-s-f04-01.md](../external-design/screens/specs/screen-spec-s-f04-01.md) header, §2, §3, §9, checklist, "Review handoff"; [s-f04-01-notes.md](../external-design/screens/notes/s-f04-01-notes.md) "Open questions".

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| S-F04-01 Q1 | Should the staff page include an explicit sign-out action? | See D7 | 22/11/2026 · group decision | S-F04-01 #7, §1, §5 #5, SR-006; FR-04-21 |
| S-F04-01 notes Q1 | Should staff be offered an explicit sign-out action? | See D7 | 22/11/2026 · group decision | S-F04-01 notes #7 |
| S-F04-01 Q2 | Is UC-13 / «Đánh giá bị báo cáo» included in the current deliverable? | **Resolved from documents:** yes, at Could priority. [screen-list.md](../external-design/screen-list.md) lists S-F02-04 as Could and names «Reported reviews» on S-F04-01 among the Could parts that disappear without removing the screen if UC-13 is cut (see also L8-14). The spec keeps the entry conditional. | 22/11/2026 · resolved from documents (also the review of 22/11/2026, §3) | S-F04-01 #3, §5 #3, SR-004 |
| S-F04-01 Q3 | Do the Default, Loading and Error PNGs exist at 1280px and follow the v0.8 tokens? | **Resolved from documents (existence, width):** [s-f04-01.png](../external-design/screens/img/s-f04-01/s-f04-01.png), -loading, -error and their -numbered copies exist, 1280 × 900 px (checked 22/11/2026). Colour tokens checked on 23/11/2026: [s-f04-01.html](../external-design/screens/src/s-f04-01.html) uses only [ui-tokens.css](../external-design/screens/src/ui-tokens.css) colours, and the images are exported from it. | 22/11/2026 · resolved from the image files | S-F04-01 §2 |
| S-F04-01 Q4 | Staff layout below the 1280px design frame? | See D45 (supersedes D8): not supported below 1280px. | 22/11/2026 · group decision | S-F04-01 §8 |
| S-F04-01 Q5 | Is the HTML demonstration in the notes a required deliverable? | **Resolved from documents:** no; `huong-dan/screen-spec-chung.md` §4.1 accepts the `.drawio` source. **Superseded by D67:** the mockup source is [s-f04-01.html](../external-design/screens/src/s-f04-01.html). | 22/11/2026 · resolved from documents | S-F04-01 header "Wireframe source" |
| S-F04-01 Header-AD | Which activity diagrams show S-F04-01 ("confirm diagram references against the team's current index")? | **Resolved from documents:** AD-UC-10 (a0, d8, a7) and AD-UC-13 (a0, a1, d7, a6), as mapped in [screen-list.md](../external-design/screen-list.md). | 22/11/2026 · resolved from documents | S-F04-01 header |

# Activity diagrams

## AD-UC-01

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-01 Q1 | A book with several physical copies on different shelves: which shelf location is shown? | Every copy's floor, room and shelf code is shown, one line per copy; the primary shelf location from the sync is listed first (see D27). | 2026-11-04 · team (default adopted); order: 22/11/2026 · group decision (D27) | AD-UC-01 `s4`; S-F01-01 |
| AD-UC-01 Q2 | Does "direct the reader to library staff" name a place, such as the information desk on each floor? | A fixed message names the information desk on the ground floor. | 2026-11-04 · team (default adopted) | AD-UC-01 `s3` (FR-01-07); S-F01-01 |
| AD-UC-01 Q3 | FR-01-03 is Could after W4. If the release cuts it, is UC-01 still accepted with the shelf code only? | Yes; if FR-01-03 is cut, the map branch is removed and `s4` ends the flow. The release scope is fixed by D109: Could functions stay fully designed, so the branch stays drawn. | 2026-11-04 · team (default adopted) | AD-UC-01 `d3`–`s8` |
| D27 (AD-UC-01) | AD-UC-01 Q1 vs D13: which copy's shelf location comes first? | See D27 | 22/11/2026 · group decision (D27) | AD-UC-01 `s4`; S-F01-01 |

## AD-UC-02

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-02 Q1 | Which floor is shown first when the map is opened from the menu? | The ground floor (lowest floor number). | 2026-11-04 · team (default adopted) | AD-UC-02 `s5`; S-F01-02 |
| AD-UC-02 Q2 | When the selected floor's plan cannot be read (`d5 [No]`), does the previous floor's map stay on screen? | Yes; the message is shown above the previous floor's map. | 2026-11-04 · team (default adopted) | AD-UC-02 `s7`; S-F01-02 |
| AD-UC-02 Q3 | FR-01-03 is Could after W4. If it is cut, `d2`, `d3`, `s3` and `s4` are removed and the map always opens plain. | Keep the branch. The release scope is fixed by D109: Could functions stay fully designed and are built only if hours remain. | 2026-11-04 · team (default adopted) | AD-UC-02 `d2`, `d3`, `s3`, `s4` |

## AD-UC-03

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-03 Q1 | This platform builds no viewer or download (W0 Table 3, FR-03-14 and FR-03-15 Won't). Can FR-03-02 and FR-03-13 still be met? | Yes. The current OPAC opens and downloads online books. Each online book in the results links to the book on the current OPAC, and the platform records that click as "opened" for FR-03-13 and FR-03-02; both FRs stay in scope. | 2026-11-04 · team (confirmed) | AD-UC-03 `r3`, `s4`, `s5`; AD-UC-07 `e1`; S-F03-01 |
| AD-UC-03 Q2 | Does "Both" mean books that have both formats, or every book in either format? | Books that have both a physical copy and an online version. | 2026-11-04 · team (default adopted) | AD-UC-03 `s1`; S-F03-01 |
| AD-UC-03 Q3 | Does the filter apply to the whole catalogue or to the current OPAC search result? | The whole synced catalogue (see also L8-12). | 2026-11-04 · team (default adopted) | AD-UC-03 `s1`; S-F03-01 |
| AD-UC-03 Q4 | If a signed-in reader opens the same online book again, is a second history entry added? | Yes, one entry per opening, as FR-03-02 is written; merging repeats would need a new FR. | 2026-11-04 · team (default adopted) | AD-UC-03 `s5`; AD-UC-07 `s13` |

## AD-UC-04

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-04 Q1 | May a reader write more than one review for the same book? | Yes; FR-02-01 sets no limit. | 2026-11-04 · team (default adopted) | AD-UC-04 `s3` |
| AD-UC-04 Q2 | Is an edited review marked "edited" with a date? | No marker for readers in release 1. D77 adds the mark «Đã sửa» on the reported-reviews card of S-F02-04, which staff see. | 2026-11-04 · team (default adopted) | AD-UC-04 `s5`; S-F02-01, S-F02-02 |
| AD-UC-04 Q3 | How long is a removed review kept in storage? | Kept with state Removed; no automatic purge in release 1. | 2026-11-04 · team (default adopted) | AD-UC-04 `s6`, §4 |
| AD-UC-04 Q4 | FR-02-03 and FR-02-04 are Could. If they are cut, the Edit and Delete branches of `d2` are removed. | Keep both branches. The release scope is fixed by D109: Could functions stay fully designed and are built only if hours remain. | 2026-11-04 · team (default adopted) | AD-UC-04 `d2` |
| AD-UC-04 Q5 | When the reader signs in in the middle of a review action, or cancels sign-in («Huỷ»), is the pending action kept or dropped? | See D1 | 22/11/2026 · group decision | AD-UC-04 business rules, reading notes, tests |

## AD-UC-05

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-05 Q1 | How many reviews are on one page, and in what order? | 10 per page, newest first. | 2026-11-04 · team (default adopted) | AD-UC-05 `s5`; S-F02-01 |
| AD-UC-05 Q2 | FR-02-15 says the request ends "without displaying a review list". Does the reader still see a short message such as "No reviews yet"? | Yes, a one-line message that there are no reviews to show; FR-02-15 wording updated in W1 and `s4` updated. | 2026-11-04 · team (default adopted) | AD-UC-05 `s4`; FR-02-15; S-F02-01 |

## AD-UC-06

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-06 Q1 | If the same phone scans the same code several times within a minute, is every scan counted? | Yes, every scan counts. | 2026-11-04 · team (default adopted) | AD-UC-06 `s3` |
| AD-UC-06 Q2 | FR-02-06 was moved to Could in W4. If it is cut, `f1`, `s3` and `j1` are removed and the page opens directly. | Keep the fork. The release scope is fixed by D109: Could functions stay fully designed and are built only if hours remain. | 2026-11-04 · team (default adopted) | AD-UC-06 `f1`, `s3`, `j1` |
| AD-UC-06 Q3 | The scan count also feeds the popular-books fallback in UC-09 (FR-03-19). If FR-02-06 is cut, what does UC-09 use instead? | **Superseded by [D61](#group-decisions-03122026): popular = QR scan count.** Was: loan counts from the synced loan records (AD-UC-09 Q1). | 2026-11-04 · team (default adopted) | AD-UC-09 `s3` |
| AD-UC-06 Q4 | Does the QR page offer «Xem thêm đánh giá» like S-F02-01? | See D6 | 22/11/2026 · group decision | AD-UC-06 `r2`, `s5`, `mS` (`mD` removed by the AI critic run, 06/12/2026); S-F02-02 |

## AD-UC-07

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-07 Q1 | What reading status does an automatic entry (`s12`, `s13`) get? FR-03-02 and FR-03-03 do not say. | Reading, 0 percent, until the reader changes it. | 2026-11-04 · team (default adopted) | AD-UC-07 `s12`, `s13`, §4; AD-UC-03 §4; activity-index object states |
| AD-UC-07 Q2 | If a reader borrows the same book again, is a second history entry added? | Yes, one entry per borrow record, as FR-03-03 is written; merging repeats would need a new FR. | 2026-11-04 · team (default adopted) | AD-UC-07 `s12` |
| AD-UC-07 Q3 | What does "validate the reading preferences" check (FR-03-05)? | Every chosen subject must exist in the synced catalogue subject list. | 2026-11-04 · team (default adopted) | AD-UC-07 `s7`, `d4`; S-F03-02 |
| AD-UC-07 Q4 | May a book be Finished with progress below 100 percent? | Yes; it is saved as entered. | 2026-11-04 · team (default adopted) | AD-UC-07 `s4`; S-F03-02 |
| AD-UC-07 Q5 | The `e1` part depends on online books opening on the current OPAC through a link from this platform. | Confirmed (AD-UC-03 Q1). | 2026-11-04 · team (confirmed) | AD-UC-07 `e1`, `s13` |

## AD-UC-08

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-08 Q1 | What is "in time" for an AI reply (FR-03-17)? | 10 seconds. | 2026-11-04 · team (default adopted) | AD-UC-08 `d2`; S-F03-06 |
| AD-UC-08 Q2 | Is the "temporarily unavailable" notice saved in the conversation history? | No; only the reader message is saved. | 2026-11-04 · team (default adopted) | AD-UC-08 `s2`, `s4` |
| AD-UC-08 Q3 | How long are chatbot conversations kept, and can a reader delete them? | Kept for the whole release; no delete function in release 1. | 2026-11-04 · team (default adopted) | AD-UC-08 `s2`, `s5`; S-F03-06 |

## AD-UC-09

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-09 Q1 | FR-03-19 ranks popular books by QR scan count, but counting scans (FR-02-06) was moved to Could. If it is cut, what decides "popular"? | **Superseded by [D61](#group-decisions-03122026): QR scan count.** Was: the number of loans in the synced loan records (FR-04-10). | 2026-11-04 · team (default adopted) | AD-UC-09 `s3`; AD-UC-06 Q3 |
| AD-UC-09 Q2 | What counts as "trending" in FR-03-20? | The most borrowed books of the same subject in the last 30 days. | 2026-11-04 · team (default adopted) | AD-UC-09 `s4`; S-F03-07 |
| AD-UC-09 Q3 | How many books does the list show? | 10. | 2026-11-04 · team (default adopted) | AD-UC-09 `s5`; S-F03-07 |

## AD-UC-10

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-10 Q1 | The QR generation is started by time, not by staff. The workshop guide asks for a separate use case for a process nobody starts by hand. Keep it in UC-10, as its name says, or move it to a sync use case? | Kept in UC-10, as its name says (see also Inputs check 3). | 2026-11-04 · team (default adopted) | AD-UC-10 `t1`–`s7` |
| AD-UC-10 Q2 | What happens if a QR code cannot be generated for a book? | It is tried again at the next sync; until then the book shows up in the "no QR code" list of `s3`. | 2026-11-04 · team (default adopted) | AD-UC-10 `s3`, `s7` |
| AD-UC-10 Q3 | Label size and number of labels per sheet? | See D4 (2026-11-04 default was "A4 sheet; layout set in Lesson 8", replaced by D4). | 2026-11-04 · team; 22/11/2026 · group decision | AD-UC-10 business rules, `s4`; M-F02-03-01 |
| AD-UC-10 Q4 | Staff must be signed in before the staff page opens (FR-04-08). A rejected staff sign-in had no FR. | See L8-02 and L8-03 (session checked on opening the staff page; edge-case FR-04-18 "Reject invalid staff sign-in" added to W1 on 2026-11-08: UC-10, UC-13; Must; NC). | 2026-11-08 · team | AD-UC-10 `s0`–`s10`, `d6`, `s9`, `d1` |
| AD-UC-10 Q5 | Which physical books does the staff page list for selection, and are labels recorded as printed? | See D3, D3b, D3c, D3d (list, ticks across pages, 20 per page, floor → room → shelf). The recording part was replaced by D12 (AD-UC-10 Q7). | 22/11/2026 · group decision | AD-UC-10 `s11`, `d7`, `a6`, `s12`; FR-02-23; S-F02-03 |
| AD-UC-10 Q6 | Can staff sign out, and does the staff session time out? | See D7 | 22/11/2026 · group decision | AD-UC-10 `d8`, `a7`, `s14`; FR-04-21 |
| AD-UC-10 Q7 | When is a book recorded as label-printed: when the sheet is produced, or after it is really printed? | See D12 (button types: D17; ticks after «Đóng»: D18) | 22/11/2026 · group decision | AD-UC-10 `d9`, `a8`, `a9`, `s13`; FR-02-08; M-F02-03-01 |
| AD-UC-10 Q8 | A title whose copies sit on several shelves: which location is used for the label and the order of the list? | See D13 | 22/11/2026 · group decision | AD-UC-10 `s11`, business rules, test "s11 (primary shelf location)" |
| AD-UC-10 Q9 | Does a staff sign-in write an audit entry? FR-04-12 says every sign-in does. | See D30 | 23/11/2026 · group decision | AD-UC-10 `s15`; FR-04-12 |

## AD-UC-11

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-11 Q1 | "Register" is in the use case name, but online registration and account linking (FR-04-02, FR-04-03, FR-04-05, FR-04-06) are Won't. Rename UC-11 to "Sign in with library card and email OTP"? | The name "Register and sign in (library card with email OTP)" is kept. | 2026-11-04 · team (default adopted) | UC-11 name; AD-UC-11 reading notes |
| AD-UC-11 Q2 | Who sends the OTP email? The Context Diagram shows "Email OTP" going straight to the Reader and has no email service. | No outside email service and no separate lane; the Context Diagram stays as it is (see also Inputs check 2). | 2026-11-04 · team (default adopted) | AD-UC-11 `s4`; Context Diagram |
| AD-UC-11 Q3 | Is there a limit on how many new OTPs a reader may request? | No limit in release 1; the 5-attempt rule applies to each OTP. | 2026-11-04 · team (default adopted) | AD-UC-11 `d5`, `r3`; S-F00-02 |
| AD-UC-11 Q4 | Should the "card not found" message avoid saying whether a card number exists? | Yes, one general message for every rejection. Kept by D82 (MSG-17). | 2026-11-04 · team (default adopted) | AD-UC-11 `s2`, `s11`; S-F00-01 |

## AD-UC-12

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-12 Q1 | Is there a limit on how many books a reader can save? | No limit. | 2026-11-04 · team (default adopted) | AD-UC-12 `s3` |
| AD-UC-12 Q2 | What happens to a saved book that the sync removes from the catalogue? | **Superseded by [D78](#group-decisions-03122026):** the book stays in the list with its title, shows MSG-18 instead of a shelf location and offers only «Bỏ khỏi danh sách» (FR-03-26). Was: it shows "shelf location unavailable" (FR-01-07). | 2026-11-04 · team (default adopted) | AD-UC-12 `d5`, `s6`; S-F03-03 |
| AD-UC-12 Q3 | If a request to save an online-only book reaches the system, is it rejected? | Save is offered only on physical books; no server-side check is drawn. | 2026-11-04 · team (default adopted) | AD-UC-12 `r2`; S-F01-01 |

## AD-UC-13

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-13 Q1 | Where are "the rules" written that staff judge reviews against? | The library's review guideline, linked from the review form. **Superseded by D20** (22/11/2026): there is no guideline page and no link; staff judge against the three criteria of the hint line MSG-14 (no offensive language, no advertising, no personal information). | 2026-11-04 · team (default adopted) | AD-UC-13 `d3`; S-F02-01; S-F02-02 |
| AD-UC-13 Q2 | Is the author told when their review is removed? | No notice in release 1. | 2026-11-04 · team (default adopted) | AD-UC-13 `s5` |
| AD-UC-13 Q3 | Wrong W1 source trace: FR-04-05 (link an online account to a library card) and FR-04-06 (reject linking when both profiles hold data) name UC-13, but they belong to an older account-linking use case, are Won't, and have nothing to do with removing reviews. | They are not part of UC-13 and are not drawn or counted. W1 corrected on 2026-11-04: their source trace now names UC-11 (online part, cut in W4). | 2026-11-04 · team (resolved) | AD-UC-13 Inputs; W1 FR-04-05, FR-04-06 |
| AD-UC-13 Q4 | The sequence User Review Reporting Flow uses FR-02-10 for opening the reported-reviews list; the diagram uses FR-02-14, as W1 does. | The diagram stays on FR-02-14 (as W1). The sequence was fixed on 23/11/2026 (SD-UC-13, Inputs check 7). | 2026-11-04 · team; 23/11/2026 · group decision | AD-UC-13 `a1`, `s2`; SD-UC-13 |
| AD-UC-13 Q5 | Confirm the state names of a review report: Open, Dismissed, Upheld. | These three names are used until the data model is set in DBIZ3. | 2026-11-04 · team (default adopted) | AD-UC-13 §4; AD-UC-14 §4; activity-index object states |
| AD-UC-13 Q6 | Staff must be signed in before the staff page opens (FR-04-08). A rejected staff sign-in had no FR. | See L8-02 and L8-03 (same as AD-UC-10 Q4). | 2026-11-08 · team | AD-UC-13 `s0`–`s10`, `d6`, `s9`, `d1` |
| AD-UC-13 Q7 | Can staff sign out, and does the staff session time out? | See D7 | 22/11/2026 · group decision | AD-UC-13 `d7`, `a6`, `s11`; FR-04-21 |
| AD-UC-13 Q8 | Does a staff sign-in write an audit entry? FR-04-12 says every sign-in does. | See D30 | 23/11/2026 · group decision | AD-UC-13 `s12`; FR-04-12 |

## AD-UC-14

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| AD-UC-14 Q1 | Must the reader give a reason for the report? | No reason field; FR-02-09 asks for none (see also L8-10). | 2026-11-04 · team (default adopted) | AD-UC-14 `r2`; M-F02-01-02 |
| AD-UC-14 Q2 | May a reader report their own review? | **No.** Report is offered only on other readers' reviews; on their own review the reader has Edit and Delete (ui-conventions §3, Review item). The earlier default (2026-11-04) was "Yes". | 2026-11-19 · team (changed) | AD-UC-14 `r1`; S-F02-01 |
| AD-UC-14 Q3 | Wrong W1 source trace: FR-02-10 (review and remove reported reviews) names UC-14, but it is done by On-site Staff and is drawn in AD-UC-13. UC-14 ends when the report is saved. | FR-02-10 is not part of UC-14 and is not drawn or counted; it is cited only as a business rule (a reported review stays public until staff remove it). W1 corrected on 2026-11-04: its source trace now names UC-13 only. | 2026-11-04 · team (resolved) | AD-UC-14 Inputs, business rules; W1 FR-02-10 |

## AD-UC-15

None. UC-15 and AD-UC-15 come from D48.

## activity-index

General: all open questions in the AD files were decided on 2026-11-04 by adopting their defaults (rows
above marked "default adopted").

Inputs check (Block 1: what Lesson 3 and Lesson 4 gave us). Every finding is closed: 1, 2, 6 and 8 on 2026-11-04;
3, 4, 5 and 7 on 23/11/2026 (finding 3 by D48).

The AI critic prompt on each activity diagram (the last row of each verification log) and the exit ticket of
[activity-index.md](../activity/activity-index.md) were removed from the task list by Chi on 23/11/2026; they are not
done in DBIZ2.

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| Inputs check 1 | The AI Service appears as a lifeline "inside Library Core System" in the sequences AI Service Chatbot and Reader Interaction Flow, and was drawn as a box nested in the system lane in UC-08 and UC-09. It is not an outside party on the Context Diagram, and `swimlane-beta` does not draw nested lanes. | AI steps are drawn in the Library Core System lane with the prefix "AI Service:" (AD-UC-08, AD-UC-09). Done (Owner D). | 2026-11-04 · Owner D | AD-UC-08 `a1`; AD-UC-09 `a1` |
| Inputs check 2 | The system emails the OTP (FR-04-04), but the Context Diagram has no email service: "Email OTP" goes straight to the Reader. | No outside email service; the Context Diagram and AD-UC-11 stay as they are (AD-UC-11 Q2). Done (Owner A). | 2026-11-04 · team | Context Diagram; AD-UC-11 |
| Inputs check 3 | Processes started by time have no use case of their own: daily sync of catalogue, shelf placement, floors and rooms (FR-04-09), loan records (FR-04-10), sync failures (FR-04-11), room-code check (FR-01-05). Two timed steps are drawn inside other use cases as time events: QR generation (FR-02-07) in AD-UC-10 and history entries from loans (FR-03-03) in AD-UC-07. | QR generation stays in AD-UC-10 and loan history entries stay in AD-UC-07 (AD-UC-10 Q1). A use case "Sync data from the library internal system" (started by time) is added for FR-04-09, FR-04-10, FR-04-11 and FR-01-05: done on 23/11/2026 as UC-15 (D48), see L8-20. | 2026-11-04 · team; 23/11/2026 · group decision (D48) | Use Case Diagram; AD-UC-07 `t1`; AD-UC-10 `t1`; [screen-list.md](../external-design/screen-list.md); [usage-flow.md](../external-design/usage-flow.md) |
| Inputs check 4 | Several sequence diagrams tell two use cases: User Interface Flow (UC-01 + UC-02), User Review Interaction Flow (UC-05 + UC-04), Book Review API Interaction (UC-06 + UC-04), Reader Interaction Flow (UC-07 + UC-09), User Review Reporting Flow (UC-14 + UC-13). | Split into one sequence per use case. Done 23/11/2026: SD-UC-01 … SD-UC-14. | 2026-11-04 · team; 23/11/2026 · group decision | SD-UC-01 … SD-UC-14 |
| Inputs check 5 | `opt` / `alt` used for a reader's choice: map link (User Interface Flow), edit or delete own review (User Review Interaction Flow), view history or set preferences (Reader Interaction Flow). | The choices are decisions in AD-UC-02, AD-UC-04 and AD-UC-07; in the sequences keep `alt` only for interaction conditions such as an API error. Done 23/11/2026: actor choices are marked sections in SD-UC-01 … SD-UC-14. | 2026-11-04 · team; 23/11/2026 · group decision | SD-UC-01 … SD-UC-14; AD-UC-02 `d4`; AD-UC-04 `d2`; AD-UC-07 `d2` |
| Inputs check 6 | W1 source traces that name the wrong use case: FR-04-05 and FR-04-06 → UC-13 (old account-linking use case, Won't); FR-02-10 → UC-14 (removal is done by staff in UC-13). | AD-UC-13 and AD-UC-14 leave these rows out and say why (v1.1). W1 corrected on 2026-11-04: FR-04-05 and FR-04-06 trace to UC-11 (online part, cut in W4; W0 Table 3), FR-02-10 traces to UC-13 only (AD-UC-13 Q3, AD-UC-14 Q3). Done (Integrator). | 2026-11-04 · Integrator | W1; AD-UC-13; AD-UC-14 |
| Inputs check 7 | The sequence User Review Reporting Flow cites FR-02-10 for opening the reported-reviews list; W1 has FR-02-14 for that step. | Sequence step changed to FR-02-14. Done 23/11/2026 in SD-UC-13 (AD-UC-13 Q4). | 2026-11-04 · team; 23/11/2026 · group decision | SD-UC-13 |
| Inputs check 8 | FRs missing from their diagrams: FR-03-02 and FR-03-13 (UC-03) and FR-03-02 and FR-03-03 (UC-07). FR-03-02 and FR-03-13 need an online book to be opened "from this platform", but the viewer and download were cut (FR-03-14, FR-03-15 Won't). | Drawn in v1.1: AD-UC-03 adds "Open an online book from the results" with the anonymous read log and the history entry; AD-UC-07 adds a time event (loan sync, FR-03-03) and an accept event (online book opened, FR-03-02). Both rest on online books in the results linking to the current OPAC, with the click recorded (AD-UC-03 Q1). Done (Owner D). | 2026-11-04 · team | AD-UC-03 `r3`, `s4`, `s5`; AD-UC-07 `t1`, `e1` |

Open questions from Lesson 8 (external design), collected from [usage-flow.md](../external-design/usage-flow.md),
[screen-list.md](../external-design/screen-list.md) and [screen-transition.md](../external-design/screen-transition.md) (2026-11-08). Rows marked "Confirmed 22/11/2026 · group decision (D26)" were
"Default applied 2026-11-08; team to confirm": the default is the answer that the external-design documents
named in the row already use, and it was confirmed on 22/11/2026 (D26).

| ID | Question | Decision / answer | Date · basis | Applies to |
|---|---|---|---|---|
| L8-01 | Reader sign-in: how does a reader answer "Sign in now?" (d1 in AD-UC-04, 07, 08, 09, 12, 14), and where does the reader land afterwards? | One shared modal M-F00-01 "Sign in to continue?" on the screen where the reader asked. "Sign in" opens S-F00-01; "Not now" ends the request. Return to the starting screen and the pending action: see D1. FR-03-18-FE and FR-03-21-FE reworded in W1 on 2026-11-08 to match. | 2026-11-08 · team; 22/11/2026 · group decision (D1) | M-F00-01; S-F00-01; S-F00-02; AD-UC-04, 07, 08, 09, 12, 14 `d1`; [screen-transition.md](../external-design/screen-transition.md) |
| L8-02 | Staff sign-in: where do On-site Staff sign in, and when is the staff session checked? | Staff sign in on S-F00-03 before the staff page opens (FR-04-08); after sign-in S-F04-01 opens (FR-04-07). AD-UC-10 v1.2 and AD-UC-13 v1.3 redrawn; modal M-F00-02 dropped. Staff session time-out and sign-out: see D7 (AD-UC-10 v1.4, AD-UC-13 v1.4). | 2026-11-08 · team; 22/11/2026 · group decision (D7) | AD-UC-10, AD-UC-13 `s0`–`s10`; S-F00-03; S-F04-01 |
| L8-03 | Staff sign-in: a rejected staff sign-in (wrong account, or no staff role) had no FR and was not drawn. | Branch added to AD-UC-10 and AD-UC-13 (`d6`, `s9`, `d1` "Try again?"); error state of S-F00-03. New edge-case FR-04-18 "Reject invalid staff sign-in" added to W1 on 2026-11-08: IF On-site Staff submit credentials the internal library accounts do not accept, or an account without the staff role, THEN the system SHALL reject the sign-in, display an error message and allow the staff to try again (UC-10, UC-13; Must; NC). | 2026-11-08 · team | AD-UC-10, AD-UC-13 `d6`, `s9`, `d1`; S-F00-03; W1 FR-04-18 |
| L8-04 | Staff page: is the staff page a product screen? | Yes: S-F04-01 Staff page (F-04, FR-04-07 "staff page menu") with "Print QR labels" and "Reported reviews". | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md) row S-F04-01 | S-F04-01; AD-UC-10, AD-UC-13 §5 |
| L8-05 | Chatbot: when does the chatbot ask the reader to sign in? | After the reader sends the first message, as AD-UC-08 draws it, not when S-F03-06 opens. | Confirmed 22/11/2026 · group decision (D26); source: AD-UC-08 `r1` → `s0`; screen spec S-F03-06 | S-F03-06; AD-UC-08 |
| L8-06 | Saved books: where does the reader press Save (UC-12 r2)? | On S-F01-01, for physical books only (FR-03-06-FE). "Saved" and "Already saved" are states of S-F01-01. No direct link from there to the saved list; the reader opens "Saved books" from the OPAC personal area. | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md) S-F01-01, S-F03-03; [screen-spec-s-f01-01.md](../external-design/screens/specs/screen-spec-s-f01-01.md) SR-008 | S-F01-01; S-F03-03; AD-UC-12 §5 |
| L8-07 | QR page: after a QR scan, where are Write, Edit and Delete own review done? | On S-F02-02 itself, with the same review panel as S-F02-01 and modal M-F02-01-01. Report (UC-14) only on S-F02-01, because AD-UC-06 has no Report call. | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md) S-F02-02; [screen-spec-s-f02-02.md](../external-design/screens/specs/screen-spec-s-f02-02.md) | S-F02-02; AD-UC-06 §5 |
| L8-08 | QR page: S-F02-02 had no way to another screen (dead end). | A "View this book on the OPAC" link opens the book's existing OPAC Book Detail page. | 2026-11-08 · team | S-F02-02 |
| L8-09 | QR labels: is the printable QR label sheet a separate page? | No: modal M-F02-03-01 "QR label sheet preview" on S-F02-03 with a Print button (FR-02-08-FE). The browser print dialog is not a product screen. | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md), Modals: M-F02-03-01 | M-F02-03-01; AD-UC-10 §5 |
| L8-10 | Report a review: where does the reader submit a report (AD-UC-14 r2)? | Modal M-F02-01-02 "Report this review?" on S-F02-01, no reason field (AD-UC-14 Q1). | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md), Modals: M-F02-01-02 | M-F02-01-02; AD-UC-14 §5 |
| L8-11 | Map: AD-UC-01 s6, s7 (map unavailable, room cannot be identified): does the reader stay on S-F01-01? | S-F01-02 opens and shows the message with the shelf details kept visible, as in AD-UC-02 s2 and s4. | Confirmed 22/11/2026 · group decision (D26); source: AD-UC-01 §5; [screen-list.md](../external-design/screen-list.md) S-F01-02 | S-F01-02; AD-UC-01 §5 |
| L8-12 | Access-format filter: FR-03-12-FE says "filter on the advanced filter panel", but S-F03-01 is a new product page over the whole synced catalogue (AD-UC-03 Q3). | S-F03-01 stays a product page reached by a link from the OPAC catalogue / search results. FR-03-12-FE reworded in W1 on 2026-11-08. | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md) S-F03-01 | S-F03-01; W1 FR-03-12-FE |
| L8-13 | OPAC links: how do readers reach the F-03 screens and the sign-in screen from the OPAC? | Plain new links on existing OPAC pages (catalogue / search results, main menu, personal area, "Sign in"). No floating chat widget, no "Reader Dashboard". The library agreed to the links on 23/11/2026 (D47). | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md) introduction and entry points | [screen-list.md](../external-design/screen-list.md) entry points; S-F00-01; S-F03-01 … S-F03-07 |
| L8-14 | Priority: how is a screen's priority set? | Highest W4 priority among the FRs of the screen's own use cases; borrowed rules (FR-04-08, FR-01-07) do not raise it. Result: S-F02-04 Could; S-F03-01, S-F03-02, S-F03-03 Should. | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md), notes on the table | [screen-list.md](../external-design/screen-list.md) Priority column |
| L8-15 | Screen IDs: close the gap left by S-F03-04 and S-F03-05? | No. S-F03-04 and S-F03-05 are retired and never reused; S-F03-06 and S-F03-07 stay. | Confirmed 22/11/2026 · group decision (D26); source: [screen-list.md](../external-design/screen-list.md) has no S-F03-04 / S-F03-05 rows | [screen-list.md](../external-design/screen-list.md) |
| L8-16 | Use case names: W0 Table 1 has long names for UC-06 and UC-12; this index uses short forms. | W0 Table 1 names are used in [usage-flow.md](../external-design/usage-flow.md) (boxes and tables). | Confirmed 22/11/2026 · group decision (D26); source: [usage-flow.md](../external-design/usage-flow.md) | [usage-flow.md](../external-design/usage-flow.md) |
| L8-17 | UC-05 to UC-04: AD-UC-05 has no branch to UC-04, while AD-UC-06 has. Keep the usage-flow arrow UC-05 to UC-04? | Kept: S-F02-01 hosts both use cases. The branch was added on 23/11/2026: AD-UC-05 v1.2 calls UC-04 (`c2`, `c3`, `c4`). | Confirmed 22/11/2026 · group decision (D26); source: [usage-flow.md](../external-design/usage-flow.md) | [usage-flow.md](../external-design/usage-flow.md); AD-UC-05 |
| L8-18 | FR-01-03 owner: which use case owns FR-01-03 (the book's room highlighted on the map)? It is drawn in AD-UC-01 and AD-UC-02. | UC-01, as drawn in AD-UC-01; the usage-flow arrow UC-01 to UC-02 stands for browsing the map further. | Confirmed 22/11/2026 · group decision (D26); source: [usage-flow.md](../external-design/usage-flow.md) | AD-UC-01 `s8`; AD-UC-02 `s3`; [usage-flow.md](../external-design/usage-flow.md) |
| L8-19 | FR-03-02 owner: the history entry when a signed-in reader opens an online book is drawn in AD-UC-03 (`s5`) and AD-UC-07 (`e1`). Which diagram owns it? | UC-07 (accept event `e1`), with AD-UC-03 `s5` as the step that triggers it; listed once under "Use cases without a flow". | Confirmed 22/11/2026 · group decision (D26); source: [usage-flow.md](../external-design/usage-flow.md) | AD-UC-03 `s5`; AD-UC-07 `e1`; [usage-flow.md](../external-design/usage-flow.md) |
| L8-20 | Sync use case: name and ID of the planned use case for the daily sync with the library internal system (Inputs check 3). | **Superseded by D48 (UC-15).** Was: listed without an ID as "Sync data from the library internal system (planned)" until the Integrator gives it an ID and draws its diagram. | 2026-11-08 · team | [usage-flow.md](../external-design/usage-flow.md); [screen-list.md](../external-design/screen-list.md) |
| L8-21 | AD-UC-12: r1 "Request a saved-books action" is the same click as r2 (Save) or r3 (open the list). | Mapped to S-F01-01 or S-F03-03 (AD-UC-12 §5). `r1` was removed on 23/11/2026 (AD-UC-12 v1.3, SD-UC-12 v2.2). | Confirmed 22/11/2026 · group decision (D26); source: AD-UC-12 §5 | AD-UC-12 `r1` |
| L8-22 | Usage flows: four usage flows had only one use case on each path ("find a reading room in the library", "keep my reading history and reading list", "label new physical books", "moderate reported reviews"). Keep them as separate flows? | Joined: Reader has 3 flows ("find my way in the library" = find a book + find a room + saved books; "choose what to read" = discover books + reading history and preferences; "read and review a book"), On-site Staff has 1 flow ("keep physical books and reviews in order" = UC-10 + UC-13 from the same staff page). The usage-flow arrow UC-01 to UC-11 is now UC-12 to UC-11, because UC-12 is the use case that asks for sign-in (AD-UC-12 `c1`). | Confirmed 22/11/2026 · group decision (D26); source: [usage-flow.md](../external-design/usage-flow.md) | [usage-flow.md](../external-design/usage-flow.md) |
