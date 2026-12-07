# Activity Diagram: AD-UC-09 Automatic personalised book recommendations

| Field | Value |
|---|---|
| AD ID | AD-UC-09 |
| Use case | UC-09 Automatic personalised book recommendations |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Primary actor | Reader |
| Lanes | Reader · Library Core System (the AI Service step sits inside this lane) |
| Inputs (L3-L5) | Context Diagram (Reader flow "Recommendations & chatbot answers"; system function "AI chatbot & recommendations") · Use Case Diagram (UC-09, includes Sign in UC-11) · Sequence: [SD-UC-09](../use-case/sd-uc-09.md) · W0 Table 1 (login required), Table 4 (Reading history & preferences, Chatbot conversations, Book QR codes) · W1 rows FR-03-11, FR-03-19, FR-03-20, FR-03-21, FR-04-08 |
| Trigger | The reader opens the recommendations section |
| Preconditions | The reader may not be signed in yet: the flow checks the session and shows a sign-in prompt (FR-03-21). |
| Success end state | The reader sees a list of recommended books: personalised, topped up with trending books when short, or popular books when there is no reader data. A list may hold fewer than three books; when it holds none, the reader is told that no book can be recommended yet. |
| Failure end state | The reader is not signed in and chooses not to sign in: no recommendations are shown. |
| FRs covered | FR-03-11, FR-03-19, FR-03-20, FR-03-21, FR-04-08; FR-04-01, FR-01-01 and FR-03-05 through the calls to UC-11, UC-01 and UC-07; FR-04-24 (return to the starting screen and continue) after the call |
| Business rules applied | Personalised recommendations need a library card account (FR-03-21). With no reading history, preferences or chatbot conversations, popular books by QR scan count are shown and the reader is asked to set preferences (FR-03-19). Fewer than three matching titles are topped up with trending books of the same subjects (FR-03-20); trending books come from the synced loan records, so the top-up adds books only if the Could FR-04-10 is built. Every list holds only books that are still in the catalogue (FR-03-11, FR-03-19, FR-03-20). |
| Version / status | v1.7 · Reviewed |
| Author | Triệu |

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
    r1("Open the recommendations section (FR-03-11)")
    d1{"Sign in now?"}
    c1[["Sign in (UC-11) (FR-04-01)"]]
    stopC@{ shape: fr-circ }
    r2("View the recommended books (FR-03-11)")
    m2{" "}
    d4{"What does the reader do next?"}
    c2[["View book shelf location (UC-01) (FR-01-01)"]]
    c3[["Update reading preferences (UC-07) (FR-03-05)"]]
    r3("Open a recommended online book on the OPAC (FR-03-11)")
    stop4@{ shape: fr-circ }
    stop1@{ shape: fr-circ }
    stop2@{ shape: fr-circ }
    stop3@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    m0{" "}
    s0("Check the reader's session (FR-04-08)")
    d0{"Valid signed-in session?"}
    s1("Display a sign-in prompt: personalised recommendations<br/>require a library card account (FR-03-21)")
    s2("Retrieve the reader's Reading history & preferences<br/>and chatbot conversations (FR-03-11)")
    d2{"Any reading history, preferences<br/>or chatbot conversations?"}
    s3("Select popular books still in the catalogue by QR scan count<br/>and prompt the reader to set reading preferences (FR-03-19)")
    d3{"At least three matching titles?"}
    s4("Add trending books still in the catalogue<br/>from the same subject categories (FR-03-20)")
    m1{" "}
    d5{"Does the list hold at least one book?"}
    s5("Display the recommended book list (FR-03-11)")
    s6("Display that no book can be recommended yet (FR-03-11)")
    a1("AI Service: compute recommendation scores (FR-03-11)")
  end

  start --> r1 --> m0 --> s0 --> d0
  d0 -->|"[No]"| s1 --> d1
  d1 -->|"[Yes]"| c1
  c1 -->|"[Signed in]"| m0
  c1 -->|"[Huỷ]"| stopC
  d1 -->|"[No]"| stop1
  d0 -->|"[Yes]"| s2 --> d2
  d2 -->|"[No]"| s3 --> m1
  d2 -->|"[Yes]"| a1 --> d3
  d3 -->|"[Yes]"| m1
  d3 -->|"[No]"| s4 --> m1
  m1 --> d5
  d5 -->|"[Yes]"| s5 --> r2 --> m2
  d5 -->|"[No]"| s6 --> m2
  m2 --> d4
  d4 -->|"[List holds a book: open a physical book]"| c2 --> stop3
  d4 -->|"[Set reading preferences]"| c3 --> m0
  d4 -->|"[List holds a book: open an online book]"| r3 --> stop4
  d4 -->|"[Finish]"| stop2
```

Reading notes:

- The AI Service is part of the Library Core System, so its step `a1` sits in the system lane with
  the prefix "AI Service:" (same reason as AD-UC-08).
- `m1` gathers the three ways of building the list (popular fallback, enough titles, topped-up list)
  before the one display action `s5`.
- v1.2 adds the reader's next choice `d4` with two calls: `c2` opens a recommended physical book
  on the existing OPAC Book Detail and asks for its shelf location (UC-01, drawn in AD-UC-01); `c3`
  follows the prompt of `s3` (or the reader's own wish) to set reading preferences (UC-07, drawn in
  AD-UC-07). After `c3` the flow re-enters through the merge `m0`, so the list is built again with
  the new preferences. They back the usage-flow arrows UC-09 to UC-01, UC-09 to UC-07 and UC-07 to
  UC-09.
- v1.3 adds `r3`: a recommended online book opens on the existing OPAC Book Detail, where the reader
  opens or downloads it. The platform does not see that step.
- v1.4: `a1`, `s3` and `s4` take only books still in the catalogue; a withdrawn book is never
  recommended, even when it still has many QR scans or loans.
- v1.6 (07/12/2026): the top-up `s4` adds the trending books that exist, so a list can hold fewer than three
  books. `d5` checks that the built list holds at least one book; when no personalised, trending or popular
  book is found, `s6` says that no book can be recommended yet (S-F03-07 Empty state). `m2` joins both before
  the reader's next choice `d4`.
- v1.7 (07/12/2026): the two book branches of `d4` are guarded by "List holds a book", so after `s6` (no book)
  the reader can only set reading preferences or finish. Nodes and flows are unchanged; only the two guards changed.

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| r1 | Action (Reader) | Open the recommendations section | FR-03-11 |
| s0 | Action | Check the reader's session | FR-04-08 |
| d0 | Decision | Valid signed-in session? | FR-03-21, FR-04-08 |
| s1 | Action | Display a sign-in prompt: personalised recommendations require a library card account | FR-03-21 |
| d1 | Decision (Reader) | Sign in now? | FR-03-21 |
| c1 | Call (Reader) | Sign in (UC-11); exits [Signed in] and [Huỷ] | FR-04-01, FR-04-24 |
| stopC | Flow final (Reader) | Sign-in cancelled: the reader stays on S-F03-07, the action is not done and is not asked again | FR-04-01 |
| s2 | Action | Retrieve the reader's Reading history & preferences and chatbot conversations | FR-03-11 |
| d2 | Decision | Any reading history, preferences or chatbot conversations? | FR-03-19 |
| s3 | Action | Select popular books still in the catalogue by QR scan count and prompt the reader to set reading preferences | FR-03-19 |
| a1 | Action (AI Service, in the system) | Compute recommendation scores | FR-03-11 |
| d3 | Decision | At least three matching titles? | FR-03-20 |
| s4 | Action | Add trending books still in the catalogue from the same subject categories | FR-03-20 |
| d5 | Decision | Does the list hold at least one book? | FR-03-11, FR-03-19, FR-03-20 |
| s5 | Action | Display the recommended book list | FR-03-11 |
| s6 | Action | Display that no book can be recommended yet | FR-03-11 |
| r2 | Action (Reader) | View the recommended books | FR-03-11 |
| d4 | Decision (Reader) | What does the reader do next? | FR-03-11, FR-01-01, FR-03-19 |
| c2 | Call (Reader) | View book shelf location (UC-01) | FR-01-01 |
| c3 | Call (Reader) | Update reading preferences (UC-07) | FR-03-05 |
| r3 | Action (Reader) | Open a recommended online book on the OPAC | FR-03-11 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| c1 [Huỷ] → stopC | the reader is not signed in | they open Gợi ý cho bạn, choose «Đăng nhập», then «Huỷ» on S-F00-01 | they are back on S-F03-07 in the sign-in-required state; the modal does not show again by itself |
| d0 [No] → d1 [No] | the visitor is not signed in | they open recommendations and decline to sign in | a prompt says personalised recommendations need a library card account; no list is shown |
| d0 [No] → d1 [Yes] | the visitor is not signed in | they sign in with card 0012345 | the session is checked again and the flow goes on |
| d0 [Yes] → d2 [No] | a new signed-in reader has no history, no preferences and no chatbot messages | they open recommendations | the books with the highest QR scan counts are shown with a prompt to set reading preferences |
| d2 [Yes] → d3 [Yes] | the reader's history and preferences give 8 matching titles | they open recommendations | 8 personalised titles are shown |
| d3 [No] | the reader's data gives only 2 matching titles, both in Economics | they open recommendations | the 2 titles are shown, topped up with the most borrowed Economics books of the last 30 days |
| d3 [No] → d5 [Yes] (short list) | the reader's data gives 1 matching title in Economics and no Economics book was borrowed in the last 30 days | they open recommendations | the 1 title is shown alone, with no extra message |
| d5 [No] | a new signed-in reader has no data and no book has a QR scan yet | they open recommendations | no list is shown; a message says no book can be recommended yet and points to «Sở thích» |
| d4 [List holds a book: open a physical book] | the recommended list is shown | the reader opens a recommended physical book | the book opens on the existing OPAC Book Detail and UC-01 starts (shelf location) |
| d5 [No] → d4 | no book can be recommended yet | the reader looks at S-F03-07 | no book can be opened; only «Sở thích» (set reading preferences) and leaving the section are offered |
| d4 [Set reading preferences] | a new reader sees popular books and the prompt to set preferences | they set "Economics" as a preference and come back | the session is checked again and the list is rebuilt with Economics titles |
| d4 [List holds a book: open an online book] | the list shows "Chiến lược Marketing Đột phá" as an online book | the reader opens it | the book opens on the existing OPAC Book Detail; the activity ends |
| d4 [Finish] | the recommended list is shown | the reader leaves the section | the activity ends |

## 4. Object states used

| Object | States in this diagram | Note |
|---|---|---|
| Reading history entry | Reading, Finished (read) | |
| Chatbot message | Saved (read) | |
| QR code | Generated or Label printed (read) | scan counts read by `s3` |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Open the recommendations section (r1) | S-F03-07 (from a link on the existing OPAC main menu) |
| Sign in now? (d1) | S-F03-07 (modal M-F00-01 "Sign in to continue?", text FR-03-21) |
| Sign in (UC-11) (c1) | S-F00-01 → S-F00-02, then back to S-F03-07; «Huỷ» on S-F00-01 / S-F00-02 also goes back (`stopC`) |
| View the recommended books (r2), What does the reader do next? (d4) | S-F03-07 |
| View book shelf location (UC-01) (c2) | S-F03-07 → existing OPAC Book Detail → S-F01-01 |
| Update reading preferences (UC-07) (c3) | S-F03-07 → S-F03-02, then back to S-F03-07 |
| Open a recommended online book on the OPAC (r3) | S-F03-07 → existing OPAC Book Detail (exit) |
| See popular books and the prompt to set reading preferences (s3) | S-F03-07 (no-history state) |
| See that no book can be recommended yet (s6) | S-F03-07 (Empty state) |

## 6. Open questions

None.

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders (Mermaid 12.3.0, swimlane-beta) | Pass (re-checked after the new calls) | Chi | 08/11/2026 |
| Every decision has guards on all outgoing flows | Pass | Chi | 04/11/2026 |
| No action or decision has two incoming flows without a merge | Pass | Chi | 04/11/2026 |
| Every fork has a matching join | Not applicable (no fork) | Chi | 04/11/2026 |
| Every action cites one FR | Pass | Chi | 04/11/2026 |
| Every FR of UC-09 appears in the diagram | Pass (4 of 4 W1 rows whose source trace names UC-09) | Chi | 04/11/2026 |
| Lane names match the Context Diagram | Pass (AI Service step moved into the system lane) | Chi | 04/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.3: `r3` and `stop4` added for an online book; the new action cites one FR | Pass (checked by script) | Chi | 23/11/2026 |
| v1.4: `s3`, `s4` reworded, note added; flows unchanged | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass with 1 finding fixed: QR code state is Generated or Label printed | Chi | 06/12/2026 |
| v1.5: `c1` also traces FR-04-24 (return to the starting screen and continue the pending action, BR-04); no node or flow changed | Pass (checked by reading) | Chi | 07/12/2026 |
| v1.6: decision `d5` (guards on both flows), action `s6` (one FR) and merge `m2` added; `d4` has one incoming flow, from `m2` | Pass (checked by script and by reading) | Chi | 07/12/2026 |
| v1.7: the book branches of `d4` are guarded by "List holds a book"; no node or flow added or removed | Pass (checked by reading; render not re-checked) | Claude | 07/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | What counts as "trending" in FR-03-20? | The most borrowed books of the same subject in the last 30 days. Decided by Chi. | 04/11/2026 | `s4`; [screen-spec-s-f03-07.md](../external-design/screens/specs/screen-spec-s-f03-07.md); [w0-scope.md](../function-list/w0-scope.md#business-rules) (BR-20) |
| DEC-02 | How many books does the list show? | 10. Decided by Chi. | 04/11/2026 | `s5`; [screen-spec-s-f03-07.md](../external-design/screens/specs/screen-spec-s-f03-07.md); [w0-scope.md](../function-list/w0-scope.md#business-rules) (BR-20) |
