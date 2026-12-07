# Activity Diagram: AD-UC-06 Access book information and reviews via QR code

| Field | Value |
|---|---|
| AD ID | AD-UC-06 |
| Use case | UC-06 Access book information and reviews via QR code (physical books; reviews via UC-04) |
| Feature | F-02 Reviews & QR |
| Primary actor | Reader |
| Lanes | Reader · Library Core System |
| Inputs (L3-L5) | Context Diagram (Reader flows "QR scan", "book info", "Reviews from other readers") · Use Case Diagram (UC-06, with UC-04 for reviews) · Sequence: [SD-UC-06](../use-case/sd-uc-06.md) · W0 Table 3 (no QR codes for online-only books), Table 4 (Book QR codes, ILF) · W1 rows FR-02-05, FR-02-06, FR-02-16, FR-02-22 |
| Trigger | The reader scans the QR code on a physical book |
| Preconditions | The book has a QR code (FR-02-07) and a printed label (UC-10). No sign-in is needed to view the page. |
| Success end state | The information and review page of the book is open, the scan count of the QR code is one higher once FR-02-06 is built, and the reader has either acted on a review (UC-04) or not. |
| Failure end state | The QR code is linked to no book: the reader sees that the book cannot be found, no scan count changes (FR-02-16), and the link «Về OPAC» leads to the OPAC main menu. |
| FRs covered | FR-02-05, FR-02-06, FR-02-16, FR-02-22; FR-02-02 (next page of reviews, rule of UC-05); FR-02-01, FR-02-03, FR-02-04 and FR-04-08 through the calls to UC-04 |
| Business rules applied | Only physical books carry QR codes (W0 Table 3, FR-02-07). A QR code linked to no book never raises a scan count (FR-02-16); a book that is no longer in the synced catalogue counts as no book. Reviews are shown 10 per page, as in UC-05; «Xem thêm đánh giá» is offered while more published reviews remain (FR-02-02). The page never waits for the scan count: counting runs in the background, and the page opens the same way when the count is not built (FR-02-06 is Could in [W4](../function-list/w4-priorities.md)) or cannot be saved. |
| Version / status | v1.5 · Reviewed |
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
    r1("Scan the QR code on a physical book (FR-02-05)")
    d2{"What does the reader do next?"}
    r2("Ask for the next page of reviews (FR-02-02)")
    c1[["Write a review (UC-04) (FR-02-01)"]]
    c2[["Edit own review (UC-04) (FR-02-03)"]]
    c3[["Delete own review (UC-04) (FR-02-04)"]]
    c4[["Sign in to edit or delete own review (UC-04) (FR-04-08)"]]
    m1{" "}
    stop2@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    s1("Find the book linked to the QR code (FR-02-05)")
    d1{"Is the QR code linked to a book?"}
    s2("Display that the book cannot be found (FR-02-16)")
    f1@{ shape: fork }
    s3("Increase the scan count of the QR code by one (FR-02-06)")
    s4("Open the information and review page of the book (FR-02-05)")
    stopF@{ shape: cross-circ }
    s5("Show the next 10 published reviews (FR-02-02)")
    mS{" "}
    s6("Show each reviewer as the full name<br/>or «Bạn đọc ẩn danh» (FR-02-22)")
    stop1@{ shape: fr-circ }
  end

  start --> r1 --> s1 --> d1
  d1 -->|"[No]"| s2 --> stop1
  d1 -->|"[Yes]"| f1
  f1 --> s3 --> stopF
  f1 --> s4 --> mS
  mS --> s6 --> d2
  d2 -->|"[Next page offered and wanted]"| r2 --> s5 --> mS
  d2 -->|"[Write a review]"| c1 --> m1
  d2 -->|"[Edit own review]"| c2 --> m1
  d2 -->|"[Delete own review]"| c3 --> m1
  d2 -->|"[Sign in to edit or delete own review] (signed-out reader)"| c4 --> m1
  d2 -->|"[Finish]"| m1
  m1 --> stop2
```

Reading notes:

- The fork `f1` starts counting the scan and opening the page at the same time. The counting flow ends at
  the flow final `stopF`, which ends only that flow: the page does not wait for it, and there is no join.
  Until FR-02-06 (Could) is built, `s3` does not run and the page opens the same way; a count that
  cannot be saved changes nothing on the page. Since v1.5 the join `j1` is not used.
- `c1`, `c2` and `c3` call UC-04 at the chosen action. Sign-in, text checks and confirmations are
  drawn once in AD-UC-04, not repeated here.
- `c4`: a signed-out reader sees no «Sửa» or «Xoá đánh giá»; the Text link «Đăng nhập để sửa hoặc xoá
  đánh giá của bạn» calls UC-04 at `r8`, and after sign-in the reader is back on S-F02-02. `[Edit own review]` and
  `[Delete own review]` are offered only to the signed-in author, so they do not overlap with `[Sign in to edit or
  delete own review]`.
- The page shows reviews with the same rules as UC-05: one page at a time, removed reviews left out.
- S-F02-02 has «Xem thêm đánh giá», as S-F02-01. `s4` opens the page with the first 10
  published reviews; `r2` → `s5` shows the next 10 and comes back through the merge `mS`. The
  guard "[Next page offered and wanted]" holds only while more published reviews remain (FR-02-02).
- `s6` shows each review under the full name or «Bạn đọc ẩn danh» (FR-02-22). The choice itself is
  made in UC-04.
- After `s2` there is no book to open, so the error state offers the link «Về OPAC» to the existing
  OPAC main menu. It only leaves the page, so it is not drawn as a step.

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| r1 | Action (Reader) | Scan the QR code on a physical book | FR-02-05 |
| s1 | Action | Find the book linked to the QR code | FR-02-05 |
| d1 | Decision | Is the QR code linked to a book? | FR-02-16 |
| s2 | Action | Display that the book cannot be found | FR-02-16 |
| f1 | Fork | (two parallel flows) | FR-02-05, FR-02-06 |
| s3 | Action | Increase the scan count of the QR code by one | FR-02-06 |
| s4 | Action | Open the information and review page of the book | FR-02-05 |
| j1 | Join | Not used since v1.5: the page no longer waits for the scan count | — |
| stopF | Flow final | Ends the counting flow only; the page flow goes on | FR-02-06 |
| d2 | Decision (Reader) | What does the reader do next? | FR-02-02, FR-02-01, FR-02-03, FR-02-04, FR-04-08 |
| r2 | Action (Reader) | Ask for the next page of reviews | FR-02-02 |
| s5 | Action | Show the next 10 published reviews | FR-02-02 |
| s6 | Action | Show each reviewer as the full name or «Bạn đọc ẩn danh» | FR-02-22 |
| c1 | Call (Reader) | Write a review (UC-04) | FR-02-01 |
| c2 | Call (Reader) | Edit own review (UC-04) | FR-02-03 |
| c3 | Call (Reader) | Delete own review (UC-04) | FR-02-04 |
| c4 | Call (Reader) | Sign in to edit or delete own review (UC-04) | FR-04-08 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [No] | QR code QR-000777 is linked to no book | the reader scans it | the page says the book cannot be found and offers «Về OPAC»; no scan count changes |
| d1 [No] (withdrawn) | the label of "Quản trị học" is still on an old copy, but the book is no longer in the catalogue | the reader scans it | the same "book cannot be found" page; no scan count changes |
| d1 [Yes] | QR code QR-000123 is linked to "Principles of Economics" and has scan count 41 | the reader scans it | the book's information and review page opens and the scan count becomes 42 |
| d1 [Yes] (no count) | FR-02-06 is not built yet, or the scan count of QR-000123 cannot be saved | the reader scans QR-000123 | the book's information and review page opens as usual; the scan count is unchanged |
| s6 | a review on the book was posted anonymously | the reader opens the page | that review is shown under «Bạn đọc ẩn danh»; other reviews show the full name |
| d2 [Write a review] | the page of "Principles of Economics" is open | the reader chooses Write review | the flow continues in UC-04 at Write |
| d2 [Edit own review] | the reader has review #88 on this book | the reader chooses Edit on #88 | the flow continues in UC-04 at Edit |
| d2 [Delete own review] | the reader has review #88 on this book | the reader chooses Delete on #88 | the flow continues in UC-04 at Delete |
| d2 [Sign in to edit or delete own review] | the reader is not signed in and wrote review #88 on this book | they choose «Đăng nhập để sửa hoặc xoá đánh giá của bạn» | the flow continues in UC-04 at `r8`; after sign-in S-F02-02 shows «Sửa» and «Xoá đánh giá» on #88 |
| d2 [Next page offered and wanted] | "Principles of Economics" has 23 published reviews and the page shows the first 10 | the reader chooses «Xem thêm đánh giá» | reviews 11–20 are shown and «Xem thêm đánh giá» is still offered; after the next choice reviews 21–23 are shown and it is no longer offered |
| d2 [Finish] | the page is open | the reader only reads and leaves | the activity ends; the scan is still counted |

## 4. Object states used

| Object | States in this diagram | Note |
|---|---|---|
| QR code | Generated or Label printed (read) | A code can be scanned before staff confirm «Đã in xong»; `s3` raises the scan count, a counter rather than a state |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Scan the QR code on a physical book (r1) | Phone camera (entry point, outside the product) → S-F02-02 |
| See that the book cannot be found (s2) | S-F02-02 (error state, with the link «Về OPAC» to the OPAC main menu) |
| What does the reader do next? (d2), Write a review (UC-04) (c1), Edit own review (UC-04) (c2) | S-F02-02 (review panel, as in AD-UC-04) |
| Ask for the next page of reviews (r2), see the next 10 reviews (s5) | S-F02-02 (Load more button «Xem thêm đánh giá») |
| Delete own review (UC-04) (c3) | S-F02-02 (modal M-F02-01-01 "Delete your review?") |
| Sign in to edit or delete own review (UC-04) (c4) | S-F02-02 (Text link «Đăng nhập để sửa hoặc xoá đánh giá của bạn»); see AD-UC-04 |

## 6. Open questions

None.

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders (Mermaid 12.2.0, swimlane-beta) | Pass | Chi | 04/11/2026 |
| Every decision has guards on all outgoing flows | Pass | Chi | 04/11/2026 |
| No action or decision has two incoming flows without a merge | Pass | Chi | 04/11/2026 |
| Every fork has a matching join | Pass (`f1` → `j1`; `j1` was drawn as a fork bar before and is now a join) | Chi | 04/11/2026 |
| Every action cites one FR | Pass | Chi | 04/11/2026 |
| Every FR of UC-06 appears in the diagram | Pass (4 of 4 W1 rows whose source trace names UC-06, with FR-02-22 since v1.3) | Chi | 04/11/2026 |
| Lane names match the Context Diagram | Pass | Chi | 04/11/2026 |
| v1.2 next-page branch: guards on all `d2` flows, merge `mD` before `d2`, each new action cites one FR | Pass (checked by reading) | Chi | 22/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.3: `s6` (FR-02-22) through merge `mS`; invalid-QR way out noted | Pass (checked by script and by reading) | Chi | 23/11/2026 |
| Renders after v1.3 (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 23/11/2026 |
| v1.4: business rule and test for a book no longer in the catalogue; flows unchanged | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass with 3 findings fixed: `d2` had no path for a signed-out author, call `c4` added; merge `mD` with one incoming flow removed; QR code state is Generated or Label printed | Chi | 06/12/2026 |
| v1.5: join `j1` removed (not used); the counting flow `f1` → `s3` ends at the flow final `stopF`, `s4` goes to the merge `mS`; every fork flow ends at a join or a flow final; test row added | Pass (checked by reading) | Chi | 07/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | If the same phone scans the same code several times within a minute, is every scan counted? | Yes, every scan counts. Decided by Chi. | 04/11/2026 | `s3`; FR-02-06 |
| DEC-02 | The page waited for the scan count (join `j1`), but FR-02-06 is Could. Does the page open without it? | Yes. The scan count runs in the background and ends on its own; the page opens the same way when the count is not built or cannot be saved. Decided by Chi. | 07/12/2026 | `f1`, `s3`, `stopF`; [sd-uc-06.md](../use-case/sd-uc-06.md); [screen-spec-s-f02-02.md](../external-design/screens/specs/screen-spec-s-f02-02.md) |
