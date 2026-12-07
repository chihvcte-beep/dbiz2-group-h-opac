# W1 Function List: Group H Library Core System

Every functional requirement (FR) of the product, with its acceptance criterion, source, dependencies, priority and the work items it splits into. **This file is the source of truth for FRs** from 23/11/2026. Each L3 row carries its size (S = 4, M = 8, L = 16 base hours); each L2 its function-point type. It holds no person-hours and no money: those are in W2, which AI agents do not read when they build.

| Field | Value |
|---|---|
| Version | v1.7 · 07/12/2026 (work items of FR-04-25 name the time a new OTP can be requested, DEC-20); v1.6 · 07/12/2026 (FR-04-24 and FR-04-25 added; priorities of 9 FRs changed in W4; FR-04-11 depends on FR-04-10 only when it is built, DEC-13; the OTP limit of FR-04-25 confirmed by the library, DEC-14; criterion of FR-04-01 names the exceptions of FR-04-22 and FR-04-25, DEC-15; FR-03-20 depends on FR-04-10, DEC-19); v1.5 · 07/12/2026 (the criterion of FR-04-11 names FR-03-03); v1.4 · 07/12/2026 (source traces of FR-04-04 and FR-04-16 name the Email Service; no criterion changed); v1.3 · 06/12/2026 (file renamed from fr-list.md) |
| Exported from | Sheets W1_FunctionList and W4_Prioritization of [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx) (frozen, read-only). Effective priorities and every priority change with its reason: [W4](w4-priorities.md). |
| Counts | 86 FRs (L2) · 145 work items (L3) · Must 36, Should 18, Could 25, Won't 7 |
| How to change | Edit the FR here, in the same commit add the row to the [Decisions](#decisions) section of this file that explains it, change W4 if the priority moved, and tell the cost owner to recompute W2, W5 and W6. Never reuse a removed FR ID. |

## How to read an FR

- **ID** `FR-<feature>-<nn>`. Work items (L3) add the layer: `-FE` screen, `-BE` server, `-INT` integration.
- **Criterion** is written in EARS form (WHEN / IF … THEN … the system SHALL …).
- **Priority** is the effective priority after the W4 review. Rules R1–R4 are in [Priority rules](w4-priorities.md#priority-rules).
- **Won't** rows stay in the list so their IDs are never reused; they are out of scope, see [w0-scope.md](w0-scope.md#table-3-wont-have).
- **Size** of an L3 row: S = 4, M = 8, L = 16 base hours. "EARS vague" marks the rows whose criterion needs a person to reason the answer out (verification factor 0.40 instead of 0.15).
- **FP type** of an L2: EI, EO, EQ or NC (not countable: a rule inside another transaction). Data functions are in [W0 Table 4](w0-scope.md#table-4-data-functions).
- **Hidden work** = Yes marks technical work no user asked for directly (floor plan, sync, deploy, tests).

## Summary

| FR | Name | Feature | Use cases | Priority |
|---|---|---|---|---|
| [FR-01-01](#fr-01-01) | View book shelf location | F-01 | UC-01 | Must |
| [FR-01-02](#fr-01-02) | Browse the digital library map | F-01 | UC-02 | Must |
| [FR-01-03](#fr-01-03) | Show a book's room on the map | F-01 | UC-01, UC-02 | Could |
| [FR-01-04](#fr-01-04) | Prepare the digital floor plan | F-01 | – | Must |
| [FR-01-05](#fr-01-05) | Check room codes against the internal system | F-01 | UC-15 | Should |
| [FR-01-06](#fr-01-06) | Show that an online-only book has no shelf location | F-01 | UC-01 | Must |
| [FR-01-07](#fr-01-07) | Handle a missing or inconsistent shelf location | F-01 | UC-01, UC-12 | Must |
| FR-01-08 | *Not used: numbering jumped from FR-01-07 to FR-01-09 on 01/11/2026; never reuse* | F-01 | – | – |
| [FR-01-09](#fr-01-09) | Handle a room not found on the floor plan | F-01 | UC-01, UC-02 | Could |
| [FR-01-10](#fr-01-10) | Handle an unavailable floor plan | F-01 | UC-01, UC-02 | Must |
| [FR-01-11](#fr-01-11) | Select a reading room on the map | F-01 | UC-02 | Must |
| [FR-02-01](#fr-02-01) | Write a book review | F-02 | UC-04 | Must |
| [FR-02-02](#fr-02-02) | View book reviews | F-02 | UC-05 | Must |
| [FR-02-03](#fr-02-03) | Edit own review | F-02 | UC-04 | Could |
| [FR-02-04](#fr-02-04) | Delete own review | F-02 | UC-04 | Could |
| [FR-02-05](#fr-02-05) | Open book information and reviews via QR code | F-02 | UC-06 | Must |
| [FR-02-06](#fr-02-06) | Count QR code scans | F-02 | UC-06 | Could |
| [FR-02-07](#fr-02-07) | Generate QR codes for new physical books | F-02 | UC-10 | Must |
| [FR-02-08](#fr-02-08) | Print QR code labels | F-02 | UC-10 | Must |
| [FR-02-09](#fr-02-09) | Report a review that breaks the rules | F-02 | UC-14 | Should |
| [FR-02-10](#fr-02-10) | Review and remove reported reviews | F-02 | UC-13 | Should |
| [FR-02-11](#fr-02-11) | Reject invalid review actions | F-02 | UC-04 | Must |
| [FR-02-12](#fr-02-12) | Confirm review changes | F-02 | UC-04 | Must |
| [FR-02-13](#fr-02-13) | Hide removed reviews from the list | F-02 | UC-05 | Must |
| [FR-02-14](#fr-02-14) | View the reported-reviews list | F-02 | UC-13 | Should |
| [FR-02-15](#fr-02-15) | End a review request with nothing to show | F-02 | UC-05 | Must |
| [FR-02-16](#fr-02-16) | Handle a QR code linked to no book | F-02 | UC-06 | Must |
| [FR-02-17](#fr-02-17) | Require at least one book for label printing | F-02 | UC-10 | Must |
| [FR-02-18](#fr-02-18) | Leave books without a QR code out of the label sheet | F-02 | UC-10 | Must |
| [FR-02-19](#fr-02-19) | Show an empty reported-reviews list | F-02 | UC-13 | Should |
| [FR-02-20](#fr-02-20) | Dismiss a report on a review that follows the rules | F-02 | UC-13 | Should |
| [FR-02-21](#fr-02-21) | Reject a duplicate report | F-02 | UC-14 | Could |
| [FR-02-22](#fr-02-22) | Post a review under the reader's name or anonymously | F-02 | UC-04, UC-06 | Could |
| [FR-02-23](#fr-02-23) | List physical books awaiting a QR label | F-02 | UC-10 | Must |
| [FR-02-24](#fr-02-24) | Reject a report on the reader's own review | F-02 | UC-14 | Could |
| [FR-02-25](#fr-02-25) | Reprint QR labels for labelled books | F-02 | UC-10 | Should |
| [FR-03-01](#fr-03-01) | View reading history | F-03 | UC-07 | Could |
| [FR-03-02](#fr-03-02) | Add a history entry when an online book is opened from this platform | F-03 | UC-07, UC-03 | Could |
| [FR-03-03](#fr-03-03) | Add history entries from borrowed physical books | F-03 | UC-07 | Could |
| [FR-03-04](#fr-03-04) | Mark reading status and progress | F-03 | UC-07 | Could |
| [FR-03-05](#fr-03-05) | Set reading preferences | F-03 | UC-07 | Could |
| [FR-03-06](#fr-03-06) | Save a physical book to a personal list | F-03 | UC-12 | Should |
| [FR-03-07](#fr-03-07) | View saved books with shelf locations | F-03 | UC-12 | Should |
| [FR-03-08](#fr-03-08) | Remove a saved book | F-03 | UC-12 | Should |
| [FR-03-09](#fr-03-09) | Search books by chatting with the AI chatbot | F-03 | UC-08 | Could |
| [FR-03-10](#fr-03-10) | Save chatbot conversations per reader | F-03 | UC-08 | Could |
| [FR-03-11](#fr-03-11) | Recommend books automatically | F-03 | UC-09 | Could |
| [FR-03-12](#fr-03-12) | Filter books by access format | F-03 | UC-03 | Should |
| [FR-03-13](#fr-03-13) | Log anonymous online-book reads | F-03 | UC-03 | Could |
| [FR-03-14](#fr-03-14) | View access formats of a book | F-03 | UC-03 | Won't |
| [FR-03-15](#fr-03-15) | Download the PDF of an online book | F-03 | UC-03 | Won't |
| [FR-03-16](#fr-03-16) | Reply when the chatbot finds no books | F-03 | UC-08 | Could |
| [FR-03-17](#fr-03-17) | Handle an unavailable AI service | F-03 | UC-08 | Could |
| [FR-03-18](#fr-03-18) | Prompt sign-in before chatting | F-03 | UC-08 | Could |
| [FR-03-19](#fr-03-19) | Recommend popular books when there is no reader data | F-03 | UC-09 | Could |
| [FR-03-20](#fr-03-20) | Top up short recommendation lists | F-03 | UC-09 | Could |
| [FR-03-21](#fr-03-21) | Prompt sign-in for recommendations | F-03 | UC-09 | Could |
| [FR-03-22](#fr-03-22) | Reject invalid reading history or preference updates | F-03 | UC-07 | Could |
| [FR-03-23](#fr-03-23) | Show no results for an access-format filter | F-03 | UC-03 | Should |
| [FR-03-24](#fr-03-24) | Reject saving a book twice | F-03 | UC-12 | Should |
| [FR-03-25](#fr-03-25) | Show an empty saved books list | F-03 | UC-12 | Should |
| [FR-03-26](#fr-03-26) | Show a saved book that is no longer in the catalogue | F-03 | UC-12 | Should |
| [FR-04-01](#fr-04-01) | Sign in with library card and email OTP | F-04 | UC-11 | Must |
| [FR-04-02](#fr-04-02) | Register or sign in with email OTP | F-04 | UC-11 | Won't |
| [FR-04-03](#fr-04-03) | Sign in with Google | F-04 | UC-11 | Won't |
| [FR-04-04](#fr-04-04) | Send and verify email OTP | F-04 | UC-11 | Must |
| [FR-04-05](#fr-04-05) | Link an online account to a library card | F-04 | UC-11 | Won't |
| [FR-04-06](#fr-04-06) | Reject linking when both profiles hold data | F-04 | UC-11 | Won't |
| [FR-04-07](#fr-04-07) | Sign in On-site Staff with internal library account | F-04 | UC-10, UC-13 | Must |
| [FR-04-08](#fr-04-08) | Enforce sign-in and staff access control | F-04 | UC-04, UC-07, UC-08, UC-09, UC-12, UC-14, UC-10, UC-13 | Must |
| [FR-04-09](#fr-04-09) | Sync catalogue, shelf placement and library layout | F-04 | UC-15 | Must |
| [FR-04-10](#fr-04-10) | Sync loan records | F-04 | UC-15 | Could |
| [FR-04-11](#fr-04-11) | Handle sync failures | F-04 | UC-15 | Should |
| [FR-04-12](#fr-04-12) | Keep an audit log | F-04 | UC-10, UC-11, UC-13, UC-15 | Must |
| [FR-04-13](#fr-04-13) | Deploy automatically | F-04 | – | Must |
| [FR-04-14](#fr-04-14) | Run automated tests on every change | F-04 | – | Must |
| [FR-04-15](#fr-04-15) | Monitor errors and availability | F-04 | – | Won't |
| [FR-04-16](#fr-04-16) | Handle a failed OTP email | F-04 | UC-11 | Must |
| [FR-04-17](#fr-04-17) | Limit incorrect OTP attempts | F-04 | UC-11 | Must |
| [FR-04-18](#fr-04-18) | Reject invalid staff sign-in | F-04 | UC-10, UC-13 | Must |
| [FR-04-19](#fr-04-19) | Show the remaining OTP attempts | F-04 | UC-11 | Should |
| [FR-04-20](#fr-04-20) | Handle a network or loading error | F-04 | – | Must |
| [FR-04-21](#fr-04-21) | Sign out of the staff page | F-04 | UC-10, UC-13 | Should |
| [FR-04-22](#fr-04-22) | Reject sign-in with a card that cannot be used | F-04 | UC-11 | Must |
| [FR-04-23](#fr-04-23) | End the staff session when the staff role is withdrawn | F-04 | UC-10, UC-13 | Must |
| [FR-04-24](#fr-04-24) | Return to the starting screen and continue the pending action after sign-in | F-04 | UC-11 (called by UC-04, UC-07, UC-08, UC-09, UC-12, UC-14) | Must |
| [FR-04-25](#fr-04-25) | Limit the OTPs sent for one library card | F-04 | UC-11 | Must |

## F-01 Book Location & Library Map

Readers see the exact shelf location of each book and browse a digital map of floors and reading rooms. Use cases: UC-01, UC-02.

<a id="fr-01-01"></a>

### FR-01-01 View book shelf location

| Field | Value |
|---|---|
| Criterion | WHEN a reader opens a book detail page and requests the shelf location, the system SHALL retrieve the format and physical location data of the book, and SHALL display the floor, room and shelf code of each physical copy whose floor, room and shelf codes are complete and consistent, one line per copy, the primary shelf location first. |
| Source trace | UC:UC-01; DFD L0: Book placement & library layout (EIF) |
| Depends on | FR-04-09 |
| Priority | Must |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-01-01-FE` · FE · S (4 h) · Screen: shelf location panel on the book detail page
- `FR-01-01-BE` · BE · S (4 h) · API: get floor, room and shelf code by book ID

<a id="fr-01-02"></a>

### FR-01-02 Browse the digital library map

| Field | Value |
|---|---|
| Criterion | WHEN the reader requests the digital library map, the system SHALL retrieve the synchronized floor and room data and display the available floors and reading rooms. WHEN the reader requests to view another floor, the system SHALL display the selected floor's map and its reading rooms. |
| Source trace | UC:UC-02; DFD L0: Book placement & library layout (EIF) |
| Depends on | FR-01-04; FR-04-09 |
| Priority | Must |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-01-02-FE` · FE · L (16 h) · Screen: interactive floor plan with floor switcher and clickable rooms
- `FR-01-02-BE` · BE · S (4 h) · API: list floors and rooms

<a id="fr-01-03"></a>

### FR-01-03 Show a book's room on the map

| Field | Value |
|---|---|
| Criterion | WHEN a reader requests the map of the room that holds a book, the system SHALL retrieve the floor plan of the book’s floor and display the library map with that room highlighted, and SHALL keep the shelf details visible. The book's floor and room are those of the primary shelf location, or of the first copy with a complete location when the primary one is incomplete. |
| Source trace | UC:UC-01; UC:UC-02 |
| Depends on | FR-01-01; FR-01-02 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-01-03-FE` · FE · M (8 h) · Screen: map view with highlighted room and deep link from book detail
- `FR-01-03-BE` · BE · S (4 h) · API: return room map coordinates with the shelf location

<a id="fr-01-04"></a>

### FR-01-04 Prepare the digital floor plan

| Field | Value |
|---|---|
| Criterion | The system SHALL provide a digital floor plan of every floor in which each reading room carries the same room code as the internal library system. |
| Source trace | W0 Table 4 note (floor plan is a fixed asset built once by the project team) |
| Depends on | – |
| Priority | Must |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-01-04-FE` · FE · L (16 h) · Asset: draw the digital floor plan of each floor and tag every room with its room code

<a id="fr-01-05"></a>

### FR-01-05 Check room codes against the internal system

| Field | Value |
|---|---|
| Criterion | WHEN a sync run finishes, the system SHALL report every room code on the floor plan that has no matching room code in the synced layout, and every synced room code that has no room on the floor plan. |
| Source trace | UC:UC-15; Derived: W0 Table 4 note (floor plan room codes must match the internal system) |
| Depends on | FR-01-04; FR-04-09 |
| Priority | Should |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-01-05-BE` · BE · M (8 h) · Job: compare synced room codes with floor plan room codes and report mismatches

<a id="fr-01-06"></a>

### FR-01-06 Show that an online-only book has no shelf location

| Field | Value |
|---|---|
| Criterion | IF a catalogue record indicates that a book is an electronic resource with no physical copy, THEN the system SHALL display that the book is available electronically and that no physical shelf location applies. |
| Source trace | UC:UC-01; PCCV (activity diagram edge case) |
| Depends on | FR-01-01 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-01-06-FE` · FE · S (4 h) · Message: available electronically, no physical shelf location

<a id="fr-01-07"></a>

### FR-01-07 Handle a missing or inconsistent shelf location

| Field | Value |
|---|---|
| Criterion | IF the floor, room or shelf code of a physical copy of a book is missing or inconsistent, THEN the system SHALL display that the shelf location is unavailable and direct the reader to library staff: in place of that copy's line when another copy has a complete location, or in place of all shelf details when no copy has one. |
| Source trace | UC:UC-01; UC:UC-12; PCCV (activity diagram edge case) |
| Depends on | FR-01-01 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-01-07-FE` · FE · S (4 h) · Message: shelf location unavailable, ask library staff
- `FR-01-07-BE` · BE · S (4 h) · Check that floor, room and shelf codes are complete and consistent

<a id="fr-01-09"></a>

### FR-01-09 Handle a room not found on the floor plan

| Field | Value |
|---|---|
| Criterion | IF the room code of a book is not found on the retrieved floor plan, THEN the system SHALL keep the shelf details visible and display that the room cannot be identified on the map. |
| Source trace | UC:UC-01; UC:UC-02; PCCV (activity diagram edge case) |
| Depends on | FR-01-03 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-01-09-FE` · FE · S (4 h) · Message: room cannot be identified on the map, shelf details kept

<a id="fr-01-10"></a>

### FR-01-10 Handle an unavailable floor plan

| Field | Value |
|---|---|
| Criterion | IF the digital floor plan is unavailable or unreadable, THEN the system SHALL display a map-unavailable message and SHALL retain any shelf-location details already displayed. |
| Source trace | UC:UC-01; UC:UC-02; PCCV (activity diagram edge case) |
| Depends on | FR-01-02 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-01-10-FE` · FE · S (4 h) · Message: map unavailable, shelf details kept

<a id="fr-01-11"></a>

### FR-01-11 Select a reading room on the map

| Field | Value |
|---|---|
| Criterion | WHEN the reader selects a reading room on the library map, the system SHALL highlight that room and display its room name, room code and floor. |
| Source trace | UC:UC-02; PCCV (activity diagram edge case) |
| Depends on | FR-01-02 |
| Priority | Must |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-01-11-FE` · FE · S (4 h) · Screen: highlight the selected room with its name, code and floor
- `FR-01-11-BE` · BE · S (4 h) · API: room details by room code


## F-02 Reviews & QR

Readers write, edit, delete and read reviews of books, including by scanning a QR code on a physical book, and On-site Staff print the QR labels and remove reviews that violate rules. Use cases: UC-04, UC-05, UC-06, UC-10, UC-13, UC-14.

<a id="fr-02-01"></a>

### FR-02-01 Write a book review

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader submits a review text for a book, the system SHALL check that the text is not empty, is at most 2,000 characters and is plain text, and SHALL save it against that book and that reader only if the check passes. |
| Source trace | UC:UC-04; DFD L0: Book review (ILF) |
| Depends on | FR-04-01; FR-04-08 |
| Priority | Must |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-02-01-FE` · FE · S (4 h) · Screen: review form
- `FR-02-01-BE` · BE · S (4 h) · API: validate and save review

<a id="fr-02-02"></a>

### FR-02-02 View book reviews

| Field | Value |
|---|---|
| Criterion | WHEN a reader opens the reviews of a book, the system SHALL display the reviews of that book one page at a time. IF more reviews exist after the displayed page, THEN the system SHALL allow the reader to request the next page. |
| Source trace | UC:UC-05; DFD L0: Book review (ILF) |
| Depends on | FR-02-01 |
| Priority | Must |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-02-02-FE` · FE · M (8 h) · Screen: paged review list
- `FR-02-02-BE` · BE · S (4 h) · API: list reviews with pagination

<a id="fr-02-03"></a>

### FR-02-03 Edit own review

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader submits an edited text for their own review, the system SHALL apply the same text check as FR-02-01, and SHALL replace the review text and keep the review linked to the same book only if the check passes. IF the review has open reports, THEN the system SHALL keep those reports open and SHALL mark the review as edited after it was reported. A review removed from public display can no longer be edited. |
| Source trace | UC:UC-04 (extension: edit own review, team decision); DFD L0: Book review (ILF) |
| Depends on | FR-02-01 |
| Priority | Could |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-02-03-FE` · FE · S (4 h) · Screen: edit action on own review
- `FR-02-03-BE` · BE · S (4 h) · API: update own review

<a id="fr-02-04"></a>

### FR-02-04 Delete own review

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader confirms the deletion of their own review, the system SHALL remove that review from public display and SHALL close the open reports of that review. |
| Source trace | UC:UC-04 (extension: delete own review, team decision); DFD L0: Book review (ILF) |
| Depends on | FR-02-01 |
| Priority | Could |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-02-04-FE` · FE · S (4 h) · Screen: delete action with confirmation on own review
- `FR-02-04-BE` · BE · S (4 h) · API: remove own review from public display

<a id="fr-02-05"></a>

### FR-02-05 Open book information and reviews via QR code

| Field | Value |
|---|---|
| Criterion | WHEN a reader scans the QR code on a physical book, the system SHALL open the information and review page of that book. |
| Source trace | UC:UC-06; DFD L0: Book QR codes (ILF) |
| Depends on | FR-02-07; FR-02-02 |
| Priority | Must |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-02-05-FE` · FE · S (4 h) · Screen: mobile landing page for a scanned QR code
- `FR-02-05-BE` · BE · S (4 h) · API: resolve QR code to book

<a id="fr-02-06"></a>

### FR-02-06 Count QR code scans

| Field | Value |
|---|---|
| Criterion | WHEN a QR code is scanned, the system SHALL increase the scan count of that QR code by one. |
| Source trace | UC:UC-06; DFD L0: Book QR codes (ILF), scan counts |
| Depends on | FR-02-05 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-06-BE` · BE · S (4 h) · Increase the scan counter on each QR code resolve

<a id="fr-02-07"></a>

### FR-02-07 Generate QR codes for new physical books

| Field | Value |
|---|---|
| Criterion | WHEN a physical book title that has never had a QR code appears in the synced catalogue, the system SHALL generate one unique QR code linked to that book title; all physical copies of the title share this code. A book that comes back to the catalogue after it was withdrawn (FR-04-09) keeps its existing QR code and SHALL not get a new one. |
| Source trace | UC:UC-10; DFD L0: Book QR codes (ILF); W0 Table 3 (no QR code for online-only books) |
| Depends on | FR-04-09 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-07-BE` · BE · M (8 h) · Job: generate and store a unique QR code for each new physical book

<a id="fr-02-08"></a>

### FR-02-08 Print QR code labels

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff select physical books and choose Print labels, the system SHALL produce a printable sheet of QR code labels for the selected books, 24 labels per A4 page, continuing on further A4 pages when more than 24 books are selected, and WHEN the staff confirm that the sheet was printed («Đã in xong»), the system SHALL record that a label has been printed for each book on the sheet. |
| Source trace | UC:UC-10 |
| Depends on | FR-02-07; FR-02-23; FR-04-07 |
| Priority | Must |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-02-08-FE` · FE · M (8 h) · Screen: staff page to select books and preview the label sheet
- `FR-02-08-BE` · BE · M (8 h) · API: build the printable label sheet (PDF)

<a id="fr-02-09"></a>

### FR-02-09 Report a review that breaks the rules

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in Reader submits a report for a selected review, the system SHALL save the report, associate it with that specific review and display a confirmation. |
| Source trace | UC:UC-14 |
| Depends on | FR-02-02; FR-04-01 |
| Priority | Should (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-02-09-FE` · FE · S (4 h) · Screen: Report action on a review
- `FR-02-09-BE` · BE · S (4 h) · API: save a report against a review

<a id="fr-02-10"></a>

### FR-02-10 Review and remove reported reviews

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff confirm the removal of a selected review from the reported-reviews list, the system SHALL remove that review from public display. |
| Source trace | UC:UC-13 |
| Depends on | FR-02-14 |
| Priority | Should (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-02-10-FE` · FE · S (4 h) · Screen: Remove action with confirmation on a reported review
- `FR-02-10-BE` · BE · S (4 h) · API: remove a reported review from public display

<a id="fr-02-11"></a>

### FR-02-11 Reject invalid review actions

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader submits a review text that fails the text check, or tries to edit or delete a review that is not their own, the system SHALL reject the action and show an error message. WHEN the author tries to edit or delete an own review that library staff removed, the system SHALL reject the action and show that the review was removed by the library (MSG-19). |
| Source trace | UC:UC-04; PCCV (activity diagram edge case) |
| Depends on | FR-02-01 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-11-FE` · FE · S (4 h) · Error messages for rejected review actions
- `FR-02-11-BE` · BE · S (4 h) · Reject failed text checks and edits or deletes of another reader's review

<a id="fr-02-12"></a>

### FR-02-12 Confirm review changes

| Field | Value |
|---|---|
| Criterion | WHEN a review is saved, replaced or removed, the system SHALL show a confirmation and the updated review list of that book. |
| Source trace | UC:UC-04; PCCV (activity diagram edge case) |
| Depends on | FR-02-01 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-12-FE` · FE · S (4 h) · Confirmation and refreshed review list after save, edit or delete

<a id="fr-02-13"></a>

### FR-02-13 Hide removed reviews from the list

| Field | Value |
|---|---|
| Criterion | WHEN the system displays the reviews of a book, the system SHALL leave out every review that has been removed from public display, also for the reader who wrote it. |
| Source trace | UC:UC-05; PCCV (activity diagram edge case) |
| Depends on | FR-02-02 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-13-BE` · BE · S (4 h) · Filter out reviews removed from public display

<a id="fr-02-14"></a>

### FR-02-14 View the reported-reviews list

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff request the reported-reviews list, the system SHALL retrieve and display each reported review once, with the number of its open reports, its current text and, when the review was edited after it was reported, the mark «Đã sửa». |
| Source trace | UC:UC-13; PCCV (activity diagram edge case) |
| Depends on | FR-02-09; FR-04-07 |
| Priority | Should (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-02-14-FE` · FE · S (4 h) · Screen: staff list of reported reviews
- `FR-02-14-BE` · BE · S (4 h) · API: list reported reviews

<a id="fr-02-15"></a>

### FR-02-15 End a review request with nothing to show

| Field | Value |
|---|---|
| Criterion | IF the requested book does not exist, THEN the system SHALL end the request without displaying a review list and SHALL display that there are no reviews to show. IF the book exists but has no published review, THEN the system SHALL display that the book has no reviews yet and SHALL invite the reader to write the first review. |
| Source trace | UC:UC-05; PCCV (activity diagram edge case) |
| Depends on | FR-02-02 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-15-FE` · FE · S (4 h) · Empty state when the book is not found or has no reviews

<a id="fr-02-16"></a>

### FR-02-16 Handle a QR code linked to no book

| Field | Value |
|---|---|
| Criterion | IF a scanned QR code is not linked to any book in the catalogue, including a book that is no longer in the synced catalogue, THEN the system SHALL display that the book cannot be found and SHALL not increase any scan count. |
| Source trace | UC:UC-06; PCCV (activity diagram edge case) |
| Depends on | FR-02-05 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-16-FE` · FE · S (4 h) · Page: book cannot be found
- `FR-02-16-BE` · BE · S (4 h) · Return not found for an unknown QR code without counting the scan

<a id="fr-02-17"></a>

### FR-02-17 Require at least one book for label printing

| Field | Value |
|---|---|
| Criterion | IF signed-in On-site Staff choose Print labels or Reprint labels («In lại nhãn», FR-02-25) without selecting any physical book, THEN the system SHALL not produce a label sheet and SHALL ask them to select at least one physical book. |
| Source trace | UC:UC-10; PCCV (activity diagram edge case) |
| Depends on | FR-02-08 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-17-FE` · FE · S (4 h) · Validation: select at least one physical book before printing

<a id="fr-02-18"></a>

### FR-02-18 Leave books without a QR code out of the label sheet

| Field | Value |
|---|---|
| Criterion | IF some selected physical books have no QR code yet, THEN the system SHALL leave them out of the label sheet and list them to the staff. IF none of the selected books has a QR code, THEN the system SHALL not produce a label sheet. |
| Source trace | UC:UC-10; PCCV (activity diagram edge case) |
| Depends on | FR-02-08 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-18-FE` · FE · S (4 h) · List of books left out of the label sheet
- `FR-02-18-BE` · BE · S (4 h) · Skip books without a QR code and return the list of skipped books

<a id="fr-02-19"></a>

### FR-02-19 Show an empty reported-reviews list

| Field | Value |
|---|---|
| Criterion | IF there are no reported reviews, THEN the system SHALL display that no reported reviews are waiting. |
| Source trace | UC:UC-13; PCCV (activity diagram edge case) |
| Depends on | FR-02-14 |
| Priority | Should (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-19-FE` · FE · S (4 h) · Empty state: no reported reviews waiting

<a id="fr-02-20"></a>

### FR-02-20 Dismiss a report on a review that follows the rules

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff dismiss the report of a selected review that does not violate the rules, the system SHALL keep the review on public display and remove it from the reported-reviews list. |
| Source trace | UC:UC-13; PCCV (activity diagram edge case) |
| Depends on | FR-02-14 |
| Priority | Should (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-02-20-FE` · FE · S (4 h) · Dismiss action on a reported review
- `FR-02-20-BE` · BE · S (4 h) · API: close the report and keep the review public

<a id="fr-02-21"></a>

### FR-02-21 Reject a duplicate report

| Field | Value |
|---|---|
| Criterion | IF a Reader reports a review that they have already reported and its author has not edited it since that report, THEN the system SHALL not save a second report and SHALL display that the review has already been reported. IF the author has edited the review since the reader's last report (FR-02-03), THEN the system SHALL accept the new report (FR-02-09). |
| Source trace | UC:UC-14; PCCV (activity diagram edge case) |
| Depends on | FR-02-09 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-21-FE` · FE · S (4 h) · Message: review already reported
- `FR-02-21-BE` · BE · S (4 h) · Reject a second report of the same review by the same reader, unless the review was edited after that reader's last report

<a id="fr-02-22"></a>

### FR-02-22 Post a review under the reader's name or anonymously

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader submits or edits a review, the system SHALL let the reader choose to post it anonymously, and SHALL display the reader's full name as registered on the library card account, or "Bạn đọc ẩn danh" when the reader chose to post anonymously. |
| Source trace | UC:UC-04; UC:UC-06; Lesson 8 ui-conventions v0.6 (accepted by the team 19/11/2026) |
| Depends on | FR-02-01 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-22-FE` · FE · S (4 h) · Checkbox "Đăng ẩn danh" on the review panel; show the reviewer name or "Bạn đọc ẩn danh" on each review
- `FR-02-22-BE` · BE · S (4 h) · Store the anonymous choice per review; return the card full name or "Bạn đọc ẩn danh" as the display name

<a id="fr-02-23"></a>

### FR-02-23 List physical books awaiting a QR label

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff open QR label printing, the system SHALL list the physical books in the synced catalogue that have not yet had a QR label printed, 20 per page, ordered by floor, room and shelf code of each book's primary shelf location returned by the sync. |
| Source trace | UC:UC-10; Group decision 22/11/2026 (Chi) |
| Depends on | FR-02-07; FR-04-07 |
| Priority | Must |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-02-23-FE` · FE · M (8 h) · Screen: list of physical books awaiting a QR label, 20 per page, shelf location on each row, «Chọn cả trang», ticks kept across pages, selected-books count
- `FR-02-23-BE` · BE · S (4 h) · API: list physical books with no label printed yet, ordered by floor, room and shelf code of the primary shelf location from the sync, 20 per page

<a id="fr-02-24"></a>

### FR-02-24 Reject a report on the reader's own review

| Field | Value |
|---|---|
| Criterion | IF a signed-in Reader reports a review that they wrote, THEN the system SHALL not save the report and SHALL display that a reader cannot report their own review. |
| Source trace | UC:UC-14; Group decision 23/11/2026 (Chi) |
| Depends on | FR-02-09 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-02-24-FE` · FE · S (4 h) · Message: a reader cannot report their own review
- `FR-02-24-BE` · BE · S (4 h) · Rule: reject a report when the signed-in reader wrote the review

<a id="fr-02-25"></a>

### FR-02-25 Reprint QR labels for labelled books

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff select physical books that already have a printed label and choose Reprint labels («In lại nhãn»), the system SHALL produce a printable sheet with the existing QR code and the title of each selected book, without generating a new code and without a shelf location, and WHEN the staff confirm that the sheet was printed («Đã in xong»), the system SHALL write the audit entry and SHALL keep those books in the list of labelled books. |
| Source trace | UC:UC-10; Group decision 23/11/2026 (Chi) |
| Depends on | FR-02-08 |
| Priority | Should |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-02-25-FE` · FE · S (4 h) · Screen: Chưa in nhãn / Đã in nhãn filter, «In lại nhãn» and reprint preview
- `FR-02-25-BE` · BE · S (4 h) · API: list labelled books; produce a reprint sheet from the existing QR codes, no shelf location


## F-03 Discovery, Reading History & Recommendation

Readers filter books by access format (online, physical or both), keep a reading history and a saved-books list, and get AI chatbot search and recommendations based on their preferences. Use cases: UC-03, UC-07, UC-08, UC-09, UC-12.

<a id="fr-03-01"></a>

### FR-03-01 View reading history

| Field | Value |
|---|---|
| Criterion | WHEN an authenticated reader accesses their reading history, the system SHALL retrieve and display their reading history, including reading status, and display the updated history after a successful update. |
| Source trace | UC:UC-07; DFD L0: Reading history & preferences (ILF) |
| Depends on | FR-04-01; FR-03-03 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-03-01-FE` · FE · M (8 h) · Screen: reading history list with status
- `FR-03-01-BE` · BE · S (4 h) · API: list history entries of the signed-in reader

<a id="fr-03-02"></a>

### FR-03-02 Add a history entry when an online book is opened from this platform

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in library card reader selects an online book in the format filter results of this platform to open it on the OPAC, the system SHALL add that book to the reading history of that reader. |
| Source trace | UC:UC-07; UC:UC-03 |
| Depends on | FR-03-12; FR-04-01 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-02-BE` · BE · S (4 h) · Event hook: create a history entry when a signed-in library card reader selects an online book to open it on the OPAC

<a id="fr-03-03"></a>

### FR-03-03 Add history entries from borrowed physical books

| Field | Value |
|---|---|
| Criterion | WHEN a synced loan record of a library card account shows a borrowed book, the system SHALL add that book to the reading history of that reader. |
| Source trace | UC:UC-07; DFD L0: Reader loan records (EIF) |
| Depends on | FR-04-10 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-03-BE` · BE · M (8 h) · Job: create history entries from synced loan records (library card accounts only)

<a id="fr-03-04"></a>

### FR-03-04 Mark reading status and progress

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader updates the reading status and progress of a book, the system SHALL check that the status is Reading or Finished and that the progress is between 0 and 100 percent, and SHALL save the updated information only if the check passes. |
| Source trace | UC:UC-07; DFD L0: Reading history & preferences (ILF) |
| Depends on | FR-03-01 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-03-04-FE` · FE · M (8 h) · Screen: status selector and progress input
- `FR-03-04-BE` · BE · S (4 h) · API: update status and progress of a history entry

<a id="fr-03-05"></a>

### FR-03-05 Set reading preferences

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader submits updated reading preferences, the system SHALL validate and save the preferences to that reader's profile and display the updated preferences. |
| Source trace | UC:UC-07 (preferences part); DFD L0: Reading history & preferences (ILF) |
| Depends on | FR-04-01 |
| Priority | Could |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-03-05-FE` · FE · M (8 h) · Screen: reading preferences form
- `FR-03-05-BE` · BE · S (4 h) · API: save reading preferences

<a id="fr-03-06"></a>

### FR-03-06 Save a physical book to a personal list

| Field | Value |
|---|---|
| Criterion | WHEN an authenticated reader selects a physical book to save, the system SHALL add that book to their saved books list. |
| Source trace | UC:UC-12; DFD L0: Saved books list (ILF) |
| Depends on | FR-01-01; FR-04-01 |
| Priority | Should |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-03-06-FE` · FE · S (4 h) · Screen: Save button on the book detail page
- `FR-03-06-BE` · BE · S (4 h) · API: add a book to the saved books list

<a id="fr-03-07"></a>

### FR-03-07 View saved books with shelf locations

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader opens the saved books list, the system SHALL display the saved books with the shelf location of each book. |
| Source trace | UC:UC-12; DFD L0: Saved books list (ILF), Book placement & library layout (EIF) |
| Depends on | FR-03-06; FR-01-01 |
| Priority | Should |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-03-07-FE` · FE · M (8 h) · Screen: saved books list with shelf locations
- `FR-03-07-BE` · BE · S (4 h) · API: list saved books joined with placement data

<a id="fr-03-08"></a>

### FR-03-08 Remove a saved book

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader selects Remove on a saved book, the system SHALL delete the book from that reader's saved books list and refresh and display the updated list. IF the book is no longer in the list when the removal arrives (a repeated removal after a lost answer), THEN the system SHALL treat the removal as done. |
| Source trace | UC:UC-12 (extension: remove from list, team decision); DFD L0: Saved books list (ILF) |
| Depends on | FR-03-07 |
| Priority | Should (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-03-08-FE` · FE · S (4 h) · Screen: Remove action on the saved books list
- `FR-03-08-BE` · BE · S (4 h) · API: remove a book from the saved books list

<a id="fr-03-09"></a>

### FR-03-09 Search books by chatting with the AI chatbot

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader submits an inquiry message to the chatbot, the system SHALL forward the message and reader context to the AI service in the Library Core System, retrieve matching catalogue books, and display the conversational reply with book result cards. |
| Source trace | UC:UC-08; DFD L0: Chatbot conversations (ILF) |
| Depends on | FR-04-01; FR-04-09 |
| Priority | Could |
| Hidden work | No |
| FP type | EO |

Work items (L3):

- `FR-03-09-FE` · FE · M (8 h) · EARS vague · Screen: chat window with book result cards
- `FR-03-09-BE` · BE · L (16 h) · EARS vague · API: handle chat message, query the catalogue, build the reply
- `FR-03-09-INT` · INT · M (8 h) · EARS vague · hidden work: Yes · Call the AI service inside the Library Core System with the reader message and context

<a id="fr-03-10"></a>

### FR-03-10 Save chatbot conversations per reader

| Field | Value |
|---|---|
| Criterion | WHEN the chatbot exchanges a message with a signed-in reader, the system SHALL persist both the reader message and the system reply in the conversation history of that reader. |
| Source trace | UC:UC-08; DFD L0: Chatbot conversations (ILF) |
| Depends on | FR-03-09 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-10-BE` · BE · S (4 h) · Persist chat messages per reader

<a id="fr-03-11"></a>

### FR-03-11 Recommend books automatically

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader opens the recommendations section, the system SHALL aggregate the reader's reading history, declared preferences and chatbot conversations, compute recommendation scores, and display a list of personalized book recommendations taken only from books that are still in the catalogue. |
| Source trace | UC:UC-09 |
| Depends on | FR-03-01; FR-03-05; FR-03-10 |
| Priority | Could |
| Hidden work | No |
| FP type | EO |

Work items (L3):

- `FR-03-11-FE` · FE · M (8 h) · EARS vague · Screen: recommendation list
- `FR-03-11-BE` · BE · L (16 h) · EARS vague · Recommendation logic using history, preferences and chat data

<a id="fr-03-12"></a>

### FR-03-12 Filter books by access format

| Field | Value |
|---|---|
| Criterion | WHEN a reader selects an access format (Online, Physical, or Both), the system SHALL filter and retrieve matching books and display the results with their corresponding access-format labels, 20 per page with page navigation. Each online book in the results SHALL carry a link that opens the book on the current OPAC. WHEN the reader selects another access format, the system SHALL return the results to page 1. |
| Source trace | UC:UC-03; W0 Table 3 (filter is added by this platform; OPAC advanced filter has no format option) |
| Depends on | FR-04-09 |
| Priority | Should |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-03-12-FE` · FE · S (4 h) · Screen: access-format filter and results page (S-F03-01), linked from the OPAC catalogue and search results
- `FR-03-12-BE` · BE · S (4 h) · API: query books by access format

<a id="fr-03-13"></a>

### FR-03-13 Log anonymous online-book reads

| Field | Value |
|---|---|
| Criterion | WHEN any reader selects an online book in the format filter results of this platform to open it on the OPAC, the system SHALL record the book and the time of the selection without any reader identity. No privacy notice is shown, because no reader identity is stored; the product deletes no entries, and the library applies its own record-keeping policy. |
| Source trace | UC:UC-03; team decision: anonymous read log kept to train the AI features; W0 Table 4 (Online book read log, ILF) |
| Depends on | FR-03-12 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-13-BE` · BE · S (4 h) · Event hook: store the book ID and time of each online book opened from the results, without reader identity

<a id="fr-03-14"></a>

### FR-03-14 View access formats of a book

| Field | Value |
|---|---|
| Criterion | WHEN a reader opens a book detail page, the system SHALL list the access formats of the book (Physical, Online PDF). |
| Source trace | UC:UC-03; DFD L0: Book catalogue (EIF) |
| Depends on | FR-04-09 |
| Priority | Won't (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-03-14-FE` · FE · S (4 h) · Screen: access format list on the book detail page
- `FR-03-14-BE` · BE · S (4 h) · API: include access formats in book responses

<a id="fr-03-15"></a>

### FR-03-15 Download the PDF of an online book

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in reader selects Download PDF on an online book, the system SHALL deliver the PDF file of that book. |
| Source trace | UC:UC-03; DFD L0: Book catalogue (PDF files, EIF) |
| Depends on | FR-04-01 |
| Priority | Won't (was Must, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EQ |

Work items (L3):

- `FR-03-15-FE` · FE · S (4 h) · Screen: Download PDF button with sign-in prompt
- `FR-03-15-BE` · BE · M (8 h) · API: check reader session and stream the PDF file
- `FR-03-15-INT` · INT · M (8 h) · hidden work: Yes · Fetch the PDF file from the internal library system

<a id="fr-03-16"></a>

### FR-03-16 Reply when the chatbot finds no books

| Field | Value |
|---|---|
| Criterion | IF the AI service in the Library Core System returns no catalogue books matching the reader's inquiry, THEN the system SHALL display a conversational message explaining that no results were found and suggest alternative search terms or subjects. |
| Source trace | UC:UC-08; PCCV (activity diagram edge case) |
| Depends on | FR-03-09 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-16-BE` · BE · S (4 h) · No-results reply with alternative search terms or subjects

<a id="fr-03-17"></a>

### FR-03-17 Handle an unavailable AI service

| Field | Value |
|---|---|
| Criterion | IF the AI service in the Library Core System is unresponsive, times out or returns an error, THEN the system SHALL display an error notice indicating that the AI search is temporarily unavailable and advise the reader to use the format filter. |
| Source trace | UC:UC-08; PCCV (activity diagram edge case) |
| Depends on | FR-03-09 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-17-FE` · FE · S (4 h) · Notice: AI search temporarily unavailable, use the format filter
- `FR-03-17-BE` · BE · S (4 h) · Timeout and error handling for AI Service calls

<a id="fr-03-18"></a>

### FR-03-18 Prompt sign-in before chatting

| Field | Value |
|---|---|
| Criterion | IF a reader attempts to send a chatbot message without a valid signed-in session, THEN the system SHALL deny the request and display a prompt to sign in with a library card. |
| Source trace | UC:UC-08; PCCV (activity diagram edge case) |
| Depends on | FR-03-09; FR-04-08 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-18-FE` · FE · S (4 h) · Sign-in prompt on the chat screen, shown as the shared modal "Sign in to continue?" (M-F00-01)

<a id="fr-03-19"></a>

### FR-03-19 Recommend popular books when there is no reader data

| Field | Value |
|---|---|
| Criterion | IF a signed-in reader has no recorded reading history, preferences, or chatbot interactions, THEN the system SHALL display a fallback list of popular books still in the catalogue, based on QR scan counts, and prompt the reader to configure reading preferences. |
| Source trace | UC:UC-09; PCCV (activity diagram edge case) |
| Depends on | FR-03-11; FR-02-06 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-19-FE` · FE · S (4 h) · Prompt to set reading preferences
- `FR-03-19-BE` · BE · M (8 h) · Fallback list of popular books by QR scan count

<a id="fr-03-20"></a>

### FR-03-20 Top up short recommendation lists

| Field | Value |
|---|---|
| Criterion | IF the recommendation calculation yields fewer than three matching titles, THEN the system SHALL supplement the list with trending books from the same subject categories that are still in the catalogue. |
| Source trace | UC:UC-09; PCCV (activity diagram edge case) |
| Depends on | FR-03-11; FR-04-10 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-20-BE` · BE · S (4 h) · Add trending books from the same subject categories when fewer than three titles

<a id="fr-03-21"></a>

### FR-03-21 Prompt sign-in for recommendations

| Field | Value |
|---|---|
| Criterion | IF an unauthenticated visitor opens the recommendations section, THEN the system SHALL display a sign-in prompt explaining that personalized recommendations require a library card account. |
| Source trace | UC:UC-09; PCCV (activity diagram edge case) |
| Depends on | FR-03-11; FR-04-08 |
| Priority | Could |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-21-FE` · FE · S (4 h) · Sign-in prompt on the recommendations screen, shown as the shared modal "Sign in to continue?" (M-F00-01)

<a id="fr-03-22"></a>

### FR-03-22 Reject invalid reading history or preference updates

| Field | Value |
|---|---|
| Criterion | IF a signed-in reader submits a reading status or progress that fails the check in FR-03-04, or reading preferences that fail the validation in FR-03-05, THEN the system SHALL reject the update, keep the saved data unchanged and display an error message. |
| Source trace | UC:UC-07; PCCV (activity diagram edge case) |
| Depends on | FR-03-04; FR-03-05 |
| Priority | Could (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-22-FE` · FE · S (4 h) · Error message for rejected updates
- `FR-03-22-BE` · BE · S (4 h) · Validate status, progress and preferences and reject invalid updates

<a id="fr-03-23"></a>

### FR-03-23 Show no results for an access-format filter

| Field | Value |
|---|---|
| Criterion | IF no books match the selected access format, THEN the system SHALL display that no books were found and allow the reader to choose another access format. |
| Source trace | UC:UC-03; PCCV (activity diagram edge case) |
| Depends on | FR-03-12 |
| Priority | Should |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-23-FE` · FE · S (4 h) · Message: no books found, choose another format

<a id="fr-03-24"></a>

### FR-03-24 Reject saving a book twice

| Field | Value |
|---|---|
| Criterion | IF a signed-in reader saves a physical book that is already in their saved books list, THEN the system SHALL not add it again and SHALL display that the book is already saved. |
| Source trace | UC:UC-12; PCCV (activity diagram edge case) |
| Depends on | FR-03-06 |
| Priority | Should |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-24-FE` · FE · S (4 h) · Message: book already saved
- `FR-03-24-BE` · BE · S (4 h) · Reject a book already in the saved books list

<a id="fr-03-25"></a>

### FR-03-25 Show an empty saved books list

| Field | Value |
|---|---|
| Criterion | IF a signed-in reader opens the saved books list and the list is empty, THEN the system SHALL display that no books have been saved yet. |
| Source trace | UC:UC-12; PCCV (activity diagram edge case) |
| Depends on | FR-03-07 |
| Priority | Should |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-25-FE` · FE · S (4 h) · Empty state: no books saved yet

<a id="fr-03-26"></a>

### FR-03-26 Show a saved book that is no longer in the catalogue

| Field | Value |
|---|---|
| Criterion | IF a book in a signed-in reader's saved books list is no longer in the synced catalogue (FR-04-09), THEN the system SHALL keep it in the list with its title, SHALL display that the book is no longer in the library catalogue instead of a shelf location, and SHALL offer only its removal (FR-03-08). |
| Source trace | UC:UC-12; Group decision 03/12/2026 |
| Depends on | FR-03-07; FR-04-09 |
| Priority | Should |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-03-26-FE` · FE · S (4 h) · Saved-list item for a book no longer in the catalogue: title, MSG-18, no shelf location, remove only
- `FR-03-26-BE` · BE · S (4 h) · Return saved books that are no longer in the catalogue with that mark


## F-04 Platform, Access & Operations

Readers sign in (library card with email OTP), On-site Staff sign in with their internal library accounts to reach their minimal page, and the platform syncs data from the library's internal system, is deployed and keeps an audit log. Use cases: UC-11, UC-15.

<a id="fr-04-01"></a>

### FR-04-01 Sign in with library card and email OTP

| Field | Value |
|---|---|
| Criterion | WHEN a reader submits a library card number, the system SHALL look up the card in the Library Internal System reader accounts and, if the card is found, can be used (FR-04-22) and has not reached the OTP limit (FR-04-25), SHALL send an OTP to the email declared on that card. WHEN the reader submits an OTP that is correct, not expired and not used before, the system SHALL start a signed-in session for that reader and SHALL write an audit entry with the actor, the action and the time. IF the card number is not found, THEN the system SHALL reject the sign-in and display MSG-17, the one message for every card rejection. IF the OTP is expired or already used, THEN the system SHALL reject the sign-in, SHALL not count the attempt as incorrect (FR-04-17) and SHALL display that the code has expired or has already been used, as state error-3 of S-F00-02 shows. The reader session SHALL end when the reader closes the browser; there is no reader sign-out and no time-out. |
| Source trace | UC:UC-11; DFD L0: Reader accounts (EIF) |
| Depends on | FR-04-04 |
| Priority | Must |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-04-01-FE` · FE · M (8 h) · Screen: card number and OTP entry, with error message
- `FR-04-01-BE` · BE · M (8 h) · API: check card, request OTP, verify OTP, create session, reject with error when card not found or OTP wrong or expired
- `FR-04-01-INT` · INT · M (8 h) · hidden work: Yes · Look up the card number, its validity (expired or locked) and declared email in the internal reader accounts

<a id="fr-04-02"></a>

### FR-04-02 Register or sign in with email OTP

| Field | Value |
|---|---|
| Criterion | WHEN a visitor submits an email address and the correct OTP, the system SHALL create an online account if none exists for that email and start a signed-in session. |
| Source trace | UC:UC-11; DFD L0: Online reader accounts (ILF) |
| Depends on | FR-04-04 |
| Priority | Won't (was Must, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-04-02-FE` · FE · S (4 h) · Screen: email and OTP entry
- `FR-04-02-BE` · BE · M (8 h) · API: create account if new, verify OTP, create session

<a id="fr-04-03"></a>

### FR-04-03 Sign in with Google

| Field | Value |
|---|---|
| Criterion | WHEN a visitor completes the Google sign-in, the system SHALL create an online account if none exists for that Google account and start a signed-in session. |
| Source trace | UC:UC-11; DFD L0: Online reader accounts (ILF) |
| Depends on | – |
| Priority | Won't (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-04-03-FE` · FE · S (4 h) · Screen: Continue with Google button
- `FR-04-03-BE` · BE · M (8 h) · API: verify Google token, create account if new, create session
- `FR-04-03-INT` · INT · M (8 h) · hidden work: Yes · Integrate Google sign-in (OAuth 2.0)

<a id="fr-04-04"></a>

### FR-04-04 Send and verify email OTP

| Field | Value |
|---|---|
| Criterion | WHEN the system sends an OTP for a library card that was found, the system SHALL email a one-time 6-digit code to the email declared on that card, and the code SHALL expire after 5 minutes and SHALL be usable only once. WHEN the reader requests a new OTP, the system SHALL invalidate the previous code and send a new one. |
| Source trace | UC:UC-11; DFD L0: OTP email to send, send result, email with the OTP (Email Service) |
| Depends on | – |
| Priority | Must |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-04-BE` · BE · M (8 h) · OTP generation, expiry, single use and new-OTP request
- `FR-04-04-INT` · INT · M (8 h) · Integrate an email delivery service

<a id="fr-04-05"></a>

### FR-04-05 Link an online account to a library card

| Field | Value |
|---|---|
| Criterion | WHEN a signed-in online account reader submits a valid library card number and the correct OTP sent to the email declared on that card, the system SHALL attach the card number to the profile of that reader. |
| Source trace | UC:UC-11 (online part, cut in W4; W0 Table 3); DFD L0: Online reader accounts (ILF), Reader accounts (EIF) |
| Depends on | FR-04-02 |
| Priority | Won't (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-04-05-FE` · FE · S (4 h) · Screen: link library card form with OTP entry
- `FR-04-05-BE` · BE · M (8 h) · API: verify card OTP and attach card number to the profile

<a id="fr-04-06"></a>

### FR-04-06 Reject linking when both profiles hold data

| Field | Value |
|---|---|
| Criterion | IF the library card already belongs to a profile that holds data, THEN the system SHALL reject the link request and display a message that merging profiles is not supported. |
| Source trace | UC:UC-11 (online part, cut in W4); W0 Table 3 (merging two reader profiles is out of scope) |
| Depends on | FR-04-05 |
| Priority | Won't (was Could, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-06-BE` · BE · S (4 h) · Check: reject the link when the card profile already holds data

<a id="fr-04-07"></a>

### FR-04-07 Sign in On-site Staff with internal library account

| Field | Value |
|---|---|
| Criterion | WHEN On-site Staff submit valid internal library account credentials, the system SHALL start a staff session and open the staff page. |
| Source trace | UC:UC-10; UC:UC-13; DFD L0: Staff accounts (EIF) |
| Depends on | – |
| Priority | Must |
| Hidden work | No |
| FP type | EI |

Work items (L3):

- `FR-04-07-FE` · FE · S (4 h) · Screen: staff sign-in and staff page menu
- `FR-04-07-BE` · BE · M (8 h) · API: staff sign-in and staff session
- `FR-04-07-INT` · INT · M (8 h) · hidden work: Yes · Verify staff credentials against the internal library accounts

<a id="fr-04-08"></a>

### FR-04-08 Enforce sign-in and staff access control

| Field | Value |
|---|---|
| Criterion | WHEN a request to a protected reader action or to the staff page has no valid session for the required role, the system SHALL deny the request. For a staff session the staff role is checked again on every request (FR-04-23). |
| Source trace | W0 Table 1 (Login required: UC-04, UC-07, UC-08, UC-09, UC-12, UC-14; Staff login: UC-10, UC-13) |
| Depends on | FR-04-01; FR-04-07 |
| Priority | Must |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-08-BE` · BE · M (8 h) · Session validation and role check (RBAC) middleware on protected endpoints

<a id="fr-04-09"></a>

### FR-04-09 Sync catalogue, shelf placement and library layout

| Field | Value |
|---|---|
| Criterion | WHEN the daily sync time (02:00) is reached, the system SHALL import the catalogue, the shelf codes, and the floors and rooms from the internal library system without writing back to it. IF a book of the previous catalogue is missing from a successful import, THEN the system SHALL mark it as no longer in the catalogue and SHALL keep the reading-history entries, reviews and saved-list entries that refer to it. IF a book marked as no longer in the catalogue appears again in a successful import, THEN the system SHALL mark it as in the catalogue again and SHALL keep its QR code and its label-printed status. |
| Source trace | UC:UC-15; DFD L0: Book catalogue (EIF), Book placement & library layout (EIF) |
| Depends on | – |
| Priority | Must |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-09-INT` · INT · L (16 h) · Scheduled import of catalogue, shelf codes, floors and rooms from the internal system

<a id="fr-04-10"></a>

### FR-04-10 Sync loan records

| Field | Value |
|---|---|
| Criterion | WHEN the daily sync time (02:00) is reached, the system SHALL import the loan records of library card accounts from the internal library system without writing back to it. |
| Source trace | UC:UC-15; DFD L0: Reader loan records (EIF) |
| Depends on | – |
| Priority | Could (was Must, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-10-INT` · INT · M (8 h) · Scheduled import of loan records from the internal system

<a id="fr-04-11"></a>

### FR-04-11 Handle sync failures

| Field | Value |
|---|---|
| Criterion | IF a sync run fails, THEN the system SHALL keep the last successful data, retry the whole run from the start up to 3 times and write the error to the audit log. QR code generation (FR-02-07) and reading history from loans (FR-03-03) SHALL start only after a fully successful run. |
| Source trace | UC:UC-15; Derived: FR-04-09 and FR-04-10 |
| Depends on | FR-04-09 |
| Priority | Should |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-11-BE` · BE · M (8 h) · Retry policy and last-good-data fallback for sync jobs

<a id="fr-04-12"></a>

### FR-04-12 Keep an audit log

| Field | Value |
|---|---|
| Criterion | WHEN a sign-in, a label print or reprint (FR-02-25), a review removal or a sync run happens, the system SHALL write an audit entry with the actor, the action and the time. |
| Source trace | Derived: F-04 scope (audit log) |
| Depends on | – |
| Priority | Must |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-12-BE` · BE · M (8 h) · Audit logging service and storage

<a id="fr-04-13"></a>

### FR-04-13 Deploy automatically

| Field | Value |
|---|---|
| Criterion | WHEN a change is merged to the main branch and the automated tests pass, the system SHALL build it and deploy it to the hosting environment. |
| Source trace | Derived: F-04 scope (deployment) |
| Depends on | FR-04-14 |
| Priority | Must |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-13-BE` · BE · L (16 h) · CI/CD pipeline and environments (staging, production)

<a id="fr-04-14"></a>

### FR-04-14 Run automated tests on every change

| Field | Value |
|---|---|
| Criterion | WHEN a change is pushed to the repository, the system SHALL run the automated unit and integration tests and report the result. |
| Source trace | Derived: F-04 scope (deployment); hidden technical work |
| Depends on | – |
| Priority | Must (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-14-BE` · BE · L (16 h) · Automated test suite for core flows and pipeline test stage

<a id="fr-04-15"></a>

### FR-04-15 Monitor errors and availability

| Field | Value |
|---|---|
| Criterion | WHEN the system raises an unhandled error or a health check fails, the system SHALL record the error with its context and notify the project team. |
| Source trace | Derived: F-04 scope (operations); hidden technical work |
| Depends on | – |
| Priority | Won't (was Should, see [W4](w4-priorities.md#priority-changes)) |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-15-BE` · BE · M (8 h) · Error tracking, health check and alert to the project team

<a id="fr-04-16"></a>

### FR-04-16 Handle a failed OTP email

| Field | Value |
|---|---|
| Criterion | IF the OTP email cannot be sent to the email declared on the card, THEN the system SHALL display that the code could not be sent and SHALL allow the reader to request a new OTP. |
| Source trace | UC:UC-11; PCCV (activity diagram edge case); DFD L0: send result (Email Service) |
| Depends on | FR-04-04 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-16-FE` · FE · S (4 h) · Message: code could not be sent, request a new OTP
- `FR-04-16-BE` · BE · S (4 h) · Detect OTP email send failure

<a id="fr-04-17"></a>

### FR-04-17 Limit incorrect OTP attempts

| Field | Value |
|---|---|
| Criterion | IF a reader submits an incorrect OTP for an OTP that is not expired and not used, THEN the system SHALL display that the code is incorrect and allow the reader to enter it again. An expired or used OTP is rejected under FR-04-01 first and the attempt is not counted. IF 5 incorrect attempts are made for the same OTP, THEN the system SHALL invalidate that OTP and reject the sign-in. |
| Source trace | UC:UC-11; PCCV (activity diagram edge case) |
| Depends on | FR-04-04 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-17-FE` · FE · S (4 h) · Message: incorrect code, enter it again
- `FR-04-17-BE` · BE · S (4 h) · Count incorrect OTP attempts and invalidate the OTP after 5

<a id="fr-04-18"></a>

### FR-04-18 Reject invalid staff sign-in

| Field | Value |
|---|---|
| Criterion | IF On-site Staff submit credentials that the internal library accounts do not accept, or an account without the On-site Staff role, THEN the system SHALL reject the sign-in, display an error message, and allow the staff to try again. This product sets no lock-out; any lock-out rule belongs to the internal library accounts. |
| Source trace | UC:UC-10; UC:UC-13; PCCV (activity diagram edge case) |
| Depends on | FR-04-07 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-18-FE` · FE · S (4 h) · Message on the staff sign-in: sign-in rejected (wrong account or no staff role), try again
- `FR-04-18-BE` · BE · S (4 h) · Reject credentials the internal library accounts do not accept, or an account without the staff role

<a id="fr-04-19"></a>

### FR-04-19 Show the remaining OTP attempts

| Field | Value |
|---|---|
| Criterion | IF a reader submits an incorrect OTP for an OTP that is not expired and not used, and fewer than 5 incorrect attempts have been made for that OTP, THEN the system SHALL display the number of attempts left. |
| Source trace | UC:UC-11; Lesson 8 ui-conventions v0.6 (accepted by the team 19/11/2026) |
| Depends on | FR-04-17 |
| Priority | Should |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-19-FE` · FE · S (4 h) · Message: incorrect code with the number of attempts left
- `FR-04-19-BE` · BE · S (4 h) · Return the number of attempts left with the incorrect-OTP response

<a id="fr-04-20"></a>

### FR-04-20 Handle a network or loading error

| Field | Value |
|---|---|
| Criterion | IF a screen cannot load or save its data because of a network or server error, THEN the system SHALL keep the data already shown and the data the user typed, display an error message that the page could not load (MSG-04) or that the action was not sent (MSG-20), and SHALL allow the user to try again. |
| Source trace | All screens; Lesson 8 ui-conventions v0.6, MSG-04 (accepted by the team 19/11/2026) |
| Depends on | – |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-20-FE` · FE · S (4 h) · Banner error (MSG-04 load, MSG-20 send) with Try again on every screen, keeping the data already shown and typed
- `FR-04-20-BE` · BE · S (4 h) · hidden work: Yes · Standard error response for load and save failures on every API

<a id="fr-04-21"></a>

### FR-04-21 Sign out of the staff page

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff choose Sign out, the system SHALL end the staff session and SHALL open the staff sign-in screen. The system SHALL keep the staff session valid until the staff member signs out (no time-out). |
| Source trace | UC:UC-10; UC:UC-13; Group decision 22/11/2026 (Chi) |
| Depends on | FR-04-07 |
| Priority | Should |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-21-FE` · FE · S (4 h) · Button "Đăng xuất" in the header of the staff page, QR label printing and reported reviews; open the staff sign-in after sign-out
- `FR-04-21-BE` · BE · S (4 h) · API: end the staff session; staff session stays valid with no time-out

<a id="fr-04-22"></a>

### FR-04-22 Reject sign-in with a card that cannot be used

| Field | Value |
|---|---|
| Criterion | IF a reader submits a library card number that is found in the Library Internal System, but the card is expired or locked or has no declared email, THEN the system SHALL not send an OTP, SHALL reject the sign-in and SHALL display MSG-17, the same message as for a card that is not found, which directs the reader to the information desk without saying whether the card exists or which reason applies. |
| Source trace | UC:UC-11; DFD L0: Reader accounts (EIF); Group decision 03/12/2026 |
| Depends on | FR-04-01 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-22-FE` · FE · S (4 h) · Card rejection on the card entry screen shows MSG-17 (same message as card not found)
- `FR-04-22-BE` · BE · S (4 h) · Check card validity and declared email before an OTP is sent; reject with one error

<a id="fr-04-23"></a>

### FR-04-23 End the staff session when the staff role is withdrawn

| Field | Value |
|---|---|
| Criterion | WHEN signed-in On-site Staff open the staff page or start a staff action (print or reprint labels, confirm «Đã in xong», remove a review or dismiss a report), the system SHALL check the account and the staff role again in the Library Internal System. IF the account no longer exists or no longer has the staff role, THEN the system SHALL not perform the action, SHALL end the staff session and SHALL open the staff sign-in. IF the Library Internal System does not answer, THEN the system SHALL not perform the action, SHALL display MSG-04 and SHALL keep the session. The staff session still has no time-out. |
| Source trace | UC:UC-10; UC:UC-13; DFD L0: Staff accounts (EIF); Group decision 03/12/2026 |
| Depends on | FR-04-07; FR-04-08 |
| Priority | Must |
| Hidden work | Yes |
| FP type | NC |

Work items (L3):

- `FR-04-23-BE` · BE · S (4 h) · Check the staff role on every staff page request and staff action; end the session when the role is gone
- `FR-04-23-INT` · INT · S (4 h) · Live look-up of the staff account and role in the internal library accounts

<a id="fr-04-24"></a>

### FR-04-24 Return to the starting screen and continue the pending action after sign-in

| Field | Value |
|---|---|
| Criterion | WHEN a reader without a valid session starts a protected reader action (FR-04-08) and then signs in (FR-04-01), the system SHALL return the reader to the screen where the action started, with the data shown and typed there kept, and SHALL carry out the pending action without asking the reader again. IF the reader cancels the sign-in («Huỷ»), THEN the system SHALL return the reader to that screen with the data shown and typed there kept, and SHALL not carry out the action. IF the reader declines to sign in («Để sau»), THEN the system SHALL end the request and leave the reader on that screen. |
| Source trace | UC:UC-11 (included by UC-04, UC-07, UC-08, UC-09, UC-12, UC-14); BR-04 |
| Depends on | FR-04-01; FR-04-08 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-24-FE` · FE · M (8 h) · Keep the starting screen, its typed data and the pending action through sign-in; return to the screen and carry out the action after sign-in, or keep it waiting after «Huỷ»

<a id="fr-04-25"></a>

### FR-04-25 Limit the OTPs sent for one library card

| Field | Value |
|---|---|
| Criterion | IF a reader asks for an OTP for a library card, at the card entry (FR-04-01) or as a new OTP (FR-04-04), and 5 OTPs have already been generated for that card within the last 60 minutes, THEN the system SHALL not generate or send another OTP, SHALL keep the last OTP valid until it expires or is used, and SHALL display that too many codes were requested (MSG-21). |
| Source trace | UC:UC-11; DFD L0: OTP email to send (Email Service); limit of 5 OTPs within 60 minutes confirmed by the library (DEC-14) |
| Depends on | FR-04-04 |
| Priority | Must |
| Hidden work | No |
| FP type | NC |

Work items (L3):

- `FR-04-25-FE` · FE · S (4 h) · MSG-21 on the code screen with the time a new OTP can be requested, «Gửi mã mới» disabled until that time, the code field kept for the last code
- `FR-04-25-BE` · BE · S (4 h) · Count the OTPs generated per card in the last 60 minutes, refuse the sixth and return the time the oldest of them leaves the window

## Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | A rejected staff sign-in (wrong account, or an account without the staff role) had no FR and was not drawn. | Add the edge-case FR-04-18 "Reject invalid staff sign-in" (UC-10, UC-13; Must; FP type NC): the sign-in is rejected with an error message and the staff may try again. AD-UC-10 and AD-UC-13 draw the branch; S-F00-03 has the error state. Team decision. | 08/11/2026 | FR-04-18; [ad-uc-10.md](../activity/ad-uc-10.md), [ad-uc-13.md](../activity/ad-uc-13.md); [screen-spec-s-f00-03.md](../external-design/screens/specs/screen-spec-s-f00-03.md) |
| DEC-02 | Accept the FRs proposed by the UI conventions: FR-02-22 (post a review anonymously), FR-04-19 (OTP attempts left) and FR-04-20 (network or loading error)? | Accepted by the team, each with an FE and a BE work item. Initial priorities: FR-02-22 Should, FR-04-19 Should, FR-04-20 Must; the effective priority of each is in [W4](w4-priorities.md). | 19/11/2026 | FR-02-22, FR-04-19, FR-04-20; [ui-conventions.md](../external-design/ui/ui-conventions.md) §2, §4; [w4-priorities.md](w4-priorities.md); [screen-list.md](../external-design/screen-list.md) |
| DEC-03 | Does a staff sign-in write an audit entry? FR-04-12 says every sign-in does, but AD-UC-10 and AD-UC-13 drew none. | Yes. A successful staff sign-in writes an audit entry with actor, action and time, right after the staff session starts. A rejected sign-in writes none, as for the reader sign-in. Group decision. | 23/11/2026 | FR-04-12; [ad-uc-10.md](../activity/ad-uc-10.md) s15, [ad-uc-13.md](../activity/ad-uc-13.md) s12; [sd-uc-10.md](../use-case/sd-uc-10.md), [sd-uc-13.md](../use-case/sd-uc-13.md); [screen-spec-s-f00-03.md](../external-design/screens/specs/screen-spec-s-f00-03.md); [screen-list.md](../external-design/screen-list.md) |
| DEC-04 | The paging of S-F03-01 (20 per page; another access format returns to page 1) was in no FR. | Added to the criterion of FR-03-12: 20 per page with page navigation; choosing another access format returns the results to page 1. No new FR; the size of FR-03-12 is unchanged. Group decision. | 23/11/2026 | FR-03-12; [ad-uc-03.md](../activity/ad-uc-03.md); [screen-spec-s-f03-01.md](../external-design/screens/specs/screen-spec-s-f03-01.md) |
| DEC-05 | FR-03-02 and FR-03-13 said "opens or downloads an online book", but the platform has no viewer or download and cannot see what happens on the OPAC. What do they record? | The selection. Both FRs fire when a reader selects an online book in the format filter results of this platform («Mở trên OPAC» on S-F03-01); reading or downloading on the existing OPAC is not tracked. Chatbot and recommendation cards open the OPAC book page and log nothing (added 03/12/2026). No cost change. Decided by Chi. | 23/11/2026 | FR-03-02, FR-03-13; [w0-scope.md](w0-scope.md#business-rules) BR-17, BR-19; [ad-uc-03.md](../activity/ad-uc-03.md), [ad-uc-07.md](../activity/ad-uc-07.md), [ad-uc-08.md](../activity/ad-uc-08.md), [ad-uc-09.md](../activity/ad-uc-09.md); [screen-list.md](../external-design/screen-list.md) |
| DEC-06 | Clean-up of the function list on 23/11/2026. | FR-02-15 is split into two sentences (book not found: no list; book without reviews: invite the first review), as AD-UC-05 and SD-UC-05 draw it. The FP type of FR-02-08 changes from EQ to EI (it now records data); the sizes of FR-02-08, FR-02-23 and FR-04-21 are unchanged. "Depends on" of each FR names its real prerequisite. Decided by Chi. | 23/11/2026 | FR-02-15, FR-02-08; [ad-uc-05.md](../activity/ad-uc-05.md); [sd-uc-05.md](../use-case/sd-uc-05.md) |
| DEC-07 | Is there a limit on wrong staff passwords? | Not in this product. Staff accounts belong to the Library Internal System, which owns any lock-out rule. The product only shows the error and lets the staff try again (FR-04-18). Decided by Chi. | 03/12/2026 | FR-04-18; [ad-uc-10.md](../activity/ad-uc-10.md), [ad-uc-13.md](../activity/ad-uc-13.md); [w0-scope.md](w0-scope.md#business-rules) BR-03 |
| DEC-08 | FR-01-08 is missing from the FR series. | Never used: every workbook version from 01/11/2026 numbers FR-01-07 then FR-01-09; the 30/10/2026 version stopped at FR-01-05. The ID is marked "not used" in the summary and is never reused. Checked by Chi. | 03/12/2026 | FR-01-08 |
| DEC-09 | The six L3 rows added on 03/12/2026 (FR-03-26-FE, FR-03-26-BE, FR-04-22-FE, FR-04-22-BE, FR-04-23-BE, FR-04-23-INT) had no size, and their FRs no function-point type. | All six rows are size S; FR-03-26, FR-04-22 and FR-04-23 are FP type NC. W2, W5 and W6 are recomputed from them by the cost owner. Decided by Chi. | 06/12/2026 | FR-03-26, FR-04-22, FR-04-23; [w2-cost.md](w2-cost.md); [w5-handover.md](w5-handover.md); [w6-cash-flow.md](w6-cash-flow.md) |
| DEC-10 | The criterion of FR-04-11 started the reading history from loans with FR-03-01, which only shows the history. Which FR adds those entries? | FR-03-03 (history entries from borrowed physical books), as AD-UC-15 draws it. Only the cited ID changes; the size of FR-04-11 is unchanged. Decided by Chi. | 07/12/2026 | [FR-04-11](#fr-04-11); [ad-uc-15.md](../activity/ad-uc-15.md) |
| DEC-11 | BR-04 (return to the starting screen and continue the pending action after sign-in) had no FR, so it had no work item and no acceptance criterion. | New FR-04-24 (Must, FP type NC, one FE work item of size M). Its use case is UC-11, called by the six use cases that need a signed-in reader. Decided by Chi. | 07/12/2026 | [FR-04-24](#fr-04-24); [w0-scope.md](w0-scope.md#business-rules) BR-04; [w2-cost.md](w2-cost.md) |
| DEC-12 | A reader could ask for new OTPs without limit, so anyone who knows a card number could fill its owner's inbox, and each new OTP gave 5 more attempts. | New FR-04-25 (Must, FP type NC, FE and BE work items of size S): at most 5 OTPs per card within 60 minutes; the sixth request is refused with MSG-21 and the last OTP stays valid. Decided by Chi. Superseded by DEC-14. | 07/12/2026 | [FR-04-25](#fr-04-25); [w0-scope.md](w0-scope.md#business-rules) BR-02; [ad-uc-11.md](../activity/ad-uc-11.md); [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md); [w2-cost.md](w2-cost.md) |
| DEC-13 | FR-04-10 (loan sync) became Could, but FR-04-11 (Should) still depended on it, so a Should function waited for a Could one. | FR-04-11 depends on FR-04-09 in release 1; it covers the loan sync too only when FR-04-10 is built. Its criterion and size do not change: in release 1 it handles the failures of the catalogue, shelf and layout sync. Decided by Chi. | 07/12/2026 | [FR-04-11](#fr-04-11); [FR-04-10](#fr-04-10) |
| DEC-14 | DEC-12 set the limit of FR-04-25 at 5 OTPs per card, a number with no source. Are 5 OTPs within 60 minutes right? | Yes: at most 5 OTPs per library card within 60 minutes, both figures confirmed with the library. The criterion of FR-04-25 does not change, and neither do MSG-21, AD-UC-11, SD-UC-11 or S-F00-02. Reported by Chi. | 07/12/2026 | [FR-04-25](#fr-04-25); [w0-scope.md](w0-scope.md#business-rules) BR-02 |
| DEC-15 | The criterion of FR-04-01 sent an OTP for every card that was found, while FR-04-22 (card that cannot be used) and FR-04-25 (OTP limit) send none; FR-04-01 and FR-04-22 depended on each other; an expired or used OTP showed "an error message" with no stated text. | FR-04-01 sends an OTP only for a card that is found, can be used (FR-04-22) and has not reached the OTP limit (FR-04-25). An expired or used OTP is not counted as an incorrect attempt and shows the message of state error-3 of S-F00-02, as AD-UC-11 `d3` and SD-UC-11 already draw it. FR-04-01 no longer depends on FR-04-22; FR-04-22 still depends on FR-04-01. Size and priority unchanged. Decided by Chi. | 07/12/2026 | [FR-04-01](#fr-04-01); [FR-04-22](#fr-04-22); [FR-04-25](#fr-04-25) |
| DEC-16 | The link «Mở trên OPAC» on S-F03-01 was traced only to FR-03-13 (Could), so in release 1 no built function opened an online book on the OPAC. | The link belongs to FR-03-12: each online book in the results carries the link that opens it on the current OPAC. FR-03-13 (anonymous read log) and FR-03-02 (history entry) only add records when they are built; the reader opens the book on the OPAC either way. Size of FR-03-12 unchanged; the cost owner checks W2, W5 and W6. Decided by Chi. | 07/12/2026 | [FR-03-12](#fr-03-12); [sd-uc-03.md](../use-case/sd-uc-03.md); [ad-uc-03.md](../activity/ad-uc-03.md); [screen-spec-s-f03-01.md](../external-design/screens/specs/screen-spec-s-f03-01.md) |
| DEC-17 | A book with two physical copies, one with a complete shelf location and one without: is the complete location still shown, and which location does the map use? | The check is made per copy. Each copy with a complete location gets its line; a copy without one shows MSG-06 in place of its line; MSG-06 replaces all shelf details only when no copy has a complete location. The map uses the primary shelf location, or the first copy with a complete location when the primary one is incomplete. Sizes unchanged; the cost owner checks W2, W5 and W6. Decided by Chi. | 07/12/2026 | [FR-01-01](#fr-01-01); [FR-01-07](#fr-01-07); [FR-01-03](#fr-01-03); [ad-uc-01.md](../activity/ad-uc-01.md); [sd-uc-01.md](../use-case/sd-uc-01.md); [screen-spec-s-f01-01.md](../external-design/screens/specs/screen-spec-s-f01-01.md) |
| DEC-18 | A removal of a saved book can succeed while its answer is lost; «Thử lại» then repeats a removal of a book that is no longer in the list. | The repeated removal counts as done: the reader sees the removal Toast and the list read again. Size of FR-03-08 unchanged; the cost owner checks W2, W5 and W6. Decided by Chi. | 07/12/2026 | [FR-03-08](#fr-03-08); [sd-uc-12.md](../use-case/sd-uc-12.md); [screen-spec-s-f03-03.md](../external-design/screens/specs/screen-spec-s-f03-03.md) |
| DEC-19 | FR-03-20 tops up a short list with the books most borrowed in the last 30 days, which are known only from the synced loan records of FR-04-10 (Could); W1 named only FR-03-11 as its dependency. | FR-03-20 depends on FR-03-11 and FR-04-10. Without FR-04-10 there is no loan data, so no book is added and the list shows only the books found (S-F03-07 shows 1 or 2 books, or its Empty state). Criterion, size and priority do not change. Decided by Chi. | 07/12/2026 | FR-03-20; [ad-uc-09.md](../activity/ad-uc-09.md) `s4`; [screen-spec-s-f03-07.md](../external-design/screens/specs/screen-spec-s-f03-07.md) |
| DEC-20 | FR-04-25 refused a sixth OTP but the reader was not told when a new one could be requested, and nothing said when «Gửi mã mới» works again. | MSG-21 names the time the oldest of the 5 OTPs leaves the 60-minute window, and «Gửi mã mới» is enabled again at that time. The criterion is unchanged (it cites MSG-21); the FE and BE work items say so; sizes and priority unchanged. Decided by Chi. | 07/12/2026 | [FR-04-25](#fr-04-25); [ui-conventions.md](../external-design/ui/ui-conventions.md) MSG-21; [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md) |
