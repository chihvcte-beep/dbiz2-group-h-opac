# Activity Diagram: AD-UC-14 Report a review that violates rules

| Field | Value |
|---|---|
| AD ID | AD-UC-14 |
| Use case | UC-14 Report a review that violates rules |
| Feature | F-02 Reviews & QR |
| Primary actor | Reader |
| Lanes | Reader · Library Core System |
| Inputs (L3-L5) | Context Diagram (Reader flow "Report reviews") · Use Case Diagram (UC-14, from View book reviews UC-05; includes Sign in UC-11) · Sequence: [SD-UC-14](../use-case/sd-uc-14.md) · W0 Table 1 (login required), Table 4 (Book review, ILF) · W1 rows FR-02-09, FR-02-21, FR-02-24, FR-04-08 (FR-02-10 is not part of UC-14) |
| Trigger | The reader asks to report a review (usually from UC-05) |
| Preconditions | The review is on public display. The reader may not be signed in yet: the flow checks the session (FR-04-08) and calls Sign in (UC-11). |
| Success end state | A report is saved against the selected review and the reader sees a confirmation. The review waits for staff in UC-13. |
| Failure end state | The reader wrote this review (FR-02-24), has already reported it (FR-02-21), chose not to sign in, or cancelled the report at the confirmation («Huỷ»). No report is saved. |
| FRs covered | FR-02-09, FR-02-21, FR-02-24, FR-04-08; FR-04-01 through the call to UC-11; FR-04-24 (return to the starting screen and continue) after the call |
| Business rules applied | A reader cannot report their own review, also when the report was requested before sign-in (FR-02-24). One report per reader per review, until the author edits it: after an edit the same reader may report it once more (FR-02-21). Reporting needs a signed-in reader (FR-04-08). A reported review stays public until staff remove it (FR-02-10, UC-13). |
| Version / status | v1.10 · Reviewed |
| Author | Hoa |

## 1. Diagram

Notation follows the DBIZ2 activity profile and the GeeksforGeeks notation sheet the team uses.
Rendered with `swimlane-beta`, which needs Mermaid 11.16 or later.

```mermaid
---
config:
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
    r1("Ask to report a review (FR-02-09)")
    d1{"Sign in now?"}
    c1[["Sign in (UC-11) (FR-04-01)"]]
    stopC@{ shape: fr-circ }
    d4{"Confirm the report?"}
    r3("Cancel the report («Huỷ») (FR-02-09)")
    r2("Submit the report for the selected review (FR-02-09)")
    stop1@{ shape: fr-circ }
    stop5@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    m0{" "}
    s0("Check the reader's session (FR-04-08)")
    d0{"Valid session?"}
    s1("Deny the request (FR-04-08)")
    d3{"Did the reader write this review?"}
    s5("Display that a reader cannot report<br/>their own review (FR-02-24)")
    d2{"Has the reader reported this review<br/>since it was last edited?"}
    s2("Display that the review has already been reported (FR-02-21)")
    s3("Save the report against the selected review (FR-02-09)")
    s4("Display a confirmation (FR-02-09)")
    stop2@{ shape: fr-circ }
    stop3@{ shape: fr-circ }
    stop4@{ shape: fr-circ }
  end

  start --> r1 --> m0 --> s0 --> d0
  d0 -->|"[No]"| s1 --> d1
  d1 -->|"[Yes]"| c1
  c1 -->|"[Signed in]"| m0
  c1 -->|"[Huỷ]"| stopC
  d1 -->|"[No]"| stop1
  d0 -->|"[Yes]"| d3
  d3 -->|"[Yes]"| s5 --> stop4
  d3 -->|"[No]"| d4
  d4 -->|"[No]"| r3 --> stop5
  d4 -->|"[Yes]"| r2 --> d2
  d2 -->|"[Yes]"| s2 --> stop2
  d2 -->|"[No]"| s3 --> s4 --> stop3
```

Reading notes:

- `c1` has two exits: after sign-in (**[Signed in]**) the flow re-enters through the merge `m0` and the
  session is checked again; **[Huỷ]** ends the flow at `stopC` and nothing is reported.
- `d3` runs after the session check because a signed-out reader sees Report on every review: the system knows who wrote the review only after sign-in.
- `d2` compares the reader's last report on this review with the last edit of the review: a report made
  before the author edited it does not block a new one.
- What happens to the report afterwards (remove or dismiss) is drawn in AD-UC-13.
- v1.7 (07/12/2026): before the report is sent the reader confirms it (`d4`, modal «Báo cáo đánh giá?», as in
  SD-UC-14). `[Yes]` submits the report (`r2`); `[No]` is «Huỷ» (`r3`), which ends the flow at `stop5` with
  nothing saved, as the deletion confirmation `d6` / `r5` in AD-UC-04. The confirmation comes after `d3`, so a
  reader is never asked to confirm a report on their own review.
- Release 1 ([W4](../function-list/w4-priorities.md) effective priorities): FR-02-09 is Should, FR-02-21 and FR-02-24
  are Could. The diagram draws the full flow; the two Could checks run only once their FRs are built.
  Without FR-02-24, `d3` and `s5` are skipped: `d0 [Yes]` goes straight to the confirmation `d4`, and a reader
  who asked to report while signed out can report their own review after sign-in. Without FR-02-21, `d2` and
  `s2` are skipped: `r2` goes straight to `s3`, and a repeat report by the same reader is saved as one more
  report on the review. The release-1 path is `r1` → `s0` → `d0` → `d4` → `r2` → `s3` → `s4`.

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| r1 | Action (Reader) | Ask to report a review | FR-02-09 |
| s0 | Action | Check the reader's session | FR-04-08 |
| d0 | Decision | Valid session? | FR-04-08 |
| s1 | Action | Deny the request | FR-04-08 |
| d1 | Decision (Reader) | Sign in now? | FR-04-08 |
| c1 | Call (Reader) | Sign in (UC-11); exits [Signed in] and [Huỷ] | FR-04-01, FR-04-24 |
| stopC | Flow final (Reader) | Sign-in cancelled: the reader stays on S-F02-01, the action is not done and is not asked again | FR-04-01 |
| d3 | Decision | Did the reader write this review? | FR-02-24 |
| s5 | Action | Display that a reader cannot report their own review | FR-02-24 |
| d4 | Decision (Reader) | Confirm the report? | FR-02-09 |
| r3 | Action (Reader) | Cancel the report («Huỷ») | FR-02-09 |
| r2 | Action (Reader) | Submit the report for the selected review | FR-02-09 |
| d2 | Decision | Has the reader reported this review since it was last edited? | FR-02-21 |
| s2 | Action | Display that the review has already been reported | FR-02-21 |
| s3 | Action | Save the report against the selected review | FR-02-09 |
| s4 | Action | Display a confirmation | FR-02-09 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| c1 [Huỷ] → stopC | the reader is not signed in | they choose «Báo cáo» on a review, then «Huỷ» on S-F00-01 | they are back on S-F02-01, nothing is reported and the modal does not show again by itself |
| d0 [No] → d1 [No] | the reader is not signed in | they select Report on review #91 and decline to sign in | the request is denied; no report is saved |
| d0 [No] → d1 [Yes] | the reader is not signed in | they sign in with card 0012345 | the session is checked again and the report form opens |
| d0 [No] → d1 [Yes] → d3 [Yes] | the signed-out reader with card 0012345 wrote review #88 | they select Report on #88 and sign in | no report is saved; a message says a reader cannot report their own review |
| d3 [No] → d4 [No] | reader 0012345 has not reported review #91 | they choose to report #91 and then «Huỷ» in the confirmation | no report is saved; review #91 and its report count stay as they were |
| d3 [No] → d4 [Yes] → d2 [Yes] | reader 0012345 reported review #91 yesterday | they submit a report on #91 again | no second report is saved; a message says the review has already been reported |
| d2 [No] | reader 0012345 has not reported review #91 | they submit a report on #91 | one report is saved against #91 and a confirmation is shown |
| d2 [No] (edited since) | reader 0012345 reported review #95 yesterday, and its author edited it this morning | they submit a report on #95 | a second report is saved against #95, it joins the open reports of #95 and a confirmation is shown |

## 4. Object states used

| Object | States in this diagram |
|---|---|
| Review report | Open (written by `s3`) |
| Review | Published (read; unchanged by reporting) |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Ask to report a review (r1) | S-F02-01 |
| Sign in now? (d1) | S-F02-01 (modal M-F00-01 "Sign in to continue?") |
| Sign in (UC-11) (c1) | S-F00-01 → S-F00-02, then back to S-F02-01; «Huỷ» on S-F00-01 / S-F00-02 also goes back (`stopC`) |
| Confirm the report? (d4), Submit the report for the selected review (r2), Cancel the report (r3) | S-F02-01 (modal M-F02-01-02 "Report this review?"; «Huỷ» closes it and goes back to S-F02-01) |
| See the confirmation (s4) | S-F02-01 (success state) |
| See that the review has already been reported (s2) | S-F02-01 (already-reported state) |
| See that a reader cannot report their own review (s5) | S-F02-01 (Error-4 Banner) |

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
| Every FR of UC-14 appears in the diagram | Pass (2 of 2 W1 rows whose source trace names UC-14, after the W1 trace correction) | Chi | 04/11/2026 |
| Lane names match the Context Diagram | Pass | Chi | 04/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.4: `d3`, `s5` and `stop4` added, each new action cites one FR | Pass (checked by script and by reading) | Chi | 23/11/2026 |
| v1.5: `d2` reworded, note and test added; flows unchanged | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass with 1 finding: `r1` named a button ("Select Report"). Fixed in v1.6: reworded with a business verb, with the screen list and SD-UC-14 | Chi | 06/12/2026 |
| v1.6: `r1` reworded with a business verb; node IDs and flows unchanged | Pass (checked by reading) | Chi | 06/12/2026 |
| v1.7: decision `d4` with guards on both flows, action `r3` (one FR, FR-02-09) and final node `stop5` added; no other node ID changed; matches the confirmation and «Huỷ» of SD-UC-14 | Pass (checked by script and by reading) | Chi | 07/12/2026 |
| Renders after v1.7 (Mermaid 11.17.2, swimlane-beta, headless Chrome) | Pass | Chi | 07/12/2026 |
| v1.8: `c1` also traces FR-04-24 (return to the starting screen and continue the pending action, BR-04); no node or flow changed | Pass (checked by reading) | Chi | 07/12/2026 |
| v1.9: reading note on the release-1 path without the Could checks `d3` (FR-02-24) and `d2` (FR-02-21); no node or flow changed | Pass (checked by reading) | Chi | 07/12/2026 |
| v1.10: screen list row `s5` points to the Error-4 Banner of S-F02-01 (it pointed to Error-3, the already-reported Toast); no node or flow changed | Pass (checked by reading against screen-spec-s-f02-01.md section 4) | Chi | 07/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Must the reader give a reason for the report? | No reason field; FR-02-09 asks for none. Decided by Chi. | 04/11/2026 | `r2`; [screen-spec-s-f02-01.md](../external-design/screens/specs/screen-spec-s-f02-01.md) (M-F02-01-02); [screen-spec-s-f02-04.md](../external-design/screens/specs/screen-spec-s-f02-04.md) |
| DEC-02 | W1 traced FR-02-10 (review and remove reported reviews) to UC-14, but it is done by On-site Staff and drawn in AD-UC-13. Is it part of UC-14? | No; UC-14 ends when the report is saved. FR-02-10 is not drawn or counted here; it is cited only as a business rule (a reported review stays public until staff remove it). W1 was corrected on 04/11/2026: its source trace names UC-13 only. Decided by Chi. | 04/11/2026 | Inputs row and business rules of this file; [w1-function-list.md](../function-list/w1-function-list.md) (FR-02-10); [w0-scope.md](../function-list/w0-scope.md#business-rules) (BR-15) |
| DEC-03 | Release 1 has FR-02-09 (Should) but not FR-02-21 or FR-02-24 (Could). How does the diagram show which flow applies? | The diagram keeps the full flow; a reading note names the release-1 path and what is skipped while the Could checks are not built (`d3`, `s5`, `d2`, `s2`). Neither FR changes priority. Decided by Chi. | 07/12/2026 | Reading notes of this file; [sd-uc-14.md](../use-case/sd-uc-14.md) |
