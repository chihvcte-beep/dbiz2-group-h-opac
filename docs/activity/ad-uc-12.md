# Activity Diagram: AD-UC-12 Save physical books to a personal list and remove them

| Field | Value |
|---|---|
| AD ID | AD-UC-12 |
| Use case | UC-12 Save physical books to a personal list for finding them later in the library, and remove them from the list |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Primary actor | Reader |
| Lanes | Reader · Library Core System |
| Inputs (L3-L5) | Context Diagram (Reader flows "Save / remove book", "Saved list", "Shelf location & library map") · Use Case Diagram (UC-12, includes Sign in UC-11) · Sequence: [SD-UC-12](../use-case/sd-uc-12.md) · W0 Table 1 (login required), Table 4 (Saved books list, ILF; Book placement & library layout, EIF) · W1 rows FR-03-06, FR-03-07, FR-03-08, FR-03-24, FR-03-25, FR-03-26, FR-01-07, FR-04-08 |
| Trigger | The reader asks for a saved-books action: save a physical book, or open the saved books list |
| Preconditions | The reader may not be signed in yet: the flow checks the session (FR-04-08) and calls Sign in (UC-11). |
| Success end state | The book is added to the saved list and the save Toast is shown on S-F01-01; or the saved list is shown on S-F03-03 with the shelf location of each book, after any removals, and the reader leaves the list. |
| Failure end state | The book is already saved (FR-03-24), or the list is empty (FR-03-25), or the reader chose not to sign in. |
| FRs covered | FR-03-06, FR-03-07, FR-03-08, FR-03-24, FR-03-25, FR-03-26, FR-01-07, FR-04-08; FR-04-01 through the call to UC-11; FR-04-24 (return to the starting screen and continue) after the call |
| Business rules applied | Only physical books can be saved (UC-12 name, FR-03-06). A book appears in the list only once (FR-03-24). A missing or inconsistent shelf location is shown as unavailable, with the same rule as UC-01 (FR-01-07). A saved book that is no longer in the catalogue stays in the list with its title, MSG-18 and only «Bỏ khỏi danh sách» (FR-03-26). A save or an open-list request made before sign-in is kept and continues by itself after sign-in. |
| Version / status | v1.7 · Reviewed |
| Author | Nhi |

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
    d1{"Sign in now?"}
    c1[["Sign in (UC-11) (FR-04-01)"]]
    stopC@{ shape: fr-circ }
    d2{"Which action?"}
    r2("Ask to save a physical book<br/>to the saved books list (FR-03-06)")
    r3("Open the saved books list (FR-03-07)")
    d6{"Remove a saved book?"}
    r4("Ask to remove a book<br/>from the saved books list (FR-03-08)")
    stop1@{ shape: fr-circ }
    stop2@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    m0{" "}
    s0("Check the reader's session (FR-04-08)")
    d0{"Valid session?"}
    s1("Deny access (FR-04-08)")
    d7{"Which action was requested?"}
    d3{"Is the book already in the saved list?"}
    s2("Display that the book is already saved (FR-03-24)")
    s3("Add the book to the reader's saved books list (FR-03-06)")
    m2{" "}
    s4("Retrieve the saved books with their synced shelf locations (FR-03-07)")
    d4{"Is the list empty?"}
    s5("Display that no books have been saved yet (FR-03-25)")
    d5{"Does any saved book still in the catalogue<br/>have a missing or inconsistent shelf location?"}
    s6("Show shelf location unavailable for those books<br/>and direct the reader to library staff (FR-01-07)")
    m3{" "}
    d8{"Is any saved book no longer<br/>in the catalogue?"}
    s10("Show those books with MSG-18 and only<br/>«Bỏ khỏi danh sách» (FR-03-26)")
    m4{" "}
    s7("Display the saved books with the<br/>shelf location of each book (FR-03-07)")
    s8("Delete the book from the reader's saved books list (FR-03-08)")
    s9("Confirm the save: «Đã lưu sách vào danh sách của bạn.» (FR-03-06)")
    stop3@{ shape: fr-circ }
    stop4@{ shape: fr-circ }
    stop5@{ shape: fr-circ }
  end

  start --> d2
  d2 -->|"[Save a book]"| r2 --> m0
  d2 -->|"[View saved books]"| r3 --> m0
  m0 --> s0 --> d0
  d0 -->|"[No]"| s1 --> d1
  d1 -->|"[Yes]"| c1
  c1 -->|"[Signed in]"| m0
  c1 -->|"[Huỷ]"| stopC
  d1 -->|"[No]"| stop1
  d0 -->|"[Yes]"| d7
  d7 -->|"[Save a book]"| d3
  d3 -->|"[Yes]"| s2 --> stop3
  d3 -->|"[No]"| s3 --> s9 --> stop4
  d7 -->|"[View saved books]"| m2 --> s4 --> d4
  d4 -->|"[Yes]"| s5 --> stop5
  d4 -->|"[No]"| d5
  d5 -->|"[Yes]"| s6 --> m3
  d5 -->|"[No]"| m3
  m3 --> d8
  d8 -->|"[Yes]"| s10 --> m4
  d8 -->|"[No]"| m4
  m4 --> s7 --> d6
  d6 -->|"[Yes]"| r4 --> s8 --> m2
  d6 -->|"[No: leave the list]"| stop2
```

Reading notes:

- v1.4: the loop is split by screen. Saving happens on S-F01-01 and ends there, with the save
  Toast `s9` or the already-saved Toast `s2`. Viewing and removing happen on S-F03-03: after a removal
  the list reloads through `m2`, and the reader can remove again until they leave the list. The old
  merge `m1` sent a reader on S-F03-03 back to a choice that offered Save, which S-F03-03 does not have.
- The reader chooses the action before the session is checked. After sign-in the flow re-enters at
  `m0` and the system decision `d7` takes the action already chosen, so the book is saved or the
  list opens without the reader choosing again.
- After a removal the list is loaded again through `m2`, so the reader always sees the current list
  with current shelf locations.
- `m3` gathers the two shelf-location cases before the list is displayed. `d5` looks only at books still in the
  catalogue: a book no longer in it shows MSG-18 instead of a shelf location (`s10`, FR-03-26), never the
  "shelf location unavailable" message as well.
- v1.5: `d8` / `s10` handle a saved book the daily sync no longer finds in the catalogue; its
  entry is kept with its title, shows MSG-18 instead of a shelf location and can only be removed. `m4`
  gathers both cases before `s7`.
- v1.3: the first step `r1` "Request a saved-books action" is removed. It was the same click as `r2`
  (Save) or `r3` (open the list).

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| s0 | Action | Check the reader's session | FR-04-08 |
| d0 | Decision | Valid session? | FR-04-08 |
| s1 | Action | Deny access | FR-04-08 |
| d1 | Decision (Reader) | Sign in now? | FR-04-08 |
| c1 | Call (Reader) | Sign in (UC-11); exits [Signed in] and [Huỷ] | FR-04-01, FR-04-24 |
| stopC | Flow final (Reader) | Sign-in cancelled: the reader stays on S-F01-01 / S-F03-03, the action is not done and is not asked again | FR-04-01 |
| d2 | Decision (Reader) | Which action? | FR-03-06, FR-03-07 |
| d7 | Decision | Which action was requested? | FR-03-06, FR-03-07 |
| r2 | Action (Reader) | Ask to save a physical book to the saved books list | FR-03-06 |
| d3 | Decision | Is the book already in the saved list? | FR-03-24 |
| s2 | Action | Display that the book is already saved | FR-03-24 |
| s3 | Action | Add the book to the reader's saved books list | FR-03-06 |
| s9 | Action | Confirm the save: «Đã lưu sách vào danh sách của bạn.» | FR-03-06 |
| r3 | Action (Reader) | Open the saved books list | FR-03-07 |
| s4 | Action | Retrieve the saved books with their synced shelf locations | FR-03-07 |
| d4 | Decision | Is the list empty? | FR-03-25 |
| s5 | Action | Display that no books have been saved yet | FR-03-25 |
| d5 | Decision | Does any saved book still in the catalogue have a missing or inconsistent shelf location? | FR-01-07, FR-03-26 |
| s6 | Action | Show shelf location unavailable for those books and direct the reader to library staff | FR-01-07 |
| d8 | Decision | Is any saved book no longer in the catalogue? | FR-03-26 |
| s10 | Action | Show those books with MSG-18 and only «Bỏ khỏi danh sách» | FR-03-26 |
| s7 | Action | Display the saved books with the shelf location of each book | FR-03-07 |
| d6 | Decision (Reader) | Remove a saved book? | FR-03-08 |
| r4 | Action (Reader) | Ask to remove a book from the saved books list | FR-03-08 |
| s8 | Action | Delete the book from the reader's saved books list | FR-03-08 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| c1 [Huỷ] → stopC | the reader is not signed in | they choose «Lưu vào danh sách» on S-F01-01, then «Huỷ» on S-F00-01 | they are back on S-F01-01, nothing is saved and the modal does not show again by itself |
| d0 [No] → d1 [No] | the reader is not signed in | they select Save and decline to sign in | access is denied; nothing is saved |
| d0 [No] → d1 [Yes] | the reader is not signed in | they select Save and sign in with card 0012345 | the session is checked again and the book is saved without selecting Save again |
| d7 [Save a book] → d3 [Yes] | "Principles of Economics" is already in the reader's list | they select Save on it | nothing is added; the Toast «Sách này đã có trong danh sách của bạn.» is shown and the activity ends on S-F01-01 |
| d3 [No] | the book is not in the list | the reader selects Save on it | the book is added to the list and the Toast «Đã lưu sách vào danh sách của bạn.» is shown on S-F01-01 |
| d7 [View saved books] → d4 [Yes] | the reader's list is empty | they open the saved books list | a message says no books have been saved yet |
| d4 [No] → d5 [No] | the list holds 2 books, both with complete shelf codes | the reader opens the list | both books are shown with floor, room and shelf code |
| d5 [Yes] | 1 of 3 saved books has no room code | the reader opens the list | that book shows "shelf location unavailable, ask library staff"; the other 2 show their shelf codes |
| d8 [Yes] | "Quản trị học" was withdrawn by the library and is missing from last night's sync | the reader opens the list | it shows its title, «Sách này không còn trong danh mục của thư viện.» and only «Bỏ khỏi danh sách»; the other books are unchanged |
| d6 [Yes] | the list holds 3 books | the reader selects Remove on one | the book is deleted and the list reloads with 2 books |
| d6 [No: leave the list] | the list is shown | the reader leaves the list without removing a book | the activity ends |

## 4. Object states used

| Object | States in this diagram |
|---|---|
| Saved book entry | Saved (written by `s3`); a removed entry is deleted (`s8`), not kept with a state |
| Book (catalogue) | In the catalogue, No longer in the catalogue (read by `d8`; written by the sync, AD-UC-15) |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Which action? (d2) | S-F01-01 ("Save to my list") or the "Saved books" link in the existing OPAC personal area → S-F03-03 |
| Sign in now? (d1) | S-F01-01 / S-F03-03 (modal M-F00-01 "Sign in to continue?") |
| Sign in (UC-11) (c1) | S-F00-01 → S-F00-02, then back to S-F01-01 / S-F03-03; «Huỷ» on S-F00-01 / S-F00-02 also goes back (`stopC`) |
| Ask to save a physical book to the saved books list (r2) | S-F01-01 |
| See the save Toast (s9), or that the book is already saved (s2) | S-F01-01 (success state / already-saved state) |
| Open the saved books list (r3), Remove a saved book? (d6), Ask to remove a book from the saved books list (r4) | S-F03-03 («Bỏ khỏi danh sách») |
| See the saved books with their shelf locations (s7), "shelf location unavailable" for some books (s6) | S-F03-03 |
| See a saved book that is no longer in the catalogue (s10) | S-F03-03 (state "No longer in the catalogue", MSG-18) |
| See that no books have been saved yet (s5) | S-F03-03 (empty state) |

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
| Every FR of UC-12 appears in the diagram | Pass (6 of 6 W1 rows whose source trace names UC-12; 7 of 7 with FR-03-26 since v1.5) | Chi | 04/11/2026 |
| v1.4: merge `m1` removed, loop split by screen, `s9` and finals `stop3`–`stop5` added; every decision keeps guards on all flows | Pass (checked by reading) | Chi | 03/12/2026 |
| Lane names match the Context Diagram | Pass | Chi | 04/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.2: action chosen before the session check so it continues after sign-in, `d7` | Pass (checked by script and by reading) | Chi | 23/11/2026 |
| Renders after v1.2 (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 23/11/2026 |
| v1.3: `r1` removed; `start` goes to `m1` | Pass (checked by script) | Chi | 23/11/2026 |
| v1.5: decision `d8`, action `s10`, merge `m4` added; `d8` has guards on both flows | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass with 3 findings fixed: `d5` now looks only at books still in the catalogue (FR-03-26); `s9` no longer names the Toast component; `r2` / `r4` ("Select Save / Remove") named buttons: fixed in v1.6, reworded with business verbs, with the screen list and SD-UC-12 | Chi | 06/12/2026 |
| v1.6: `r2`, `r4` reworded with business verbs; node IDs and flows unchanged | Pass (checked by reading) | Chi | 06/12/2026 |
| Every guard has a §3 row with the same guard text (`d6 [No: leave the list]`) | Pass (checked by script) | Chi | 06/12/2026 |
| v1.7: `c1` also traces FR-04-24 (return to the starting screen and continue the pending action, BR-04); no node or flow changed | Pass (checked by reading) | Chi | 07/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Is there a limit on how many books a reader can save? | No limit. Decided by Chi. | 04/11/2026 | `s3` |
| DEC-02 | If a request to save an online-only book reaches the system, is it rejected? | Save is offered only on physical books; no server-side check is drawn. Decided by Chi. | 04/11/2026 | `r2`; [screen-spec-s-f01-01.md](../external-design/screens/specs/screen-spec-s-f01-01.md) |
| DEC-03 | The diagram looped back to a decision that offered saving while the reader was on S-F03-03, which has no Save. | The loop is split by screen: saving happens on S-F01-01 and ends with the Toast «Đã lưu sách vào danh sách của bạn.»; viewing and removing happen on S-F03-03. Decided by Chi. | 03/12/2026 | [screen-spec-s-f01-01.md](../external-design/screens/specs/screen-spec-s-f01-01.md), [screen-spec-s-f03-03.md](../external-design/screens/specs/screen-spec-s-f03-03.md); [sd-uc-12.md](../use-case/sd-uc-12.md) |
