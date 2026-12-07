# Activity Diagram: AD-UC-01 View book shelf location

| Field | Value |
|---|---|
| AD ID | AD-UC-01 |
| Use case | UC-01 View book shelf location |
| Feature | F-01 Book Location & Library Map |
| Primary actor | Reader |
| Lanes | Reader · Library Core System |
| Inputs (L3-L5) | Context Diagram (Reader; flow "Shelf location & library map"; Library Internal System flow "Shelf placement, floors & rooms") · Use Case Diagram (UC-01) · Sequence: [SD-UC-01](../use-case/sd-uc-01.md) · W0 Table 1, Table 4 (Book placement & library layout, EIF) · W1 rows FR-01-01, FR-01-03, FR-01-06, FR-01-07, FR-01-09, FR-01-10 |
| Trigger | The reader opens a book's detail page and asks for its shelf location |
| Preconditions | None for the reader: no sign-in is needed (W0 Table 1). The catalogue and shelf placement have been synced from the Library Internal System (FR-04-09). |
| Success end state | The reader sees the floor, room and shelf code of the book. If they asked for it, the library map shows the book's room highlighted, with the shelf details still visible. |
| Failure end state | The reader is told why no shelf location can be shown (online-only book, or missing or inconsistent codes), or why the map cannot show the room (floor plan unavailable, room not on the plan). Shelf details already shown stay visible. |
| FRs covered | FR-01-01, FR-01-03, FR-01-06, FR-01-07, FR-01-09, FR-01-10; FR-03-06 through the call to UC-12 |
| Business rules applied | A shelf location is shown per physical copy, only for a copy with complete, consistent floor, room and shelf codes; a copy without them is marked unavailable in place of its line, and the whole location is unavailable only when no copy has complete codes (FR-01-01, FR-01-06, FR-01-07). The map uses the primary shelf location, or the first copy with complete codes when the primary one is incomplete (FR-01-03). Shelf details stay visible whatever happens to the map (FR-01-03, FR-01-09, FR-01-10). |
| Version / status | v1.4 · Reviewed |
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
    r1("Open a book's detail page and request its shelf location (FR-01-01)")
    m1{" "}
    d3{"What does the reader do next?"}
    r2("Request the library map for the book's room (FR-01-03)")
    c1[["Save the book to my list (UC-12) (FR-03-06)"]]
    d6{"Save the book anyway?"}
    c2[["Save the book to my list (UC-12) (FR-03-06)"]]
    stop3@{ shape: fr-circ }
    stop7@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    s1("Retrieve the book's format and physical location data (FR-01-01)")
    d1{"Does the book have a physical copy?"}
    s2("Display that the book is available electronically<br/>and no physical shelf location applies (FR-01-06)")
    d2{"Does at least one physical copy have complete<br/>and consistent floor, room and shelf codes?"}
    s3("Display that the shelf location is unavailable<br/>and direct the reader to library staff (FR-01-07)")
    s4("Display the floor, room and shelf code of each copy<br/>with complete codes, primary location first (FR-01-01)")
    d7{"Does another copy lack complete<br/>and consistent codes?"}
    s9("Display that the shelf location of that copy<br/>is unavailable, in place of its line (FR-01-07)")
    s5("Retrieve the floor plan of the floor of the primary location,<br/>or of the first copy with complete codes (FR-01-03)")
    d4{"Is the floor plan available and readable?"}
    s6("Keep the shelf details visible<br/>and display that the map is unavailable (FR-01-10)")
    d5{"Is the room code found on the floor plan?"}
    s7("Keep the shelf details visible and display that<br/>the room cannot be identified on the map (FR-01-09)")
    s8("Display the library map with the room highlighted,<br/>keeping the shelf details visible (FR-01-03)")
    stop1@{ shape: fr-circ }
    stop2@{ shape: fr-circ }
    stop4@{ shape: fr-circ }
    stop5@{ shape: fr-circ }
    stop6@{ shape: fr-circ }
  end

  start --> r1 --> s1 --> d1
  d1 -->|"[No]"| s2 --> stop1
  d1 -->|"[Yes]"| d2
  d2 -->|"[No]"| s3 --> d6
  d6 -->|"[No, finish]"| stop2
  d6 -->|"[Save to my list]"| c2 --> stop7
  d2 -->|"[Yes]"| s4 --> d7
  d7 -->|"[No]"| m1
  d7 -->|"[Yes]"| s9 --> m1
  m1 --> d3
  d3 -->|"[Finish]"| stop3
  d3 -->|"[Save to my list]"| c1 --> m1
  d3 -->|"[View the room on the map]"| r2 --> s5 --> d4
  d4 -->|"[No]"| s6 --> stop4
  d4 -->|"[Yes]"| d5
  d5 -->|"[No]"| s7 --> stop5
  d5 -->|"[Yes]"| s8 --> stop6
```

Reading notes:

- The diagram has seven activity final nodes, one for each way the flow can end. In UML an activity
  may have several final nodes; the first one reached ends the activity.
- `d3` is the reader's own choice. `d3 [Finish]` is a success end: the reader has the shelf code
  and needs nothing else.
- `c1` calls UC-12 for "Save to my list" on S-F01-01 (drawn in AD-UC-12). After saving, the reader
  is still on S-F01-01 and comes back through the merge `m1`. It backs the usage-flow arrow UC-01
  to UC-12.
- `d6`: when the shelf location is unavailable the book is still a physical book, so the reader may still save
  it (`c2`, UC-12); the saved list then shows MSG-06 on its row (FR-01-07). The map is not offered on this branch,
  because the room is not known.
- v1.4 (07/12/2026): the codes are checked per physical copy. `d2` asks whether at least one copy has complete
  codes; `s4` shows those copies, and `d7` / `s9` mark each other copy as unavailable in place of its line, so a
  complete line is never hidden by an incomplete copy. `s3` (whole location unavailable) is reached only when no
  copy has complete codes. The map (`s5`) uses the primary location, or the first copy with complete codes when
  the primary one is incomplete.
- The map branch (`r2` to `s8`) uses FR-01-03, which W4 moved to Could. If it is cut, the branch
  `[View the room on the map]` and `r2` to `s8` are removed.

## 2. Node trace

Every action cites one requirement. Every decision cites the requirement that decides it.

| Node | Kind | Text | Traces to |
|---|---|---|---|
| r1 | Action (Reader) | Open a book's detail page and request its shelf location | FR-01-01 |
| s1 | Action | Retrieve the book's format and physical location data | FR-01-01 |
| d1 | Decision | Does the book have a physical copy? | FR-01-01, FR-01-06 |
| s2 | Action | Display that the book is available electronically and no physical shelf location applies | FR-01-06 |
| d2 | Decision | Does at least one physical copy have complete and consistent floor, room and shelf codes? | FR-01-01, FR-01-07 |
| s3 | Action | Display that the shelf location is unavailable and direct the reader to library staff | FR-01-07 |
| d6 | Decision (Reader) | Save the book anyway? | FR-03-06 |
| c2 | Call (Reader) | Save the book to my list (UC-12) | FR-03-06 |
| s4 | Action | Display the floor, room and shelf code of each copy with complete codes, primary location first | FR-01-01 |
| d7 | Decision | Does another copy lack complete and consistent codes? | FR-01-07 |
| s9 | Action | Display that the shelf location of that copy is unavailable, in place of its line | FR-01-07 |
| d3 | Decision (Reader) | What does the reader do next? | FR-01-03, FR-03-06 |
| r2 | Action (Reader) | Request the library map for the book's room | FR-01-03 |
| c1 | Call (Reader) | Save the book to my list (UC-12) | FR-03-06 |
| s5 | Action | Retrieve the floor plan of the floor of the primary location, or of the first copy with complete codes | FR-01-03 |
| d4 | Decision | Is the floor plan available and readable? | FR-01-10 |
| s6 | Action | Keep the shelf details visible and display that the map is unavailable | FR-01-10 |
| d5 | Decision | Is the room code found on the floor plan? | FR-01-09 |
| s7 | Action | Keep the shelf details visible and display that the room cannot be identified on the map | FR-01-09 |
| s8 | Action | Display the library map with the room highlighted, keeping the shelf details visible | FR-01-03 |

## 3. Branches and acceptance tests

One row per outgoing branch of every decision. DBIZ3 turns each row into at least one test.

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [No] | the book "Digital Marketing Basics" exists only as an online PDF | the reader asks for its shelf location | the page says the book is available electronically and no shelf location applies; no floor, room or shelf code is shown |
| d1 [Yes] → d2 [No] → d6 [No, finish] | the only physical copy of a book has floor 2 and shelf S-12 but no room code | the reader asks for its shelf location | the page says the shelf location is unavailable and tells the reader to ask library staff; «Lưu vào danh sách» is still offered, «Xem trên bản đồ» is not |
| d6 [Save to my list] | the same book, shelf location unavailable | the reader chooses "Save to my list" | the flow continues in UC-12; the book appears in the saved list with MSG-06 on its row |
| d2 [Yes] → d7 [Yes] | "Principles of Economics" has two copies: the primary one on floor 2, room R-204, shelf S-12, the other with no room code | the reader asks for its shelf location | "Floor 2 · Room R-204 · Shelf S-12" is shown; in place of the second line the page says the shelf location of that copy is unavailable; «Lưu vào danh sách» and «Xem trên bản đồ» are offered |
| d7 [Yes] → d3 [View the room on the map] | the same book; the primary copy has no room code, the other is on floor 1, room R-102, shelf B-01 | the reader asks to see the room on the map | the floor 1 map opens with R-102 highlighted |
| d2 [Yes] → d7 [No] → d3 [Finish] | a physical book is on floor 2, room R-204, shelf S-12 | the reader asks for its shelf location and does not open the map | "Floor 2 · Room R-204 · Shelf S-12" is shown and nothing else happens |
| d3 [Save to my list] | a physical book is on floor 2, room R-204, shelf S-12 | the reader chooses "Save to my list" | the flow continues in UC-12; afterwards the shelf details are still shown and the reader can choose again |
| d3 [View the room on the map] → d4 [No] | the book is on floor 2, room R-204, shelf S-12, and the floor 2 plan file is missing | the reader asks to see the room on the map | "Floor 2 · Room R-204 · Shelf S-12" stays visible and a message says the map is unavailable |
| d4 [Yes] → d5 [No] | the book is in room R-299, and the floor 2 plan has no room R-299 | the reader asks to see the room on the map | the shelf details stay visible and a message says the room cannot be identified on the map |
| d5 [Yes] | the book is in room R-204, and the floor 2 plan has room R-204 | the reader asks to see the room on the map | the floor 2 map opens with R-204 highlighted and the shelf details still visible |

## 4. Object states used

| Object | States in this diagram | Note |
|---|---|---|
| Book placement & library layout (EIF) | none written | Read only; the platform never writes to it (W0 Table 4) |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Open a book's detail page and request its shelf location (r1) | Existing OPAC Book Detail (entry point, outside the product) → S-F01-01 |
| See the floor, room and shelf code (s4) | S-F01-01 |
| See that one copy's shelf location is unavailable (s9) | S-F01-01 (warning-2 state) |
| See that the book is electronic only (s2), or that the shelf location is unavailable (s3) | S-F01-01 (message state) |
| What does the reader do next? (d3) | S-F01-01 |
| Request the library map for the book's room (r2) | S-F01-01 ("View on map") → S-F01-02 |
| Save the book to my list (UC-12) (c1) | S-F01-01 ("Save to my list"); see AD-UC-12 |
| Save the book anyway? (d6) and Save the book to my list (UC-12) (c2) | S-F01-01, shelf-location-unavailable state ("Save to my list") |
| See the library map with the room highlighted (s8) | S-F01-02 (success state, shelf details kept visible) |
| See that the map is unavailable (s6), or that the room cannot be identified on the map (s7) | S-F01-02 (error state, shelf details kept visible) |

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
| Every FR of UC-01 appears in the diagram | Pass (6 of 6 W1 rows whose source trace names UC-01) | Chi | 04/11/2026 |
| Lane names match the Context Diagram | Pass | Chi | 04/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.2: call `c1` to UC-12, merge `m1`, guards on all `d3` flows | Pass (checked by script and by reading) | Chi | 23/11/2026 |
| Renders after v1.2 (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 23/11/2026 |
| v1.3: `s3` continues to `d6`, call `c2` to UC-12, guards on both `d6` flows | Pass (checked by reading) | Chi | 03/12/2026 |
| v1.4: `d2` per copy, new decision `d7` with guards on both flows and action `s9` (one FR) into merge `m1`; no other node ID changed | Pass (checked by reading) | Chi | 07/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass: no finding on the 8 checks (guards, merges, forks, FR IDs, FR coverage, lanes, UI wording, object states) | Chi | 06/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | When the shelf location is unavailable (MSG-06), may the reader still save the book to their list? | Yes, saving stays available: the book is still a physical book, and the saved list shows MSG-06 on its row (FR-01-07). The flow continues from `s3` to the reader's choice `d6`; the map is not offered on that branch. Proposed by Claude, chosen by Chi. | 03/12/2026 | [screen-spec-s-f01-01.md](../external-design/screens/specs/screen-spec-s-f01-01.md); [sd-uc-01.md](../use-case/sd-uc-01.md); FR-01-07, FR-03-06 |
