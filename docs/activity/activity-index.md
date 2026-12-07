# Activity Diagram Index: Group H Library Core System

One row per use case in the Use Case inventory (W0 Table 1). Every use case appears, even when it
needs no diagram, so a reader can see that the decision was made on purpose.

## Inputs check (Block 1: what Lesson 3 and Lesson 4 gave us)

None. Decisions: see [decision-index.md](../project/decision-index.md#activity-index).

## Use cases

Rule used in this course: draw an activity diagram for every **Must** use case that has at least
one decision, more than one lane, or a time trigger. A use case that is a single display step gets
"not needed" and a one-line reason. A use case has at most one diagram, and one diagram never
covers two use cases.

All 15 use cases have at least one decision and two lanes, so all have a diagram, including the
Should and Could ones (drawn now rather than marked "later").

Priority: W0 Table 1 has no priority column, so the column below shows the effective priority (W4)
of the use case's main FR.

Business rules: the business rules BR-01 … BR-20 are listed in
[w0-scope.md](../function-list/w0-scope.md#business-rules). Each AD file names the rule in words and cites the FR that
states it.

| Use case | Name | Feature | Priority | Activity diagram | Status | Reason if not needed |
|---|---|---|---|---|---|---|
| UC-01 | View book shelf location | F-01 | Must (FR-01-01) | [ad-uc-01.md](ad-uc-01.md) | Reviewed | |
| UC-02 | Browse interactive digital library map | F-01 | Must (FR-01-02) | [ad-uc-02.md](ad-uc-02.md) | Reviewed | |
| UC-03 | Filter books by access format (online, physical or both) | F-03 | Should (FR-03-12) | [ad-uc-03.md](ad-uc-03.md) | Reviewed | |
| UC-04 | Write, edit and delete own book reviews | F-02 | Must (FR-02-01) | [ad-uc-04.md](ad-uc-04.md) | Reviewed | |
| UC-05 | View book reviews | F-02 | Must (FR-02-02) | [ad-uc-05.md](ad-uc-05.md) | Reviewed | |
| UC-06 | Access book information and reviews via QR code | F-02 | Must (FR-02-05) | [ad-uc-06.md](ad-uc-06.md) | Reviewed | |
| UC-07 | Update and view personal reading history and preferences | F-03 | Should (FR-03-01) | [ad-uc-07.md](ad-uc-07.md) | Reviewed | |
| UC-08 | AI-based conversational book search | F-03 | Could (FR-03-09) | [ad-uc-08.md](ad-uc-08.md) | Reviewed | |
| UC-09 | Automatic personalised book recommendations | F-03 | Could (FR-03-11) | [ad-uc-09.md](ad-uc-09.md) | Reviewed | |
| UC-10 | Print QR code labels for physical books (QR codes are generated automatically) | F-02 | Must (FR-02-08) | [ad-uc-10.md](ad-uc-10.md) | Reviewed | |
| UC-11 | Register and sign in (library card with email OTP) | F-04 | Must (FR-04-01) | [ad-uc-11.md](ad-uc-11.md) | Reviewed | |
| UC-12 | Save physical books to a personal list, and remove them | F-03 | Should (FR-03-06) | [ad-uc-12.md](ad-uc-12.md) | Reviewed | |
| UC-13 | Remove reviews that violate rules | F-02 | Could (FR-02-10) | [ad-uc-13.md](ad-uc-13.md) | Reviewed | |
| UC-14 | Report a review that violates rules | F-02 | Could (FR-02-09) | [ad-uc-14.md](ad-uc-14.md) | Reviewed | |
| UC-15 | Sync data from the library internal system (started by time, D48) | F-04 | Must (FR-04-09) | [ad-uc-15.md](ad-uc-15.md) | Reviewed | |

Decisions on the open questions of the AD files and on the Lesson 8 questions (L8-01 … L8-22): see
[decision-index.md](../project/decision-index.md#activity-index).

Object state lists collected from all diagrams (copy into the data model in DBIZ3):

| Object | States |
|---|---|
| Review | Published, Edited after report (marked «Đã sửa» for staff, D77), Removed (hidden from everyone, its author included, D77) |
| Review report | Open, Dismissed, Upheld, Closed (the author deleted the review, D73) |
| OTP | Active, Used, Expired, Invalidated |
| Reader session | Signed-in, Ended (when the reader closes the browser; no sign-out, no time-out, D66) |
| Staff session | Signed-in, Ended (by «Đăng xuất», or when a role check finds the staff role withdrawn, D84; no time-out) |
| Reading history entry | Reading, Finished (automatic entries start as Reading, 0 percent) |
| Online book read log entry | Recorded |
| Saved book entry | Saved |
| Book (catalogue) | In the catalogue, No longer in the catalogue (marked by the sync; history, reviews and saved entries kept, D78); back In the catalogue when a later sync has it again, with its QR code and label status kept (D83) |
| QR code | Generated, Label printed |
| Chatbot message | Saved |

## Drawing rules

Rules for the text of every activity diagram (D117, chosen by Chi on 06/12/2026; see
[decision-index.md](../project/decision-index.md)):

1. Action and decision text uses business verbs: what the actor or the system does or asks for, for example
   "Ask to print labels for the selected books", "Ask to end the staff session", "Ask to report a review". It never
   describes a click on a control ("Choose Print labels", "Select Save", "Choose Sign out").
2. An on-screen label may appear only inside «», in Vietnamese exactly as on the screen, for example
   "Confirm that the sheet was printed («Đã in xong»)".
3. Screen IDs (S-…, M-…) and component names (button, Toast, filter, link, card, modal, preview …) never appear in
   node text or in guards. Section 5 "Screens touched" of each activity diagram is the only place that maps nodes to
   screens and components.
4. A reworded node keeps its node ID. The screen list ([screen-list.md](../external-design/screen-list.md)) and the
   sequence diagrams that quote the node change in the same commit.

## Exit ticket (one per team)

**Draft by Claude, to be confirmed by Chi** (06/12/2026). The decisions cited are in
[decision-index.md](../project/decision-index.md#group-decisions-03122026).

1. Which use case surprised you most when you drew it, and why?
   - Draft answer: **UC-04 Write, edit and delete own book reviews.** It looked like three simple form actions,
     but AD-UC-04 needed 11 decisions. Drawing it showed that a signed-out author had no way to edit or delete
     their own review, because «Sửa» and «Xoá đánh giá» show only after sign-in (D65); the Text link «Đăng nhập
     để sửa hoặc xoá đánh giá của bạn» fixed it (D88). It also showed what happens to open reports when the
     author edits the review (D77) and which message an author gets for a review staff removed (MSG-19, D90).
2. One FR you added, changed or questioned because of a diagram.
   - Draft answer: **FR-02-21 Reject a duplicate report, changed by D86.** The decision `d2` of AD-UC-14 asked
     "Has the reader already reported this review?". Once AD-UC-04 let an author edit a reported review (D77),
     that guard would block a fair report of the new text. FR-02-21 now rejects a second report only while the
     review is unchanged since that reader's last report, and `d2` reads "since it was last edited".
3. One open question you will take to your client.
   - Draft answer: the project has no open question left, so this is the last one the team took to the client,
     with its answer: **"When the library withdraws a book, what happens to saved lists, reading history,
     reviews and its QR code?"** (raised while drawing AD-UC-15, AD-UC-12 and AD-UC-06). Answer, **D78**: the daily sync marks the
     book "no longer in the catalogue" and keeps its history, reviews and saved entries; the saved list shows
     MSG-18 instead of a shelf location and offers only «Bỏ khỏi danh sách» (FR-03-26); its QR code opens the
     "book cannot be found" page (FR-02-16); it leaves the QR label list (FR-02-23).
