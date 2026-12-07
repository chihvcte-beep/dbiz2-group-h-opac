# Activity Diagram: AD-UC-15 Sync data from the library internal system

| Field | Value |
|---|---|
| AD ID | AD-UC-15 |
| Use case | UC-15 Sync data from the library internal system |
| Feature | F-04 Platform, Access & Operations |
| Primary actor | None: the use case is started by time (daily sync time). The Library Internal System supplies the data |
| Lanes | Library Core System · Library Internal System |
| Inputs (L3-L5) | Context Diagram (Library Internal System flows "book catalogue", "shelf placement, floors and rooms", "borrow/return records") · Sequence: [SD-UC-15](../use-case/sd-uc-15.md) · W0 Table 1 (UC-15), Table 4 (Book catalogue, Book placement & library layout, Reader loan records: EIF) · W1 rows FR-04-09, FR-04-10, FR-04-11, FR-04-12, FR-01-05 |
| Trigger | Time event: the daily sync time is reached (02:00) |
| Preconditions | The connection to the Library Internal System is set up. The digital floor plan exists and its rooms carry the room codes of the internal system (FR-01-04). |
| Success end state | The catalogue, shelf codes, floors and rooms and, only if the Could FR-04-10 is built, the loan records of library card accounts are all returned and then imported together, without writing back; room codes that do not match the floor plan are written to the sync log; an audit entry is written. Only then does QR generation (AD-UC-10 `t1`) start, and, only if FR-04-10 is built, reading-history entries from new loans (AD-UC-07 `t1`). |
| Failure end state | The internal system does not answer or returns an error on the first run and on 3 retries: nothing of this run is imported, the last successful data is kept, every error is in the audit log, and QR generation and history from loans do not start. |
| FRs covered | FR-04-09, FR-04-10, FR-04-11, FR-04-12, FR-01-05 |
| Business rules applied | The platform only reads from the Library Internal System and never writes back (W0 Table 4; FR-04-09, FR-04-10). A run imports only when every request has succeeded; a failed run keeps the last successful data and is retried from the start up to 3 times (FR-04-11). A book of the previous catalogue that is missing from a successful import is marked "no longer in the catalogue"; its reading-history entries, reviews and saved-list entries are kept (FR-04-09). A marked book that appears again in a later successful import is in the catalogue again, with its old QR code and label-printed status (FR-04-09, FR-02-07). Every sync run writes an audit entry (FR-04-12). The loan records (`s3`, `i2`, `d2`, `s4`) are requested and imported only if the Could FR-04-10 is built; until then a run requests and imports the catalogue, shelf codes, floors and rooms only. Library staff tell the team when a room is added, renamed or removed; FR-01-05 writes the codes that no longer match to the sync log, which library staff check by hand. |
| Version / status | v1.5 · Reviewed |
| Author | Chi |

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
  subgraph SYS["Library Core System"]
    t1@{ shape: hourglass }
    m0{" "}
    s1("Request the catalogue, shelf codes, floors and rooms (FR-04-09)")
    d1{"Was the data returned without error?"}
    s2("Import the catalogue, shelf codes, floors and rooms<br/>without writing back (FR-04-09)")
    s8("Update the catalogue status: books missing from the import are no longer<br/>in the catalogue, books back in it are in the catalogue again; history,<br/>reviews, saved entries and QR codes are kept (FR-04-09)")
    s3("Request the loan records of library card accounts (FR-04-10)")
    d2{"Were the loan records returned without error?"}
    s4("Import the loan records without writing back (FR-04-10)")
    s5("Write room codes that do not match<br/>the floor plan to the sync log (FR-01-05)")
    s6("Write an audit entry for the sync run (FR-04-12)")
    mE{" "}
    s7("Keep the last successful data and write<br/>the error to the audit log (FR-04-11)")
    d3{"Fewer than 3 retries for this run?"}
    stop1@{ shape: fr-circ }
    stop2@{ shape: fr-circ }
  end
  subgraph INT["Library Internal System"]
    i1("Return the catalogue, shelf codes, floors and rooms (FR-04-09)")
    i2("Return the loan records (FR-04-10)")
  end

  t1 -->|"Daily sync time reached (02:00)"| m0 --> s1 --> i1 --> d1
  d1 -->|"[Yes]"| s3 --> i2 --> d2
  d1 -->|"[No]"| mE
  d2 -->|"[Yes]"| s2 --> s8 --> s4 --> s5 --> s6 --> stop1
  d2 -->|"[No]"| mE
  mE --> s7 --> d3
  d3 -->|"[Yes]"| m0
  d3 -->|"[No]"| stop2
```

Reading notes:

- No person starts this use case. The hourglass `t1` is a **time event**; the time expression is
  written on its outgoing arrow. There is no Reader or On-site Staff lane, so no action needs a screen.
- `m0` is the merge a retried run comes back through; `mE` gathers the two failures before `s7`.
- v1.1: both requests run first and the import (`s2`, `s4`) starts only when both have answered
  without error, so a failed run never leaves half-imported data. A retry repeats the whole run from `m0`.
- The two timed steps drawn in other diagrams start only after a fully successful run (`stop1`): QR codes
  for new physical books (AD-UC-10 `t1`, FR-02-07) and, only if FR-04-10 is built, reading-history entries
  from new loans (AD-UC-07 `t1`, FR-03-03). After `stop2` they do not start.
- v1.2: `s8` runs only inside a fully successful import, so a failed run never marks a book as
  withdrawn. A marked book drops out of the QR label list (FR-02-23), its QR code opens the "book cannot be
  found" page (FR-02-16) and saved lists show MSG-18 (FR-03-26, AD-UC-12 `s10`).
- v1.3: `s8` also marks a withdrawn book that is back in the import as in the catalogue again. It keeps
  its QR code and label-printed status, so AD-UC-10 `d5` generates no new code for it.
- v1.4: FR-04-10 is Could since 07/12/2026 (W4). Without it, `s3`, `i2`, `d2` and `s4` are left out and `d1 [Yes]`
  leads straight to `s2`.
- Room codes that do not match (`s5`) go to the sync log; there is no screen for them. Library staff check
  the log by hand.
- This diagram gives the daily sync, which is started by time, its own use case. UC-15 is drawn in [use-case-diagram.md](../use-case/use-case-diagram.md).

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| t1 | Time event | Daily sync time reached (02:00) | FR-04-09 |
| s1 | Action | Request the catalogue, shelf codes, floors and rooms | FR-04-09 |
| i1 | Action (Library Internal System) | Return the catalogue, shelf codes, floors and rooms | FR-04-09 |
| d1 | Decision | Was the data returned without error? | FR-04-11 |
| s2 | Action | Import the catalogue, shelf codes, floors and rooms without writing back | FR-04-09 |
| s8 | Action | Update the catalogue status: books missing from the import are no longer in the catalogue, books back in it are in the catalogue again; history, reviews, saved entries and QR codes are kept | FR-04-09 |
| s3 | Action | Request the loan records of library card accounts | FR-04-10 |
| i2 | Action (Library Internal System) | Return the loan records | FR-04-10 |
| d2 | Decision | Were the loan records returned without error? | FR-04-11 |
| s4 | Action | Import the loan records without writing back | FR-04-10 |
| s5 | Action | Write room codes that do not match the floor plan to the sync log | FR-01-05 |
| s6 | Action | Write an audit entry for the sync run | FR-04-12 |
| s7 | Action | Keep the last successful data and write the error to the audit log | FR-04-11 |
| d3 | Decision | Fewer than 3 retries for this run? | FR-04-11 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [Yes] → d2 [Yes] | FR-04-10 is built; the internal system has 25 new physical books and 40 new loans | the 02:00 sync runs | both are imported, nothing is written back, an audit entry "sync run, time" is written, and the QR codes for the 25 books are generated |
| d1 [Yes] without FR-04-10 | FR-04-10 is not built; the internal system has 25 new physical books | the 02:00 sync runs | no loan record is requested; the catalogue is imported, an audit entry is written, the QR codes for the 25 books are generated and no history entry from loans is made |
| s8 | "Quản trị học" was in yesterday's catalogue but is missing from tonight's successful import | the sync finishes | the book is marked "no longer in the catalogue"; its 2 reviews, the history entries and the saved-list entries that refer to it are kept |
| s8 (book back) | "Quản trị học" was marked "no longer in the catalogue" last week and is in tonight's successful import again | the sync finishes | the book is in the catalogue again, keeps its old QR code and its label-printed status, and no new code is generated |
| s5 | room R-305 exists in the synced layout but not on the floor plan | the sync finishes | R-305 is written to the sync log as a room code with no room on the floor plan |
| d1 [No] → d3 [Yes] | the internal system does not answer at 02:00 | the sync runs | the last successful data is kept, the error is logged and the run is retried |
| d2 [No] → d3 [No] | FR-04-10 is built; the loan records fail on the first run and on 3 retries | the last retry fails | nothing of this run is imported (not even the catalogue that was returned), the last successful data is kept, every error is in the audit log, the run stops and no QR code is generated |

## 4. Object states used

| Object | States in this diagram |
|---|---|
| Book catalogue, Book placement & library layout | none written in the Library Internal System (read only); `s2` refreshes the platform copy. A book is In the catalogue or No longer in the catalogue, and can go back to In the catalogue (written by `s8`) |
| Reader loan records | none written in the Library Internal System (read only); `s4` refreshes the platform copy |
| Audit entry | written by `s6` (sync run) and `s7` (sync error) |

## 5. Screens touched

None: the use case is started by time and has no Reader or On-site Staff lane (screen-list "What is
deliberately not a screen").

## 6. Open questions

None.

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Every decision has guards on all outgoing flows | Pass (checked by script) | Chi | 23/11/2026 |
| No action or decision has two incoming flows without a merge | Pass (checked by script) | Chi | 23/11/2026 |
| Every action cites one FR | Pass | Chi | 23/11/2026 |
| Every FR of UC-15 appears in the diagram | Pass (FR-04-09, FR-04-10, FR-04-11, FR-04-12, FR-01-05) | Chi | 23/11/2026 |
| Lane names match the Context Diagram | Pass | Chi | 23/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 23/11/2026 |
| v1.1: import moved after both requests succeed; `s5` writes to the sync log | Pass (checked by reading) | Chi | 03/12/2026 |
| v1.2: action `s8` added between `s2` and `s4`; it cites one FR | Pass (checked by reading) | Chi | 03/12/2026 |
| v1.3: `s8` reworded, note and test added; flows unchanged | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass with 1 finding fixed: §4 no longer uses "Synced", which is not an object state | Chi | 06/12/2026 |
| v1.4: the loan steps are marked as built only with the Could FR-04-10; flows unchanged | Pass (checked by reading) | Chi | 07/12/2026 |
| v1.5: the success end state, the note on the timed steps and the tests say that loan records and history entries from loans come only if FR-04-10 is built, as SD-UC-15 v1.3; flows unchanged | Pass (checked by reading) | Chi | 07/12/2026 |
