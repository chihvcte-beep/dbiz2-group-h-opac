# Activity Diagram: AD-UC-04 Write, edit and delete own book reviews

| Field | Value |
|---|---|
| AD ID | AD-UC-04 |
| Use case | UC-04 Write, edit and delete own book reviews |
| Feature | F-02 Reviews & QR |
| Primary actor | Reader |
| Lanes | Reader · Library Core System |
| Inputs (L3-L5) | Context Diagram (Reader flows "Reviews", "Reviews from other readers") · Use Case Diagram (UC-04, includes Sign in UC-11) · Sequence: [SD-UC-04](../use-case/sd-uc-04.md) · W0 Table 1 (login required), Table 4 (Book review, ILF) · W1 rows FR-02-01, FR-02-03, FR-02-04, FR-02-11, FR-02-12, FR-02-22, FR-04-08 |
| Trigger | The reader asks to write, edit or delete a review on a book |
| Preconditions | The book is in the synced catalogue. The reader may not be signed in yet: the flow checks the session (FR-04-08) and calls Sign in (UC-11). |
| Success end state | The review is saved, replaced or removed from public display, and the reader sees a confirmation and the updated review list of the book (FR-02-12). |
| Failure end state | Nothing is saved: the text failed the check or the review is not the reader's own (error message, FR-02-11); or the reader cancelled the deletion; or the reader chose not to sign in. |
| FRs covered | FR-02-01, FR-02-03, FR-02-04, FR-02-11, FR-02-12, FR-02-22, FR-04-08; FR-04-01 through the call to UC-11; FR-04-24 (return to the starting screen and continue) after the call |
| Business rules applied | Review text is not empty, at most 2,000 characters, plain text (FR-02-01, FR-02-03). A reader edits or deletes only their own review, and a review removed from public display can no longer be edited (FR-02-03, FR-02-04, FR-02-11). Editing a reported review keeps its open reports open and marks it as edited after it was reported (FR-02-03); deleting it closes its open reports (FR-02-04). Deletion needs a confirmation (FR-02-04). For each review the reader chooses to post under the full name on the library card or as «Bạn đọc ẩn danh» (FR-02-22). Review actions need a signed-in reader (FR-04-08). A review action asked for before sign-in is kept: after sign-in it continues by itself; if the reader cancels sign-in it is still waiting, with the text kept on screen. |
| Version / status | v1.6 · Reviewed |
| Author | Hoa |

## 1. Diagram

Notation follows the DBIZ2 activity profile and the GeeksforGeeks notation sheet the team uses.
Rendered with `swimlane-beta`, which needs Mermaid 11.16 or later.

```mermaid
---
config:
  flowchart:
    rankSpacing: 80
  theme: base
  themeVariables:
    primaryColor: "#d5e8d4"
    primaryBorderColor: "#333333"
    lineColor: "#000000"
    clusterBkg: "#ffffff"
    clusterBorder: "#333333"
---
swimlane-beta TB
  subgraph RDR["Reader"]
    start@{ shape: sm-circ }
    r1("Request a review action on a book (FR-04-08)")
    d1{"Sign in now?"}
    c1[["Sign in (UC-11) (FR-04-01)"]]
    stopC@{ shape: fr-circ }
    mD{" "}
    d2{"Which action?"}
    r8("Ask to sign in to edit or delete own review (FR-04-08)")
    d10{"Sign in now?"}
    c2[["Sign in (UC-11) (FR-04-01)"]]
    stop5@{ shape: fr-circ }
    stopC2@{ shape: fr-circ }
    r6("Choose to post under own name or anonymously (FR-02-22)")
    r2("Submit a new review text (FR-02-01)")
    r7("Choose to show own name or post anonymously (FR-02-22)")
    r3("Submit an edited text of own review (FR-02-03)")
    r4("Choose own review to delete (FR-02-04)")
    d6{"Confirm the deletion?"}
    r5("Cancel the deletion (FR-02-04)")
    stop1@{ shape: fr-circ }
    stop2@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    m0{" "}
    s0("Check the reader's session (FR-04-08)")
    d0{"Valid session?"}
    s1("Deny the request (FR-04-08)")
    d8{"Which action was requested?"}
    s2("Check the text: not empty, at most<br/>2,000 characters, plain text (FR-02-01)")
    d3{"Does the text pass the check?"}
    s3("Save the review against that book and that reader (FR-02-01)")
    d4{"Is it the reader's own,<br/>still published review?"}
    s4("Check the edited text with the same rules (FR-02-03)")
    d5{"Does the text pass the check?"}
    s5("Replace the review text, keeping<br/>the link to the same book (FR-02-03)")
    d9{"Does the review have open reports?"}
    s10("Keep its open reports open and mark the review<br/>as edited after it was reported (FR-02-03)")
    m4{" "}
    d7{"Is it the reader's own,<br/>still published review?"}
    s6("Remove the review from public display<br/>and close its open reports (FR-02-04)")
    me{" "}
    s7("Reject the action and show an error message (FR-02-11)")
    m3{" "}
    s9("Show the reviewer as the full name<br/>or «Bạn đọc ẩn danh» (FR-02-22)")
    m2{" "}
    s8("Show a confirmation and the<br/>updated review list of the book (FR-02-12)")
    s11("Show «Sửa» and «Xoá đánh giá»<br/>on the reader's own review (FR-02-03)")
    stop3@{ shape: fr-circ }
    stop4@{ shape: fr-circ }
  end

  start --> r1 --> mD --> d2
  d2 -->|"[Sign in to edit or delete] (signed-out reader)"| r8 --> d10
  d10 -->|"[No]"| stop5
  d10 -->|"[Yes]"| c2
  c2 -->|"[Huỷ]"| stopC2
  c2 -->|"[Signed in]"| s11 --> mD
  d2 -->|"[Write]"| r6 --> r2 --> m0
  d2 -->|"[Edit] (signed-in author only)"| r7 --> r3 --> m0
  d2 -->|"[Delete] (signed-in author only)"| r4 --> m0
  m0 --> s0 --> d0
  d0 -->|"[No]"| s1 --> d1
  d1 -->|"[Yes]"| c1
  c1 -->|"[Signed in]"| m0
  c1 -->|"[Huỷ]"| stopC
  d1 -->|"[No]"| stop1
  d0 -->|"[Yes]"| d8
  d8 -->|"[Write]"| s2 --> d3
  d3 -->|"[Yes]"| s3 --> m3
  d3 -->|"[No]"| me
  d8 -->|"[Edit]"| d4
  d4 -->|"[No]"| me
  d4 -->|"[Yes]"| s4 --> d5
  d5 -->|"[Yes]"| s5 --> d9
  d9 -->|"[Yes]"| s10 --> m4
  d9 -->|"[No]"| m4
  m4 --> m3
  d5 -->|"[No]"| me
  d8 -->|"[Delete]"| d6
  d6 -->|"[No]"| r5 --> stop2
  d6 -->|"[Yes]"| d7
  d7 -->|"[Yes]"| s6 --> m2
  d7 -->|"[No]"| me
  m3 --> s9 --> m2
  me --> s7 --> stop3
  m2 --> s8 --> stop4
```

Reading notes:

- `c1` is a call to another use case (the rake symbol): sign-in is drawn once in AD-UC-11, not
  copied here. It has two exits: **[Signed in]** re-enters through the merge `m0` and the session is
  checked again; **[Huỷ]** ends the flow at `stopC`.
- «Sửa» and «Xoá đánh giá» show only to the signed-in author, so `[Edit]` and `[Delete]` are chosen only
  by a signed-in reader; a signed-out reader reaches `d0 [No]` only through `[Write]`.
- v1.5: a signed-out reader who wants to edit or delete an own review chooses the Text link «Đăng nhập để sửa
  hoặc xoá đánh giá của bạn» (`r8`), which opens M-F00-01 (`d10`). After sign-in (`c2` [Signed in]) the page shows
  «Sửa» and «Xoá đánh giá» on the reader's own review (`s11`) and the reader chooses again in `d2` through the merge
  `mD`. No action is pending here, so nothing continues by itself.
- The pending action is kept. After the code is accepted the reader is back on the screen
  where sign-in started and the action already chosen in `d2` continues by itself: the flow
  re-enters at `m0` and the system decision `d8` takes that action, so the reader does not choose
  or type again. If the reader cancels sign-in («Huỷ»), `c1` takes its [Huỷ] exit to `stopC`: the reader
  is back on the starting screen with nothing lost (the review text stays), and `d1` is asked again only
  when the reader repeats the action.
- `r6` and `r7` are the checkbox «Đăng ẩn danh» in the review panel (FR-02-22). `m3` gathers the
  saved and the replaced review before `s9` sets the name shown on the review.
- `me` gathers every rejection so one action (`s7`) shows the error; `m2` gathers every success so
  one action (`s8`) shows the confirmation.
- "Delete" removes the review from public display (state `Removed`); it is not erased from storage. Its open
  reports close.
- v1.4: `d9` / `s10` keep the open reports of an edited review and mark it «Đã sửa» for staff
  (S-F02-04); staff then judge the current text (AD-UC-13). `d4` also rejects an edit of a review that was
  removed: it is hidden from its author too (FR-02-13), so the edit can only arrive from an old page. `d7` rejects a
  delete of such a review in the same way, with MSG-19 (FR-02-11).

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| r1 | Action (Reader) | Request a review action on a book | FR-04-08 |
| s0 | Action | Check the reader's session | FR-04-08 |
| d0 | Decision | Valid session? | FR-04-08 |
| s1 | Action | Deny the request | FR-04-08 |
| d1 | Decision (Reader) | Sign in now? | FR-04-08 |
| c1 | Call (Reader) | Sign in (UC-11); exits [Signed in] and [Huỷ] | FR-04-01, FR-04-24 |
| stopC | Flow final (Reader) | Sign-in cancelled: the reader stays on S-F02-01 / S-F02-02, the action is not done and is not asked again | FR-04-01 |
| d2 | Decision (Reader) | Which action? | FR-02-01, FR-02-03, FR-02-04 |
| r8 | Action (Reader) | Ask to sign in to edit or delete own review | FR-04-08 |
| d10 | Decision (Reader) | Sign in now? | FR-04-08 |
| c2 | Call (Reader) | Sign in (UC-11); exits [Signed in] and [Huỷ] | FR-04-01 |
| s11 | Action | Show «Sửa» and «Xoá đánh giá» on the reader's own review | FR-02-03 |
| d8 | Decision | Which action was requested? | FR-02-01, FR-02-03, FR-02-04 |
| r6 | Action (Reader) | Choose to post under own name or anonymously | FR-02-22 |
| r2 | Action (Reader) | Submit a new review text | FR-02-01 |
| s2 | Action | Check the text: not empty, at most 2,000 characters, plain text | FR-02-01 |
| d3 | Decision | Does the text pass the check? | FR-02-01, FR-02-11 |
| s3 | Action | Save the review against that book and that reader | FR-02-01 |
| r7 | Action (Reader) | Choose to show own name or post anonymously | FR-02-22 |
| r3 | Action (Reader) | Submit an edited text of own review | FR-02-03 |
| d4 | Decision | Is it the reader's own, still published review? | FR-02-03, FR-02-11 |
| s4 | Action | Check the edited text with the same rules | FR-02-03 |
| d5 | Decision | Does the text pass the check? | FR-02-03, FR-02-11 |
| s5 | Action | Replace the review text, keeping the link to the same book | FR-02-03 |
| d9 | Decision | Does the review have open reports? | FR-02-03 |
| s10 | Action | Keep its open reports open and mark the review as edited after it was reported | FR-02-03 |
| r4 | Action (Reader) | Choose own review to delete | FR-02-04 |
| d6 | Decision (Reader) | Confirm the deletion? | FR-02-04 |
| r5 | Action (Reader) | Cancel the deletion | FR-02-04 |
| d7 | Decision | Is it the reader's own, still published review? | FR-02-04, FR-02-11 |
| s6 | Action | Remove the review from public display and close its open reports | FR-02-04 |
| s9 | Action | Show the reviewer as the full name or «Bạn đọc ẩn danh» | FR-02-22 |
| s7 | Action | Reject the action and show an error message | FR-02-11 |
| s8 | Action | Show a confirmation and the updated review list of the book | FR-02-12 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| c1 [Huỷ] → stopC | the reader is not signed in | they choose «Đăng đánh giá», then «Huỷ» on S-F00-01 | they are back on the same screen with the text kept and no sign-in question shows again |
| d0 [No] → d1 [No] | the reader is not signed in | they choose Write review and then decline to sign in | the request is denied and nothing is saved |
| d0 [No] → d1 [Yes] | the reader is not signed in | they submit a review and sign in with card 0012345 | the session is checked again and the review is posted without submitting it again |
| d0 [No] → d1 [Yes] (pending action) | the reader is not signed in and has typed a 350-character review | they choose «Đăng đánh giá» and sign in with card 0012345 | they are back on the same screen and the review is posted without typing it again; a confirmation and the updated list are shown |
| d1 [Yes] → sign-in cancelled | the reader is not signed in and has typed a review | they choose «Đăng đánh giá», then «Huỷ» on the sign-in screen | they are back on the same screen with the text kept; nothing is saved until they choose «Đăng đánh giá» again, which asks them to sign in again |
| d2 [Edit] / [Delete] hidden | the reader is not signed in and wrote review #88 earlier | they open the review list | #88 shows without «Sửa» and «Xoá đánh giá»; the Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn» shows under the review editor |
| d2 [Sign in to edit or delete] → d10 [Yes] → c2 [Signed in] | the reader is not signed in and wrote review #88 earlier | they choose the link and sign in with card 0012345 | they are back on the same book page and #88 shows «Sửa» and «Xoá đánh giá» |
| d10 [No] / c2 [Huỷ] | the reader is not signed in | they choose the link, then «Để sau» or «Huỷ» | they stay on the same page; nothing changes |
| d2 [Write] → d0 [Yes] → d8 [Write] → d3 [Yes] | a signed-in reader | they submit a 350-character plain-text review | the review is saved for that book and reader; a confirmation and the updated list are shown |
| d3 [Yes] (anonymous) | a signed-in reader | they tick «Đăng ẩn danh» and submit a review | the review is saved and shown under «Bạn đọc ẩn danh» |
| d3 [No] | a signed-in reader | they submit a review of 2,001 characters | nothing is saved and an error message says the text is too long |
| d8 [Edit] → d4 [Yes] → d5 [Yes] | the reader owns review #88 on the book | they submit a new 500-character text | review #88 shows the new text, still on the same book; a confirmation is shown |
| d4 [No] | review #91 belongs to another reader | the reader sends an edit for #91 | nothing changes and an error message is shown |
| d4 [No] (removed) | the reader's review #88 was removed by staff while their old page stayed open | they send an edit for #88 | nothing changes and MSG-19 «Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa.» is shown; #88 stays hidden |
| d5 [Yes] → d9 [Yes] | the reader owns review #95, which has 1 open report | they submit a new text | #95 shows the new text; the report stays open and staff see #95 with «Đã sửa» |
| d5 [Yes] → d9 [No] | the reader owns review #88, which has no report | they submit a new text | #88 shows the new text; nothing is marked |
| d5 [No] | the reader owns review #88 | they submit an empty text | review #88 keeps its old text and an error message is shown |
| d8 [Delete] → d6 [No] | the reader owns review #88 | they choose Delete and then Cancel | review #88 stays public; the activity ends |
| d6 [Yes] → d7 [Yes] | the reader owns review #88 | they choose Delete and confirm | review #88 is no longer shown publicly and any open report on it closes; a confirmation and the updated list are shown |
| d7 [No] | review #91 belongs to another reader | the reader sends a confirmed delete for #91 | review #91 stays public and an error message is shown |
| d7 [No] (removed) | the reader's review #88 was removed by staff while their old page stayed open | they send a confirmed delete for #88 | nothing changes and MSG-19 «Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa.» is shown |

## 4. Object states used

| Object | States in this diagram |
|---|---|
| Review | Published (written by `s3`, `s5`), Edited after report (marked by `s10`), Removed (written by `s6`) |
| Review report | Open (kept by `s10`), Closed (by `s6`) |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Request a review action on a book (r1), Which action? (d2) | S-F02-01 (or S-F02-02 when reached by QR, UC-06) |
| Sign in now? (d1) | S-F02-01 / S-F02-02 (modal M-F00-01 "Sign in to continue?") |
| Ask to sign in to edit or delete own review (r8), Sign in now? (d10), Sign in (UC-11) (c2) | S-F02-01 / S-F02-02 (Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn») → M-F00-01 → S-F00-01 → S-F00-02 → back to S-F02-01 / S-F02-02 |
| Sign in (UC-11) (c1) | S-F00-01 → S-F00-02, then back to S-F02-01 / S-F02-02, where the pending action continues; «Huỷ» on S-F00-01 / S-F00-02 also goes back (`stopC`), with the typed text kept |
| Choose to post under own name or anonymously (r6, r7) | S-F02-01 / S-F02-02 (Checkbox «Đăng ẩn danh») |
| Submit a new review text (r2), Submit an edited text of own review (r3), Choose own review to delete (r4) | S-F02-01 / S-F02-02 (review panel) |
| Confirm the deletion? (d6), Cancel the deletion (r5) | S-F02-01 / S-F02-02 (modal M-F02-01-01 "Delete your review?") |
| See the error message (s7) | S-F02-01 / S-F02-02 (error state) |
| See the confirmation and the updated review list (s8) | S-F02-01 / S-F02-02 (success state) |

## 6. Open questions

None.

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders (Mermaid 12.2.0, swimlane-beta) | Pass | Chi | 04/11/2026 |
| Every decision has guards on all outgoing flows | Pass | Chi | 04/11/2026 |
| No action or decision has two incoming flows without a merge | Pass | Chi | 04/11/2026 |
| Every fork has a matching join | Not applicable (no fork) | Chi | 04/11/2026 |
| Every action cites one FR | Pass | Chi | 04/11/2026 |
| Every FR of UC-04 appears in the diagram | Pass (7 of 7 W1 FRs whose source trace names UC-04, with FR-02-22 since v1.3) | Chi | 04/11/2026 |
| Lane names match the Context Diagram | Pass | Chi | 04/11/2026 |
| v1.2 pending-action rule: business rules, reading notes and tests updated; diagram and node trace unchanged | Pass (checked by reading) | Chi | 22/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.3: action chosen before the session check so it continues after sign-in, `d8`, FR-02-22 (`r6`, `r7`, `s9`) | Pass (checked by script and by reading) | Chi | 23/11/2026 |
| Renders after v1.3 (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 23/11/2026 |
| v1.4: decision `d9`, action `s10`, merge `m4` added; `s6` and `d4` reworded; `d9` has guards on both flows | Pass (checked by reading) | Chi | 03/12/2026 |
| v1.5: branch `[Sign in to edit or delete]` (`r8`, `d10`, `c2`, `s11`, merge `mD`) added; MSG-19 for a removed review at `d4` / `d7`; guards on all new flows | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass with 2 findings fixed: `d7` now also rejects the delete of a removed review (MSG-19); screen and component names taken out of the trace of `r8` and `d10` | Chi | 06/12/2026 |
| v1.6: `c1` also traces FR-04-24 (return to the starting screen and continue the pending action, BR-04); no node or flow changed | Pass (checked by reading) | Chi | 07/12/2026 |
| Rendered diagram checked for overlapping text: the labels `[Edit]` and `[Sign in to edit or delete]` at `d2` overlapped; rank spacing set to 80, no node, flow or label changed | Pass (mermaid@11, Chrome; no text overlaps) | Chi | 07/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | May a reader write more than one review for the same book? | Yes; FR-02-01 sets no limit. Decided by Chi. | 04/11/2026 | `s3` |
| DEC-02 | Is an edited review marked "edited" with a date? | No marker for readers in release 1. Only staff see the mark «Đã sửa», on the reported-reviews card of a review edited after it was reported. Decided by Chi. | 04/11/2026 | `s5`, `s10`; [screen-spec-s-f02-01.md](../external-design/screens/specs/screen-spec-s-f02-01.md), [screen-spec-s-f02-02.md](../external-design/screens/specs/screen-spec-s-f02-02.md), [screen-spec-s-f02-04.md](../external-design/screens/specs/screen-spec-s-f02-04.md) |
| DEC-03 | How long is a removed review kept in storage? | Kept with state Removed; no automatic purge in release 1. Decided by Chi. | 04/11/2026 | `s6`, section 4; [w0-scope.md](../function-list/w0-scope.md#business-rules) (BR-13) |
