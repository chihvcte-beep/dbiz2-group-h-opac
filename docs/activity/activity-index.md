# Activity Diagram Index: Group H Library Core System

One row per use case in the Use Case inventory (W0 Table 1). Every use case appears, even when it
needs no diagram, so a reader can see that the decision was made on purpose.

## Inputs check (Block 1: what Lesson 3 and Lesson 4 gave us)

Findings on the Lesson 3 and Lesson 4 inputs, met while drawing the activity diagrams. Every finding is closed.

| Finding | Result | Date | Applies to |
|---|---|---|---|
| The AI Service appears as a lifeline "inside Library Core System" in the sequences AI Service Chatbot and Reader Interaction Flow, and was drawn as a box nested in the system lane in UC-08 and UC-09. It is not an outside party on the Context Diagram, and `swimlane-beta` does not draw nested lanes. | AI steps are drawn in the Library Core System lane with the prefix "AI Service:" (AD-UC-08, AD-UC-09). Done. | 04/11/2026 | [ad-uc-08.md](ad-uc-08.md) `a1`; [ad-uc-09.md](ad-uc-09.md) `a1` |
| The system emails the OTP (FR-04-04), but the Context Diagram has no email service: "Email OTP" goes straight to the Reader. | No outside email service; the Context Diagram and AD-UC-11 stay as they are. Done. Later superseded by [ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md) (07/12/2026): the Email Service is an external entity of the Context Diagram and a lane of AD-UC-11. | 04/11/2026; 07/12/2026 | [context-diagram.md](../context/context-diagram.md); [ad-uc-11.md](ad-uc-11.md) |
| Processes started by time have no use case of their own: daily sync of catalogue, shelf placement, floors and rooms (FR-04-09), loan records (FR-04-10), sync failures (FR-04-11), room-code check (FR-01-05). Two timed steps are drawn inside other use cases as time events: QR generation (FR-02-07) in AD-UC-10 and history entries from loans (FR-03-03) in AD-UC-07. | QR generation stays in AD-UC-10 and loan history entries stay in AD-UC-07. A use case "Sync data from the library internal system" (started by time) is added for FR-04-09, FR-04-10, FR-04-11 and FR-01-05: done on 23/11/2026 as UC-15. | 04/11/2026; 23/11/2026 | [use-case-diagram.md](../use-case/use-case-diagram.md); [ad-uc-07.md](ad-uc-07.md) `t1`; [ad-uc-10.md](ad-uc-10.md) `t1`; [ad-uc-15.md](ad-uc-15.md); [screen-list.md](../external-design/screen-list.md); [usage-flow.md](../external-design/usage-flow.md) |
| Several sequence diagrams tell two use cases: User Interface Flow (UC-01 + UC-02), User Review Interaction Flow (UC-05 + UC-04), Book Review API Interaction (UC-06 + UC-04), Reader Interaction Flow (UC-07 + UC-09), User Review Reporting Flow (UC-14 + UC-13). | Split into one sequence per use case. Done 23/11/2026: SD-UC-01 … SD-UC-14. | 04/11/2026; 23/11/2026 | [use-case-diagram.md](../use-case/use-case-diagram.md) (SD-UC-01 … SD-UC-14) |
| `opt` / `alt` used for a reader's choice: map link (User Interface Flow), edit or delete own review (User Review Interaction Flow), view history or set preferences (Reader Interaction Flow). | The choices are decisions in AD-UC-02, AD-UC-04 and AD-UC-07; in the sequences `alt` is kept only for interaction conditions such as an API error. Done 23/11/2026: actor choices are marked sections in SD-UC-01 … SD-UC-14. | 04/11/2026; 23/11/2026 | [use-case-diagram.md](../use-case/use-case-diagram.md) (SD-UC-01 … SD-UC-14); [ad-uc-02.md](ad-uc-02.md) `d4`; [ad-uc-04.md](ad-uc-04.md) `d2`; [ad-uc-07.md](ad-uc-07.md) `d2` |
| W1 source traces that name the wrong use case: FR-04-05 and FR-04-06 → UC-13 (old account-linking use case, Won't); FR-02-10 → UC-14 (removal is done by staff in UC-13). | AD-UC-13 and AD-UC-14 leave these rows out and say why (v1.1). W1 corrected on 04/11/2026: FR-04-05 and FR-04-06 trace to UC-11 (online part, cut in W4; W0 Table 3), FR-02-10 traces to UC-13 only. Done (Integrator). | 04/11/2026 | [w1-function-list.md](../function-list/w1-function-list.md); [ad-uc-13.md](ad-uc-13.md); [ad-uc-14.md](ad-uc-14.md) |
| The sequence User Review Reporting Flow cites FR-02-10 for opening the reported-reviews list; W1 has FR-02-14 for that step. | Sequence step changed to FR-02-14. Done 23/11/2026 in SD-UC-13. | 04/11/2026; 23/11/2026 | [sd-uc-13.md](../use-case/sd-uc-13.md) |
| FRs missing from their diagrams: FR-03-02 and FR-03-13 (UC-03) and FR-03-02 and FR-03-03 (UC-07). FR-03-02 and FR-03-13 need an online book to be opened "from this platform", but the viewer and download were cut (FR-03-14, FR-03-15 Won't). | Drawn in v1.1: AD-UC-03 adds "Open an online book from the results" with the anonymous read log and the history entry; AD-UC-07 adds a time event (loan sync, FR-03-03) and an accept event (online book opened, FR-03-02). Both rest on online books in the results linking to the current OPAC, with the click recorded. Done. | 04/11/2026 | [ad-uc-03.md](ad-uc-03.md) `r3`, `s4`, `s5`; [ad-uc-07.md](ad-uc-07.md) `t1`, `e1` |

## Use cases

Rule used in this course: draw an activity diagram for every **Must** use case that has at least
one decision, more than one lane, or a time trigger. A use case that is a single display step gets
"not needed" and a one-line reason. A use case has at most one diagram, and one diagram never
covers two use cases.

All 15 use cases have at least one decision and two lanes, so all have a diagram, including the
Should and Could ones (drawn now rather than marked "later").

Priority: W0 Table 1 has no priority column, so the column below shows the effective priority (W4)
of the use case's main FR.

Business rules: the business rules BR-01 … BR-21 are listed in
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
| UC-07 | Update and view personal reading history and preferences | F-03 | Could (FR-03-01) | [ad-uc-07.md](ad-uc-07.md) | Reviewed | |
| UC-08 | AI-based conversational book search | F-03 | Could (FR-03-09) | [ad-uc-08.md](ad-uc-08.md) | Reviewed | |
| UC-09 | Automatic personalised book recommendations | F-03 | Could (FR-03-11) | [ad-uc-09.md](ad-uc-09.md) | Reviewed | |
| UC-10 | Print QR code labels for physical books (QR codes are generated automatically) | F-02 | Must (FR-02-08) | [ad-uc-10.md](ad-uc-10.md) | Reviewed | |
| UC-11 | Register and sign in (library card with email OTP) | F-04 | Must (FR-04-01) | [ad-uc-11.md](ad-uc-11.md) | Reviewed | |
| UC-12 | Save physical books to a personal list, and remove them | F-03 | Should (FR-03-06) | [ad-uc-12.md](ad-uc-12.md) | Reviewed | |
| UC-13 | Remove reviews that violate rules | F-02 | Should (FR-02-10) | [ad-uc-13.md](ad-uc-13.md) | Reviewed | |
| UC-14 | Report a review that violates rules | F-02 | Should (FR-02-09) | [ad-uc-14.md](ad-uc-14.md) | Reviewed | |
| UC-15 | Sync data from the library internal system (started by time) | F-04 | Must (FR-04-09) | [ad-uc-15.md](ad-uc-15.md) | Reviewed | |

Two Must functions belong to no use case and have no activity diagram on purpose: [FR-04-13](../function-list/w1-function-list.md#fr-04-13)
(deploy automatically) and [FR-04-14](../function-list/w1-function-list.md#fr-04-14) (run automated tests on every
change). They are work of the project team inside its own delivery pipeline: no reader, staff member or outside
system takes part, so there is no flow to draw. They are traced to the architecture instead
([architecture.md](../architecture/architecture.md) section 7).

Each activity diagram that settled open questions records the answers in its last section, Decisions.

Object state lists collected from all diagrams (copy into the data model in DBIZ3):

| Object | States |
|---|---|
| Review | Published, Edited after report (marked «Đã sửa» for staff), Removed (hidden from everyone, its author included) |
| Review report | Open, Dismissed, Upheld, Closed (the author deleted the review) |
| OTP | Active, Used, Expired, Invalidated |
| Reader session | Signed-in, Ended (when the reader closes the browser; no sign-out, no time-out) |
| Staff session | Signed-in, Ended (by «Đăng xuất», or when a role check finds the staff role withdrawn; no time-out) |
| Reading history entry | Reading, Finished (automatic entries start as Reading, 0 percent) |
| Online book read log entry | Recorded |
| Saved book entry | Saved |
| Book (catalogue) | In the catalogue, No longer in the catalogue (marked by the sync; history, reviews and saved entries kept); back In the catalogue when a later sync has it again, with its QR code and label status kept |
| QR code | Generated, Label printed |
| Chatbot message | Saved |

## Drawing rules

Rules for the text of every activity diagram:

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

**Written by Chi** (06/12/2026).

1. Which use case surprised you most when you drew it, and why?
   - Answer: **UC-04 Write, edit and delete own book reviews.** It looked like three simple form actions,
     but AD-UC-04 needed 11 decisions. Drawing it showed that a signed-out author had no way to edit or delete
     their own review, because «Sửa» and «Xoá đánh giá» show only after sign-in; the Text link «Đăng nhập
     để sửa hoặc xoá đánh giá của bạn» fixed it. It also showed what happens to open reports when the
     author edits the review and which message an author gets for a review staff removed (MSG-19).
2. One FR you added, changed or questioned because of a diagram.
   - Answer: **FR-02-21 Reject a duplicate report, which the team changed.** The decision `d2` of AD-UC-14 asked
     "Has the reader already reported this review?". Once AD-UC-04 let an author edit a reported review,
     that guard would block a fair report of the new text. FR-02-21 now rejects a second report only while the
     review is unchanged since that reader's last report, and `d2` reads "since it was last edited".
3. One open question you will take to your client.
   - Answer: **"When the library withdraws a book, what happens to saved lists, reading history,
     reviews and its QR code?"** (raised while drawing AD-UC-15, AD-UC-12 and AD-UC-06). The team set the
     answer below for the design (BR-21) and takes it to the library to confirm: the daily sync marks the
     book "no longer in the catalogue" and keeps its history, reviews and saved entries; the saved list shows
     MSG-18 instead of a shelf location and offers only «Bỏ khỏi danh sách» (FR-03-26); its QR code opens the
     "book cannot be found" page (FR-02-16); it leaves the QR label list (FR-02-23).

## Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | How are the steps of the AI Service drawn? It is not an outside party on the Context Diagram, and `swimlane-beta` does not draw nested lanes. | AI steps are drawn in the Library Core System lane, with the prefix "AI Service:" in the node text. The AI Service is not drawn as its own lane or as a box nested in the system lane. Decided by Chi. | 04/11/2026 | [ad-uc-08.md](ad-uc-08.md) `a1`; [ad-uc-09.md](ad-uc-09.md) `a1` |
| DEC-02 | What happens when a reader cancels sign-in («Huỷ») in the middle of another use case? The diagrams looped back to "Sign in now?". | The call to Sign in (UC-11) has two exits in each diagram: [Signed in] → the session check and the pending action continues; [Huỷ] → the flow ends, the reader stays on the starting screen, and M-F00-01 shows again only when the reader repeats the action. Decided by Chi. | 03/12/2026 | [ad-uc-04.md](ad-uc-04.md), [ad-uc-07.md](ad-uc-07.md), [ad-uc-08.md](ad-uc-08.md), [ad-uc-09.md](ad-uc-09.md), [ad-uc-12.md](ad-uc-12.md), [ad-uc-14.md](ad-uc-14.md) (call `c1`, final `stopC`) |
| DEC-03 | How is the text of actions and decisions written? Some nodes described button clicks («Choose Print labels», «Select Save», «Choose Sign out», «Select Report on a review»). | Action and decision text uses business verbs; an on-screen label may appear only inside «»; screen IDs and component names appear only in section 5 of each activity diagram (section Drawing rules). Reworded nodes keep their IDs, and the screen list and the sequence diagrams that quote them change in the same commit. Proposed by Claude, chosen by Chi. | 06/12/2026 | [ad-uc-10.md](ad-uc-10.md), [ad-uc-12.md](ad-uc-12.md), [ad-uc-13.md](ad-uc-13.md), [ad-uc-14.md](ad-uc-14.md); [sd-uc-10.md](../use-case/sd-uc-10.md), [sd-uc-12.md](../use-case/sd-uc-12.md), [sd-uc-13.md](../use-case/sd-uc-13.md), [sd-uc-14.md](../use-case/sd-uc-14.md); [screen-list.md](../external-design/screen-list.md) |
