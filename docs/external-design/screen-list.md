# Screen List: Group H Library Core System

Group H Library Core System is an add-on to the library's existing OPAC, used by the Reader and by On-site Staff. Existing OPAC pages (catalogue and search results, Book Detail, main menu, personal area, online book page) are entry points and exits, not screens of this product; the product only adds new links to them. Version v1.7 · 07/12/2026 (v1.6 07/12/2026, v1.5 07/12/2026, v1.4 06/12/2026, v1.3 06/12/2026, v1.2 06/12/2026, v1.1 23/11/2026, v1.0 08/11/2026).

Screen ID pattern: `S-<feature>-<nn>`, for example `S-F01-02` is the second screen of feature F-01.
Screens shared by every feature (sign in) use `S-F00-<nn>`; they belong to feature F-04 (sign-in and access control).

| Screen ID | Screen name | Actor | Feature | Shown when (purpose) | Entry points | Use cases / FRs served | Priority | Screen spec |
|---|---|---|---|---|---|---|---|---|
| S-F00-01 | Sign in: library card number | Reader | F-04 | A reader without a session wants a signed-in action, or chooses to sign in, and enters the library card number. | "Sign in" in modal M-F00-01 on any reader screen; "Sign in" link added to the existing OPAC main menu | UC-11 · FR-04-01, FR-04-16, FR-04-22, FR-04-24, FR-04-25; UC-08 wording · FR-03-18; UC-09 wording · FR-03-21; shared · FR-04-08, FR-04-20 | Must | [screen-spec-s-f00-01.md](screens/specs/screen-spec-s-f00-01.md) |
| S-F00-02 | Verify email OTP | Reader | F-04 | The card number was found; the reader enters the code sent by email or asks for a new one. After the code is accepted the reader goes back to the screen where sign-in started and the pending action continues by itself; «Huỷ» also goes back there, with the action still waiting and nothing lost. | S-F00-01 [card number found] | UC-11 · FR-04-01, FR-04-04, FR-04-12, FR-04-16, FR-04-17, FR-04-19, FR-04-24, FR-04-25; shared · FR-04-20 | Must | [screen-spec-s-f00-02.md](screens/specs/screen-spec-s-f00-02.md) |
| S-F00-03 | Staff sign in | On-site Staff | F-04 | Staff open the staff page without a valid staff session and sign in with their internal library account; after sign-in the staff page S-F04-01 opens. A wrong account or an account without the staff role is rejected and staff may try again. Staff who choose «Đăng xuất» land here. | The staff page address, when staff have no valid staff session; «Đăng xuất» on S-F04-01, S-F02-03, S-F02-04 | UC-10, UC-13 · FR-04-07, FR-04-12, FR-04-18, FR-04-21, FR-04-23; shared · FR-04-08, FR-04-20 | Must | [screen-spec-s-f00-03.md](screens/specs/screen-spec-s-f00-03.md) |
| S-F01-01 | Shelf location (with Save to my list) | Reader | F-01 | The reader asks where a book is: floor, room and shelf code, one line per physical copy. For a physical book the reader can also save it to the personal list or open its room on the map. | "Shelf location" on the existing OPAC Book Detail page; back from S-F01-02; back from S-F00-02 after sign-in (Save) | UC-01 · FR-01-01, FR-01-03, FR-01-06, FR-01-07; UC-12 · FR-03-06, FR-03-24; shared · FR-04-08, FR-04-20 | Must | [screen-spec-s-f01-01.md](screens/specs/screen-spec-s-f01-01.md) |
| S-F01-02 | Interactive digital library map | Reader | F-01 | The reader browses floors and reading rooms and selects a room, or sees the book's room highlighted with the shelf details kept visible. | "Library map" link on the existing OPAC main menu; "View on map" on S-F01-01 | UC-01, UC-02 · FR-01-02, FR-01-03, FR-01-09, FR-01-10, FR-01-11; shared · FR-04-20 | Must | [screen-spec-s-f01-02.md](screens/specs/screen-spec-s-f01-02.md) |
| S-F02-01 | Book reviews | Reader | F-02 | The reader reads a book's reviews page by page, writes, edits or deletes own review, or reports a review. | "Reviews" on the existing OPAC Book Detail page; back from S-F00-02 after sign-in | UC-05 · FR-02-02, FR-02-13, FR-02-15; UC-04 · FR-02-01, FR-02-03, FR-02-04, FR-02-11, FR-02-12, FR-02-22; UC-14 · FR-02-09, FR-02-21, FR-02-24; shared · FR-04-08, FR-04-20 | Must | [screen-spec-s-f02-01.md](screens/specs/screen-spec-s-f02-01.md) |
| S-F02-02 | Book information and reviews (QR landing page) | Reader | F-02 | The reader scanned the QR label of a physical book and sees its information and reviews on a phone, with the same write, edit and delete panel as S-F02-01, and reviews 10 per page with "Load more reviews". A "View this book on the OPAC" link opens the book's existing OPAC Book Detail page; it is the only way out: there is no Back, because the page opens only by scanning the QR label. When the QR code is linked to no book, the error state offers «Về OPAC» to the OPAC main menu instead. | Phone camera opens the QR link (the only entry); back from S-F00-02 after sign-in (the same page) | UC-06 · FR-02-05, FR-02-16; UC-05 rule · FR-02-02, FR-02-13, FR-02-15; UC-04 (called) · FR-02-01, FR-02-03, FR-02-04, FR-02-11, FR-02-12, FR-02-22; shared · FR-04-08, FR-04-20 | Must | [screen-spec-s-f02-02.md](screens/specs/screen-spec-s-f02-02.md) |
| S-F02-03 | QR code label printing | On-site Staff | F-02 | Staff see the physical books of the synced catalogue that have never had a QR label printed (20 per page, ordered floor → room → shelf of each book's primary shelf location returned by the sync, the same as on S-F01-01), tick books on any page (ticks kept, "Đã chọn <n> sách"), choose Print labels, preview the label sheet (A4 portrait decal, 3 × 8 labels of 70×37 mm, one label per book title) and print it; only when staff then choose "Đã in xong" are the books on the sheet recorded as label-printed, the print audit entry written and the books removed from the list — after "Đóng" or a failed print they stay listed with their ticks kept, so staff can print again straight away. A sheet continues on further A4 pages when more than 24 books are selected. The filter «Đã in nhãn» lists labelled books so staff can reprint the shared QR code for other copies, with no shelf location. | "Print QR labels" on S-F04-01 | UC-10 · FR-02-08, FR-02-17, FR-02-18, FR-02-23, FR-02-25, FR-04-12, FR-04-21, FR-04-23; shared · FR-04-08, FR-04-20 | Must | [screen-spec-s-f02-03.md](screens/specs/screen-spec-s-f02-03.md) |
| S-F02-04 | Reported reviews | On-site Staff | F-02 | Staff go through reported reviews one by one: read the review, then remove it or dismiss the report. | "Reported reviews" on S-F04-01 | UC-13 · FR-02-10, FR-02-14, FR-02-19, FR-02-20, FR-04-12, FR-04-21, FR-04-23; shared · FR-04-20 | Should | [screen-spec-s-f02-04.md](screens/specs/screen-spec-s-f02-04.md) |
| S-F03-01 | Access-format filter and results | Reader | F-03 | The reader chooses Online, Physical or Both and sees matching books from the whole synced catalogue with their format labels (a book with both formats shows both labels), 20 per page with page buttons; choosing another format returns to page 1; an online book opens on the current OPAC; Back returns to the OPAC results or, when opened from S-F03-06, to the chatbot. | "Filter by access format" link on the existing OPAC catalogue / search results; "use the format filter" link in S-F03-06 when AI search is unavailable | UC-03 · FR-03-02, FR-03-12, FR-03-13, FR-03-23; shared · FR-04-20 | Should | [screen-spec-s-f03-01.md](screens/specs/screen-spec-s-f03-01.md) |
| S-F03-02 | Reading history and preferences | Reader | F-03 | A signed-in reader checks the reading history with status, updates a book's status and progress, or updates reading preferences. | "Reading history" link on the existing OPAC personal area; "Sở thích" (any time) or the "Set your preferences" prompt on S-F03-07; back from S-F00-02 after sign-in | UC-07 · FR-03-01, FR-03-02, FR-03-03, FR-03-04, FR-03-05, FR-03-22; shared · FR-04-08, FR-04-20 | Could | [screen-spec-s-f03-02.md](screens/specs/screen-spec-s-f03-02.md) |
| S-F03-03 | Saved books list | Reader | F-03 | A signed-in reader sees the saved physical books with the shelf location of each, and removes books from the list. | "Saved books" link on the existing OPAC personal area; back from S-F00-02 after sign-in | UC-12 · FR-03-06, FR-03-07, FR-03-08, FR-03-25, FR-03-26, FR-01-07; shared · FR-04-08, FR-04-20 | Should | [screen-spec-s-f03-03.md](screens/specs/screen-spec-s-f03-03.md) |
| S-F03-06 | AI chatbot book search | Reader | F-03 | A signed-in reader asks the chatbot for books in their own words and gets replies with book result cards. | "Ask the library chatbot" link on the existing OPAC main menu | UC-08 · FR-03-09, FR-03-10, FR-03-16, FR-03-17, FR-03-18; shared · FR-04-08, FR-04-20 | Could | [screen-spec-s-f03-06.md](screens/specs/screen-spec-s-f03-06.md) |
| S-F03-07 | Book recommendations | Reader | F-03 | A signed-in reader sees a list of recommended books: personalised, topped up with trending books, or popular books when there is no reader data yet. Books added from trending titles carry the Trend tag "Xu hướng"; "Sở thích" in the header is always available and opens S-F03-02. | "Recommended for you" link on the existing OPAC main menu | UC-09 · FR-03-11, FR-03-19, FR-03-20, FR-03-21; shared · FR-04-08, FR-04-20 | Could | [screen-spec-s-f03-07.md](screens/specs/screen-spec-s-f03-07.md) |
| S-F04-01 | Staff page | On-site Staff | F-04 | The minimal staff page: staff choose a task, "Print QR labels" or "Reported reviews". "Đăng xuất" in the header ends the staff session and opens S-F00-03; the session has no time-out. | Staff page address on library staff computers (with a valid staff session); S-F00-03 after staff sign-in; back from S-F02-03 and S-F02-04 | UC-10, UC-13 · FR-04-07, FR-02-08, FR-02-14, FR-04-21, FR-04-23; shared · FR-04-08, FR-04-20 | Must | [screen-spec-s-f04-01.md](screens/specs/screen-spec-s-f04-01.md) |

Notes on the table:

- Priority is the highest W4 priority among the FRs of the screen's own use cases. Rules borrowed from another use case (FR-04-08 sign-in check, FR-01-07 on S-F03-03) do not raise it.
- The column "Use cases / FRs served" lists exactly the FRs of the FR table in the screen's spec (checked on 06/12/2026; the specs are the reference). FRs of another use case are named with that use case ("UC-08 wording", "UC-04 (called)").
- "shared" marks the two rules that apply across screens: FR-04-08 (sign-in and staff access control) on every screen that needs a session, and FR-04-20 (network or loading error: MSG-04 when loading fails, MSG-20 when sending fails; see [ui-conventions.md](ui/ui-conventions.md)) on every screen that loads or saves data. They are listed where the spec lists them and never raise a screen's priority. The staff page opens only with a staff session, so staff sign in before any staff task (AD-UC-10, AD-UC-13). FR-04-23 (check the staff role again on every staff page opening and staff action) is cited on S-F04-01, S-F02-03 and S-F02-04.
- FR-02-22 (post a review anonymously), FR-04-19 (OTP attempts left) and FR-04-20 were added to W1 from questions raised while writing [ui-conventions.md](ui/ui-conventions.md); see [FR-02-22](../function-list/w1-function-list.md#fr-02-22), [FR-04-19](../function-list/w1-function-list.md#fr-04-19) and [FR-04-20](../function-list/w1-function-list.md#fr-04-20) in [w1-function-list.md](../function-list/w1-function-list.md).
- FR-02-23 (list physical books awaiting a QR label) and FR-04-21 (sign out of the staff page; no staff time-out) are new FRs, together with a change to FR-02-08 (record the labels as printed when staff confirm "Đã in xong"; FR-02-23 orders by the primary shelf location). FR-04-21 (Should) does not raise the priority of S-F00-03, S-F02-03, S-F02-04 or S-F04-01.
- FR-02-24 (reject a report on the reader's own review) and FR-02-25 (reprint QR labels) are new FRs. FR-02-25 (Should) does not raise the priority of S-F02-03. FR-02-07 and FR-02-08 were changed at the same time (shared QR code per title, sheets of several A4 pages).
- Could parts inside Must or Should screens, which disappear without removing the screen if they are cut: "View on map" on S-F01-01 (FR-01-03); Edit and Delete own review on S-F02-01 and S-F02-02 (FR-02-03, FR-02-04); the «Đăng ẩn danh» checkbox on S-F02-01 and S-F02-02 (FR-02-22, Could); the rejection of a duplicate report and of a report on one's own review on S-F02-01 (FR-02-21, FR-02-24); the history entry for an online book opened from S-F03-01 (FR-03-02). The screens keep these parts in the design; only the priority changed. S-F03-02 is a Could screen as a whole (UC-07); reporting (S-F02-01) and the reported reviews (S-F02-04, its card on S-F04-01) are in release 1.

## Modals and overlays

Modal IDs: `M-F00-<nn>` when the modal is shared by several screens, `M-<screen>-<nn>` otherwise. A modal is never a row of the table above.

| Modal | Opened from screen | Purpose |
|---|---|---|
| M-F00-01 Sign in to continue? | S-F01-01 (Save), S-F02-01, S-F02-02, S-F03-02, S-F03-03, S-F03-06, S-F03-07 | A reader without a valid session asked for a signed-in action. "Sign in" opens S-F00-01 and, after the OTP is accepted, returns to the screen that asked, where the pending action continues by itself; "Not now" closes the modal and the request ends. This is the only modal that opens a screen ([ui-conventions.md](ui/ui-conventions.md) section 3). Covers "Sign in now?" (d1) in AD-UC-04, 07, 08, 09, 12, 14 (FR-04-08; wording for the chatbot from FR-03-18, for recommendations from FR-03-21). |
| M-F02-01-01 Delete your review? | S-F02-01, S-F02-02 | Reader confirms or cancels deleting own review (AD-UC-04 d6, r5; AD-UC-06 c3; FR-02-04). |
| M-F02-01-02 Report this review? | S-F02-01 | Reader submits the report on the selected review; no reason field (AD-UC-14 r2; FR-02-09). |
| M-F02-03-01 QR label sheet preview | S-F02-03 | Staff see the printable QR label sheet for the selected books (A4 portrait decal, 3 × 8 = 24 labels of 70×37 mm per page, further A4 pages when more than 24 books are selected; one label per book title; shelf location = the book's primary shelf location from the sync). On a reprint the labels carry the existing QR code and no shelf location, and «Đã in xong» writes only the audit entry. Staff press Print (Primary), which opens the browser's print dialog (AD-UC-10 a4, a5; FR-02-08). "Đã in xong" (Secondary) records the books on the sheet as label-printed and writes the print audit entry; "Đóng" (Secondary) records nothing: the books stay in the S-F02-03 list with their ticks kept (AD-UC-10 d9, a8, a9). |
| M-F02-04-01 Remove this review? | S-F02-04 | Staff confirm or cancel removing a reported review from public display (AD-UC-13 d4; FR-02-10). |

## What is deliberately not a screen

Messages the system shows (errors, empty lists, no results, confirmations, denied requests) are STATES of the screen the actor is on. They are written in that screen's spec, not here.

| Candidate | Why it is not a screen |
|---|---|
| Card rejected: not found, expired, locked or without an email (one general rejection message, MSG-17) | Error state of S-F00-01 (FR-04-01, FR-04-22; AD-UC-11 s2, s14) |
| "Code could not be sent, request a new OTP" | Error state of S-F00-02 (FR-04-16; AD-UC-11 s5) |
| "Incorrect code, enter it again" | Error state of S-F00-02 (FR-04-17; AD-UC-11 s9) |
| "5 incorrect attempts, code no longer valid" | Error state of S-F00-02 (FR-04-17; AD-UC-11 s10) |
| "Code expired or already used" | Error state of S-F00-02 (FR-04-01; AD-UC-11 s11) |
| Number of OTP attempts left, shown with "Incorrect code" | Part of the error state of S-F00-02 (FR-04-19) |
| "Page could not load, check the connection and try again" (MSG-04) and "Not sent yet, check the connection and press Thử lại" (MSG-20) | Error state of every screen that loads (MSG-04) or sends (MSG-20) data; data already shown or typed is kept and the user can try again (FR-04-20) |
| Signed in successfully | Not a page: the reader goes back to the screen where sign-in started and the pending action continues (FR-04-01; AD-UC-11 s7) |
| Staff signed out | Not a page: the staff sign-in S-F00-03 opens (FR-04-21; AD-UC-10 s14, AD-UC-13 s11) |
| Wrong staff account or no staff role | Error state of S-F00-03 (FR-04-18; AD-UC-10 s9, AD-UC-13 s9); staff may try again (d1) |
| Request denied because there is no session (reader) | Shown as modal M-F00-01 on the screen where the reader asked (FR-04-08, FR-03-18, FR-03-21; s1 in AD-UC-04, 07, 08, 09, 12, 14) |
| Request denied because there is no staff session | Not a message: the staff sign-in S-F00-03 opens instead of the staff page (FR-04-08; AD-UC-10 s1, AD-UC-13 s1) |
| Staff role withdrawn during a staff session | Not a message: the action is not done, the staff session ends and S-F00-03 opens (FR-04-23; AD-UC-10 s1, AD-UC-13 s1) |
| "Available electronically, no shelf location" | Information state of S-F01-01 (FR-01-06; AD-UC-01 s2) |
| "Shelf location unavailable, ask at the ground-floor information desk" (MSG-06) | Warning state of S-F01-01 (FR-01-07; AD-UC-01 s3) |
| "Book saved" | Success state of S-F01-01 (FR-03-06; AD-UC-12 s3) |
| "Book already saved" | Success state "already saved" of S-F01-01 (FR-03-24; AD-UC-12 s2) |
| "Map unavailable" (shelf details kept), including for another floor | Warning state of S-F01-02 when opened from a book (MSG-07); opened from the OPAC menu it shows MSG-12 instead (FR-01-10; AD-UC-01 s6, AD-UC-02 s2, s7) |
| "Room cannot be identified on the map" (shelf details kept, MSG-08) | Warning state of S-F01-02 (FR-01-09; AD-UC-01 s7, AD-UC-02 s4) |
| Book's room highlighted / selected room with name, code and floor | Content of S-F01-02 (FR-01-03, FR-01-11; AD-UC-01 s8, AD-UC-02 s3, s8) |
| "No reviews to show" (book not found, MSG-16) and "No reviews yet" with an invitation (MSG-15) | Two Empty-state messages of S-F02-01; MSG-15 also on S-F02-02 (FR-02-15; AD-UC-05 s4, s8) |
| Review text rejected, or not the reader's own review | Error state of S-F02-01 / S-F02-02 (FR-02-11; AD-UC-04 s7) |
| Review saved, replaced or removed, with the refreshed list | Success state of S-F02-01 / S-F02-02 (FR-02-12; AD-UC-04 s8) |
| Reviewer shown as the card full name or "Bạn đọc ẩn danh" | Content rule of S-F02-01 / S-F02-02 (FR-02-22) |
| "Review already reported" | Message state of S-F02-01 (FR-02-21; AD-UC-14 s2) |
| "Report sent" | Confirmation state of S-F02-01 (FR-02-09; AD-UC-14 s4) |
| "You cannot report your own review" | Message state of S-F02-01 (FR-02-24; AD-UC-14 s5) |
| "Book cannot be found" (QR code linked to no book) | Error state of S-F02-02 (FR-02-16; AD-UC-06 s2) |
| "Select at least one physical book" | Validation state of S-F02-03 (FR-02-17; AD-UC-10 s2) |
| "Books left out: no QR code" and "No label sheet produced" | States of S-F02-03 (FR-02-18; AD-UC-10 s3, d4 [No]) |
| "Every physical book already has a printed label" (MSG-11) | Empty state of S-F02-03 (FR-02-23; AD-UC-10 s16) |
| "No book has a printed label yet" | Empty state of the «Đã in nhãn» filter on S-F02-03 (FR-02-25; AD-UC-10 s18) |
| "No reported reviews waiting" | Empty state of S-F02-04 (FR-02-19; AD-UC-13 s3) |
| Review removed / report dismissed, list refreshed | Success states of S-F02-04 (FR-02-10, FR-02-20; AD-UC-13 s5, s7) |
| "No books found, choose another format" | Empty state of S-F03-01 (FR-03-23; AD-UC-03 s3) |
| Status, progress or preference update rejected (saved data kept) | Error — invalid progress and Error — invalid preferences states of S-F03-02 (FR-03-22; AD-UC-07 s10) |
| Updated history or preferences shown | Success state of S-F03-02 (FR-03-01, FR-03-05; AD-UC-07 s6, s9) |
| "No books saved yet" | Empty state of S-F03-03 (FR-03-25; AD-UC-12 s5) |
| "Shelf location unavailable, ask library staff" for one saved book (MSG-06) | Warning state of that row of S-F03-03, a Row notice (FR-01-07; AD-UC-12 s6) |
| "Book no longer in the library catalogue" for one saved book (MSG-18, remove only) | "Not in catalogue" state of that row of S-F03-03 (FR-03-26; AD-UC-12 s10) |
| «Đã sửa» on a reported review edited by its author | Part of the queue card and detail of S-F02-04 (FR-02-14; AD-UC-13 s4) |
| Saved book removed, list refreshed | Success state of S-F03-03 (FR-03-08; AD-UC-12 s8) |
| Chatbot "no results, try other terms or subjects" | Reply state of S-F03-06 (FR-03-16; AD-UC-08 s7) |
| "AI search temporarily unavailable, use the format filter" | Error state of S-F03-06 with a link to S-F03-01 (FR-03-17; AD-UC-08 s4) |
| Popular books with "Set your reading preferences" prompt | State of S-F03-07 with a link to S-F03-02 (FR-03-19; AD-UC-09 s3) |
| Trending books added to a short list | Content rule of S-F03-07 (FR-03-20; AD-UC-09 s4) |
| "No book can be recommended yet" | Empty state of S-F03-07 (FR-03-11; AD-UC-09 s6) |
| Chatbot question left blank | Error — empty question state of S-F03-06 (FR-03-09; AD-UC-08 s9) |
| Existing OPAC catalogue / search results, Book Detail, main menu, personal area | Existing OPAC pages outside the product: entry points only. The product adds links to them (S-F01-01, S-F01-02, S-F02-01, S-F03-01, S-F03-02, S-F03-03, S-F03-06, S-F03-07, S-F00-01) |
| Online book page and PDF download | Existing current-OPAC page: an exit from S-F03-01 (AD-UC-03 r3) |
| Phone camera and the browser print dialog | Belong to the phone and the browser, not to the product (AD-UC-06 r1, AD-UC-10 a5) |
| Generate QR codes after the daily catalogue sync | Time-triggered, no user interface (FR-02-07; AD-UC-10 t1, s6, s7) |
| Record that a book's QR label was printed | Background step after staff choose "Đã in xong" in M-F02-03-01 (not when the sheet is produced), no user interface of its own; the book then leaves the S-F02-03 list (FR-02-08; AD-UC-10 s13) |
| Count QR scans | Background step when the QR page opens, no user interface (FR-02-06; AD-UC-06 s3) |
| History entries from synced loans | Time-triggered after the daily loan sync, no user interface (FR-03-03, FR-04-10; AD-UC-07 t1, s11, s12) |
| Anonymous online-book read log and history entry when an online book is opened | Background steps when the reader opens an online book from S-F03-01 (FR-03-13, FR-03-02; AD-UC-03 s4, s5, AD-UC-07 e1, s13) |
| Saving chatbot messages and replies | Background, no user interface (FR-03-10; AD-UC-08 s2, s5) |
| AI search and recommendation scoring | Background inside the system, no user interface (FR-03-09, FR-03-11; AD-UC-08 a1, AD-UC-09 a1) |
| Generating and emailing the OTP, invalidating an old OTP | Background, no user interface (FR-04-04; AD-UC-11 s3, s4, s12) |
| Audit entries for reader and staff sign-in, label printing and review removal | Background, no user interface (FR-04-12; AD-UC-11 s8, AD-UC-10 s5 and s15, AD-UC-13 s6 and s12) |
| UC-15 Sync data from the library internal system | Time-triggered, no user interface (FR-04-09, FR-04-10, FR-04-11, FR-01-05; AD-UC-15) |
| Digital floor plan preparation, deployment, automated tests | Work of the project team, no screen (FR-01-04, FR-04-13, FR-04-14) |
| S-F03-04, S-F03-05 | Retired IDs from an old draft (Saved books list, Advanced filter panel). Never reused |
| M-F03-06-01, M-F03-07-01, M-F00-Err, S-F00-01S, S-F00-04, M-F00-02 | Old draft IDs, replaced by M-F00-01, an error state of S-F00-03, S-F00-03 and S-F04-01. M-F00-02 "Staff sign-in required" is dropped: staff sign in before the staff page opens |
| Floating chatbot widget, "Reader Dashboard" | In no FR or activity diagram; entry points are plain links on OPAC pages |
| Online book viewer and PDF download on this platform | Won't (W0 Table 3; FR-03-15) |
| Access formats shown on the book detail page | Won't (W0 Table 3; FR-03-14) |
| Online reader account registration, Google sign-in, linking an online account to a library card | Won't (W0 Table 3; FR-04-02, FR-04-03, FR-04-05, FR-04-06) |
| Staff screen to edit floor plans and rooms | Won't (W0 Table 3) |
| Full librarian / admin workspace | Won't (W0 Table 3); staff have only the minimal staff page S-F04-01 |
| Keyword search | Won't (W0 Table 3); already on the current OPAC |
| Borrowing, returning and renewing loans; editing shelf codes and layout | Won't (W0 Table 3); stays in the library's internal system |
| Reviews report or dashboard for library staff | Won't (W0 Table 3) |
| Error tracking, health check and alerts dashboard | Won't (W0 Table 3; FR-04-15) |
| Like / dislike rating, list of books in a room, copy availability, collection status filter | Won't (W0 Table 3); not rebuilt |

## Activity diagram actions mapped to screens

Every node in the Reader and On-site Staff lanes of AD-UC-01 to AD-UC-14: actions, calls to other use cases and actor decisions. Merge nodes (`m*`), start and final nodes are not actions and are left out. The Library Internal System lane (i1) and the Email Service lane (e1, e2) in AD-UC-11 are outside systems and have no screen.

| AD | Node | Actor action | Screen / modal |
|---|---|---|---|
| AD-UC-01 | r1 | Open a book's detail page and request its shelf location | Entry: existing OPAC Book Detail → S-F01-01 |
| AD-UC-01 | d3 | What does the reader do next? | S-F01-01 |
| AD-UC-01 | r2 | Request the library map for the book's room | S-F01-01 → S-F01-02 |
| AD-UC-01 | c1 | Save the book to my list (UC-12) | S-F01-01 ("Save to my list") |
| AD-UC-01 | d6 | Save the book anyway? | S-F01-01 (shelf location unavailable) |
| AD-UC-01 | c2 | Save the book to my list (UC-12) | S-F01-01 ("Save to my list", shelf location unavailable) |
| AD-UC-02 | r1 | Request the digital library map | S-F01-02 (from the OPAC main menu link or S-F01-01) |
| AD-UC-02 | d4 | What does the reader do next? | S-F01-02 |
| AD-UC-02 | r2 | Request to view another floor | S-F01-02 |
| AD-UC-02 | r3 | Select a reading room on the map | S-F01-02 |
| AD-UC-02 | d6 | What does the reader do next? (no floor plan shown) | S-F01-02 (Warning — selected floor unavailable) |
| AD-UC-03 | r1 | Ask to filter books by access format | S-F03-01 (from the OPAC catalogue / search results link) |
| AD-UC-03 | r2 | Choose an access format: Online, Physical or Both | S-F03-01 |
| AD-UC-03 | d2 | What does the reader do next? | S-F03-01 |
| AD-UC-03 | r4 | Open another page of the results | S-F03-01 (Pagination) |
| AD-UC-03 | r3 | Open an online book from the results | S-F03-01 → exit: online book on the current OPAC |
| AD-UC-03 | c1 | View book shelf location (UC-01) | S-F03-01 → existing OPAC Book Detail → S-F01-01 |
| AD-UC-04 | r1 | Request a review action on a book | S-F02-01 (or S-F02-02 when called from UC-06) |
| AD-UC-04 | d1 | Sign in now? | M-F00-01 |
| AD-UC-04 | c1 | Sign in (UC-11) | S-F00-01 → S-F00-02 → back to S-F02-01 / S-F02-02 |
| AD-UC-04 | d2 | Which action? | S-F02-01 / S-F02-02 |
| AD-UC-04 | r8 | Ask to sign in to edit or delete own review | S-F02-01 / S-F02-02 (Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn») |
| AD-UC-04 | d10 | Sign in now? | M-F00-01 |
| AD-UC-04 | c2 | Sign in (UC-11) | S-F00-01 → S-F00-02 → back to S-F02-01 / S-F02-02 |
| AD-UC-04 | r6 | Choose to post under own name or anonymously | S-F02-01 / S-F02-02 (Checkbox «Đăng ẩn danh») |
| AD-UC-04 | r7 | Choose to show own name or post anonymously | S-F02-01 / S-F02-02 (Checkbox «Đăng ẩn danh») |
| AD-UC-04 | r2 | Submit a new review text | S-F02-01 / S-F02-02 (review form) |
| AD-UC-04 | r3 | Submit an edited text of own review | S-F02-01 / S-F02-02 |
| AD-UC-04 | r4 | Choose own review to delete | S-F02-01 / S-F02-02 |
| AD-UC-04 | d6 | Confirm the deletion? | M-F02-01-01 |
| AD-UC-04 | r5 | Cancel the deletion | M-F02-01-01 |
| AD-UC-05 | r1 | Ask to see the reviews of a book | Entry: existing OPAC Book Detail "Reviews" → S-F02-01 |
| AD-UC-05 | d4 | What does the reader do next? | S-F02-01 |
| AD-UC-05 | r2 | Ask for the next page of reviews | S-F02-01 |
| AD-UC-05 | c1 | Report a review (UC-14) | S-F02-01 |
| AD-UC-05 | c2 | Write a review (UC-04) | S-F02-01 (review panel) |
| AD-UC-05 | c3 | Edit own review (UC-04) | S-F02-01 |
| AD-UC-05 | c4 | Delete own review (UC-04) | S-F02-01 → M-F02-01-01 |
| AD-UC-05 | c5 | Sign in to edit or delete own review (UC-04) | S-F02-01 (Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn») → M-F00-01 |
| AD-UC-06 | r1 | Scan the QR code on a physical book | Entry: phone camera → S-F02-02 |
| AD-UC-06 | d2 | What does the reader do next? | S-F02-02 |
| AD-UC-06 | r2 | Ask for the next page of reviews | S-F02-02 ("Xem thêm đánh giá") |
| AD-UC-06 | c1 | Write a review (UC-04) | S-F02-02 (review form) |
| AD-UC-06 | c2 | Edit own review (UC-04) | S-F02-02 |
| AD-UC-06 | c3 | Delete own review (UC-04) | S-F02-02 → M-F02-01-01 |
| AD-UC-06 | c4 | Sign in to edit or delete own review (UC-04) | S-F02-02 (Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn») → M-F00-01 |
| AD-UC-07 | r1 | Open reading history and preferences | S-F03-02 (from the OPAC personal area link, or «Sở thích» on S-F03-07) |
| AD-UC-07 | d1 | Sign in now? | M-F00-01 |
| AD-UC-07 | c1 | Sign in (UC-11) | S-F00-01 → S-F00-02 → back to S-F03-02 |
| AD-UC-07 | d2 | What does the reader do? | S-F03-02 |
| AD-UC-07 | r2 | Submit the reading status and progress of a book | S-F03-02 |
| AD-UC-07 | r3 | Submit updated reading preferences | S-F03-02 |
| AD-UC-08 | r1 | Send an inquiry message to the chatbot | S-F03-06 |
| AD-UC-08 | d1 | Sign in now? | M-F00-01 |
| AD-UC-08 | c1 | Sign in (UC-11) | S-F00-01 → S-F00-02 → back to S-F03-06 |
| AD-UC-08 | d4 | What does the reader do next? | S-F03-06 |
| AD-UC-08 | c2 | View book shelf location (UC-01) | S-F03-06 → existing OPAC Book Detail → S-F01-01 |
| AD-UC-08 | c3 | Filter books by access format (UC-03) | S-F03-06 → S-F03-01 |
| AD-UC-08 | r2 | Open an online book from the reply on the OPAC | S-F03-06 → existing OPAC Book Detail (exit) |
| AD-UC-08 | r3 | Send the same question again («Thử lại») | S-F03-06 (Error — send failed, MSG-20 with «Thử lại») |
| AD-UC-09 | r1 | Open the recommendations section | S-F03-07 (from the OPAC main menu link) |
| AD-UC-09 | d1 | Sign in now? | M-F00-01 |
| AD-UC-09 | c1 | Sign in (UC-11) | S-F00-01 → S-F00-02 → back to S-F03-07 |
| AD-UC-09 | r2 | View the recommended books | S-F03-07 |
| AD-UC-09 | d4 | What does the reader do next? | S-F03-07 |
| AD-UC-09 | c2 | View book shelf location (UC-01) | S-F03-07 → existing OPAC Book Detail → S-F01-01 |
| AD-UC-09 | c3 | Update reading preferences (UC-07) | S-F03-07 → S-F03-02 → back to S-F03-07 |
| AD-UC-09 | r3 | Open a recommended online book on the OPAC | S-F03-07 → existing OPAC Book Detail (exit) |
| AD-UC-10 | a0 | Open the staff page | S-F04-01 (signed in) or S-F00-03 (no staff session) |
| AD-UC-10 | a3 | Sign in with the internal library account | S-F00-03 → S-F04-01 |
| AD-UC-10 | d1 | Try again? | S-F00-03 (error state) |
| AD-UC-10 | a10 | Open QR label printing | S-F04-01 («In nhãn mã QR») → S-F02-03 |
| AD-UC-10 | a1 | Select physical books in the list | S-F02-03 (opened from S-F04-01) |
| AD-UC-10 | d7 | Select books on another page? | S-F02-03 (Pagination) |
| AD-UC-10 | a6 | Open another page of the list | S-F02-03 (Pagination) |
| AD-UC-10 | a2 | Ask to print labels for the selected books («In nhãn») | S-F02-03 |
| AD-UC-10 | a4 | Receive the printable QR label sheet | M-F02-03-01 |
| AD-UC-10 | a5 | Print the QR code labels | M-F02-03-01 (Print button; browser print dialog) |
| AD-UC-10 | d9 | Did the labels print correctly? | M-F02-03-01 |
| AD-UC-10 | a8 | Confirm that the sheet was printed | M-F02-03-01 ("Đã in xong" button) |
| AD-UC-10 | a9 | Close the label sheet without confirming the print («Đóng») | M-F02-03-01 ("Đóng" button) → S-F02-03 |
| AD-UC-10 | d11 | Print another sheet? | S-F02-03 |
| AD-UC-10 | d12 | Select other books? | S-F02-03 (warning state) |
| AD-UC-10 | d13 | Which books does the staff member want? | S-F02-03 (Segmented control «Chưa in nhãn» / «Đã in nhãn») |
| AD-UC-10 | d17 | Show the books already labelled instead? Asked on the empty list | S-F02-03 (Empty state MSG-11; Segmented control «Đã in nhãn») |
| AD-UC-10 | d18 | Show the books awaiting a label instead? Asked on the empty «Đã in nhãn» list | S-F02-03 (Empty state of «Đã in nhãn»; Segmented control «Chưa in nhãn») |
| AD-UC-10 | d19 | Which books does the staff member want? Asked on the «Đã in nhãn» list that has books | S-F02-03 (Segmented control «Chưa in nhãn» / «Đã in nhãn») |
| AD-UC-10 | a11 | Ask to see the books whose label is already printed («Đã in nhãn») | S-F02-03 |
| AD-UC-10 | a12 | Select the books to reprint, on any page of the list | S-F02-03 |
| AD-UC-10 | a13 | Ask to reprint labels for the selected books («In lại nhãn») | S-F02-03 |
| AD-UC-10 | a14 | Print the reprinted labels | M-F02-03-01 (Print button; browser print dialog) |
| AD-UC-10 | d16 | Did the reprinted labels print correctly? | M-F02-03-01 |
| AD-UC-10 | a15 | Confirm that the sheet was printed | M-F02-03-01 ("Đã in xong" button) |
| AD-UC-10 | a16 | Close the label sheet without confirming the print («Đóng») | M-F02-03-01 ("Đóng" button) → S-F02-03 |
| AD-UC-10 | d8 | Sign out? | S-F04-01, S-F02-03, S-F02-04 (header "Đăng xuất") |
| AD-UC-10 | a7 | Ask to end the staff session («Đăng xuất») | S-F04-01, S-F02-03, S-F02-04 → S-F00-03 |
| AD-UC-11 | r1 | Submit the library card number | S-F00-01 |
| AD-UC-11 | d7 | Try another card number? | S-F00-01 (error state MSG-17: type another number, or «Huỷ») |
| AD-UC-11 | d6 | Enter the code or request a new OTP? | S-F00-02 |
| AD-UC-11 | r2 | Submit the OTP received by email | S-F00-02 |
| AD-UC-11 | d5 | Request a new OTP? | S-F00-02 |
| AD-UC-11 | r3 | Request a new OTP | S-F00-02 |
| AD-UC-12 | d1 | Sign in now? | M-F00-01 |
| AD-UC-12 | c1 | Sign in (UC-11) | S-F00-01 → S-F00-02 → back to S-F01-01 / S-F03-03 |
| AD-UC-12 | d2 | Which action? | S-F01-01 (Save) / S-F03-03 (view list); the list is first reached by the "Saved books" link on the OPAC personal area |
| AD-UC-12 | r2 | Ask to save a physical book to the saved books list | S-F01-01 |
| AD-UC-12 | r3 | Open the saved books list | S-F03-03 |
| AD-UC-12 | d6 | Remove a saved book? | S-F03-03 |
| AD-UC-12 | r4 | Ask to remove a book from the saved books list | S-F03-03 |
| AD-UC-13 | a0 | Open the staff page | S-F04-01 (signed in) or S-F00-03 (no staff session) |
| AD-UC-13 | a2 | Sign in with the internal library account | S-F00-03 → S-F04-01 |
| AD-UC-13 | d1 | Try again? | S-F00-03 (error state) |
| AD-UC-13 | a1 | Open the reported reviews | S-F04-01 → S-F02-04 |
| AD-UC-13 | a3 | Select a reported review | S-F02-04 |
| AD-UC-13 | d3 | Does the review violate the rules? | S-F02-04 |
| AD-UC-13 | a4 | Ask to remove the review | S-F02-04 |
| AD-UC-13 | d4 | Confirm the removal? | M-F02-04-01 |
| AD-UC-13 | a5 | Dismiss the report | S-F02-04 |
| AD-UC-13 | d5 | Handle another reported review? | S-F02-04 |
| AD-UC-13 | d7 | Sign out? | S-F02-04, S-F04-01 (header "Đăng xuất") |
| AD-UC-13 | a6 | Ask to end the staff session («Đăng xuất») | S-F02-04, S-F04-01 → S-F00-03 |
| AD-UC-14 | r1 | Ask to report a review | S-F02-01 |
| AD-UC-14 | d1 | Sign in now? | M-F00-01 |
| AD-UC-14 | c1 | Sign in (UC-11) | S-F00-01 → S-F00-02 → back to S-F02-01 |
| AD-UC-14 | r2 | Submit the report for the selected review | M-F02-01-02 |
| AD-UC-14 | d4 | Confirm the report? | M-F02-01-02 |
| AD-UC-14 | r3 | Cancel the report («Huỷ») | M-F02-01-02 («Huỷ») → back to S-F02-01 |

Total: 127 actor-lane nodes in 14 activity diagrams (recounted by script on 07/12/2026: AD-UC-02 d6, AD-UC-08 r3, AD-UC-10 d17, d18, d19, AD-UC-14 d4 and r3 were in the diagrams but missing from this table and are now mapped. Recounted on 06/12/2026: AD-UC-11 d7, in the diagram since AD-UC-11 v1.5, was missing from this table and is now mapped; AD-UC-05 c5 and AD-UC-06 c4, the sign-in link for an own review, were added to the activity diagrams on 06/12/2026; the merge `mD` removed from AD-UC-06 was never a row). Before that: 117 (5 added on 03/12/2026: AD-UC-01 d6, c2; AD-UC-04 r8, d10, c2). Before that: 112 (AD-UC-15 has no person lane), all on a listed screen or modal (recounted by script on 23/11/2026: 92 before that day's changes, the earlier figure 89 was a miscount; 10 added on 23/11/2026: AD-UC-01 c1, AD-UC-03 r4, AD-UC-04 r6, r7, AD-UC-05 c2, c3, c4, AD-UC-10 a10, d11, d12; 8 added for the reprint: AD-UC-10 d13, a11, a12, a13, a14, d16, a15, a16; later on 23/11/2026: AD-UC-08 r2, AD-UC-09 r3 and AD-UC-11 d6 added, AD-UC-12 r1 removed).

## Checks before you save

- [x] Every Screen ID is unique. No ID is used for two different screens.
      15 IDs, all unique. Retired IDs S-F03-04 and S-F03-05 are not reused. Modals have their own `M-` IDs.
- [x] No row is a state (error, empty, loading, success) or a confirmation modal.
      All 15 rows are places the actor navigates to. 43 messages and states are listed under "What is deliberately not a screen"; the 5 confirmation and question dialogs are under "Modals and overlays".
- [x] Every Must use case has at least one screen, or a note saying it has no user interface
      (for example a time-triggered activity).
      Must UCs UC-01 (S-F01-01, S-F01-02), UC-02 (S-F01-02), UC-04 (S-F02-01, S-F02-02), UC-05 (S-F02-01), UC-06 (S-F02-02), UC-10 (S-F04-01, S-F02-03, S-F00-03) and UC-11 (S-F00-01, S-F00-02) all have screens. The time-triggered QR generation of UC-10 has a no-UI note. UC-15 (Must, FR-04-09) is started by time and has no user interface (AD-UC-15).
- [x] Every actor action in the activity diagrams maps to a screen in this list.
      127 of 127 Reader and On-site Staff lane nodes of AD-UC-01 to AD-UC-14 are mapped to a listed screen or modal (section above).
- [x] Every screen serves at least one FR. A screen that serves none is out of scope or a missing FR.
      Every row cites at least one W1 FR of its own use case, and the FRs of every row equal the FR table of the screen's spec (06/12/2026).

## Change log

| Version | Date | Change |
|---|---|---|
| v1.0 | 08/11/2026 | First version. |
| v1.1 | 23/11/2026 | Version of 23/11/2026. Content of 03/12/2026 was added later without a version change. |
| v1.2 | 06/12/2026 | AD-UC-11 d7 mapped to S-F00-01, AD-UC-05 c5 to S-F02-01 and AD-UC-06 c4 to S-F02-02 (120 of 120 nodes); state names of S-F01-01, S-F01-02 and S-F03-03 follow their specs (Warning states; "already saved"; "Not in catalogue"); column "Use cases / FRs served" made equal to the FR table of every screen spec, with FR-04-08 and FR-04-20 marked "shared"; FR-02-22, FR-03-02, FR-03-04 listed as Could parts; MSG-20 named next to MSG-04; stale reference to W1 workbook rows removed. |
| v1.3 | 06/12/2026 | Node texts in "Activity diagram actions mapped to screens" follow the reworded activity diagrams (drawing rule: business verbs, screen labels only inside «»): AD-UC-03 r1, AD-UC-08 r2, AD-UC-10 a2, a7, a9, a11, a13, a16, AD-UC-12 r2, r4, AD-UC-13 a4, a6, AD-UC-14 r1. Node IDs, screens and the count of 120 nodes unchanged. |
| v1.4 | 06/12/2026 | Feature of S-F00-01, S-F00-02 and S-F00-03 is F-04, as README §4 says (it was written F-00, which is not a feature of W0 Table 2); FR-04-23 added to the S-F00-03 row, as in its spec §7. |
| v1.5 | 07/12/2026 | The Email Service lane of AD-UC-11 (e1, e2) is named with the Library Internal System lane as an outside system without a screen ([ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md)). Screens and the count of 120 nodes unchanged. |
| v1.6 | 07/12/2026 | Purpose of M-F02-03-01 reworded into whole sentences; the label of «Modern Business Ethics» in the mockup shows the same shelf location as the list; the decision row names who decided. |
| v1.7 | 07/12/2026 | Priorities of 07/12/2026 ([W4](../function-list/w4-priorities.md#decisions)): S-F02-04 Should, S-F03-02 Could; the note on Could parts follows. FR-04-24 and FR-04-25 on S-F00-01 and S-F00-02. |
| v1.8 | 07/12/2026 | Message states: the Empty state of S-F03-07 (AD-UC-09 s6), the empty-question state of S-F03-06 (AD-UC-08 s9) and the separate invalid-preferences state of S-F03-02. The new nodes are in the system lane, so the count of actor-lane nodes is unchanged. Seven actor-lane nodes that were in the diagrams but not in the table are mapped (AD-UC-02 d6, AD-UC-08 r3, AD-UC-10 d17, d18, d19, AD-UC-14 d4, r3): 127 of 127 nodes. |

## Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Where do On-site Staff sign in, and is a staff sign-in modal needed? | Staff sign in on S-F00-03 before the staff page opens (FR-04-08); after sign-in S-F04-01 opens (FR-04-07). The modal M-F00-02 "Staff sign-in required" is dropped. Decided by Chi. | 08/11/2026 | [ad-uc-10.md](../activity/ad-uc-10.md), [ad-uc-13.md](../activity/ad-uc-13.md); [screen-spec-s-f00-03.md](screens/specs/screen-spec-s-f00-03.md), [screen-spec-s-f04-01.md](screens/specs/screen-spec-s-f04-01.md) |
| DEC-02 | Is the staff page a product screen? | Yes: S-F04-01 Staff page (F-04, FR-04-07) with "Print QR labels" and "Reported reviews". Confirmed by the group on 22/11/2026. | 08/11/2026 | [screen-spec-s-f04-01.md](screens/specs/screen-spec-s-f04-01.md); AD-UC-10, AD-UC-13 section 5 |
| DEC-03 | Where does the reader save a book? | On S-F01-01, for physical books only (FR-03-06); "Saved" and "Already saved" are states of S-F01-01. There is no direct link from there to the saved list; the reader opens "Saved books" from the OPAC personal area. Confirmed by the group on 22/11/2026. | 08/11/2026 | [screen-spec-s-f01-01.md](screens/specs/screen-spec-s-f01-01.md), [screen-spec-s-f03-03.md](screens/specs/screen-spec-s-f03-03.md); [ad-uc-12.md](../activity/ad-uc-12.md) section 5 |
| DEC-04 | Is the printable QR label sheet a separate page? | No: it is the modal M-F02-03-01 on S-F02-03, with a Print button (FR-02-08). The browser print dialog is not a product screen. Confirmed by the group on 22/11/2026. | 08/11/2026 | [screen-spec-s-f02-03.md](screens/specs/screen-spec-s-f02-03.md); [ad-uc-10.md](../activity/ad-uc-10.md) section 5 |
| DEC-05 | Is the access-format filter part of the OPAC advanced filter panel? | No: S-F03-01 is a product page over the whole synced catalogue, reached by a link from the OPAC catalogue and search results (FR-03-12-FE). Confirmed by the group on 22/11/2026. | 08/11/2026 | [screen-spec-s-f03-01.md](screens/specs/screen-spec-s-f03-01.md); [w1-function-list.md](../function-list/w1-function-list.md) FR-03-12 |
| DEC-06 | How do readers reach the F-03 screens and the sign-in screen from the OPAC? | Plain new links on existing OPAC pages (catalogue and search results, main menu, personal area, "Sign in"); no floating chat widget and no "Reader Dashboard". The library agreed to the links on 23/11/2026. Confirmed by the group on 22/11/2026. | 08/11/2026 | [screen-spec-s-f00-01.md](screens/specs/screen-spec-s-f00-01.md); [screen-transition.md](screen-transition.md) |
| DEC-07 | How is a screen's priority set? | The highest effective priority in W4 among the FRs of the screen's own use cases; rules borrowed from other use cases (FR-04-08, FR-01-07) do not raise it. Confirmed by the group on 22/11/2026. | 08/11/2026 | [w4-priorities.md](../function-list/w4-priorities.md) |
| DEC-08 | Close the gap left by S-F03-04 and S-F03-05? | No. S-F03-04 and S-F03-05 are retired and never reused; S-F03-06 and S-F03-07 keep their IDs. Confirmed by the group on 22/11/2026. | 08/11/2026 | [README.md](../../README.md) section 4 |
