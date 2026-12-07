# Customer Value Chain Analysis: Group H Library Core System

Who pays whom, who gives what information to whom, and where our system sits among them.

| Field | Value |
|---|---|
| Version | v1.5 · 07/12/2026 |
| Status | Reviewed |
| Next | [Context Diagram](context-diagram.md) |

## 1. Diagram

Solid arrows carry **information** (`!` in the original). Thick arrows carry **money** (`$`). The arrows from the
National Library to our system start at the library as a whole: the original does not say which division sends
each flow.

```mermaid
flowchart LR
  MIN["Ministry of Culture,<br/>Sport and Tourism"]

  subgraph NLV["Customer: National Library of Vietnam"]
    DIR["Director and<br/>Vice Directors"]
    D1["Administration and<br/>Personnel Division"]
    D2["Legal Deposit and<br/>Acquisition Division"]
    D3["Cataloguing Division"]
    D4["Preservation Division"]
    D5["Book Reading Rooms Division"]
    D6["Reference Division"]
    D7["Automation Division"]
    D8["Research and Professional<br/>Guidance Division"]
    DIR -->|directive| D1 & D2 & D3 & D4
    DIR -->|directive| D5 & D6 & D7 & D8
  end

  subgraph SYS["Our system: Library Core System"]
    direction TB
    subgraph FE["Frontend"]
      UI["User interface<br/>book info and reviews · digital library map<br/>AI chatbot · QR code (physical books)<br/>history and preferences · saved list<br/>sign in (OTP) · filter by access format"]
      REV["Book reviews<br/>(text, report, moderation)"]
    end
    subgraph BE["Backend"]
      AI["AI model"]
      DB["Database system<br/>book database · reader database"]
      SEC["Security<br/>data security and access control"]
      INF["Cloud and AI infrastructure"]
    end
    DB -->|!| AI
    AI -->|!| UI
    AI -->|!| REV
  end

  DEV["Web developers<br/>(implementation)"]
  STAFF["On-site Staff"]
  READER["Readers"]
  EMAIL["Email Service<br/>(outside service)"]

  MIN --->|"fund, approval"| DIR
  DIR -->|proposal| MIN

  SYS <---|"shelf placement, floors and rooms<br/>book catalogue<br/>borrow/return records of library-card accounts<br/>reader accounts · staff accounts"| NLV

  NLV ==>|$| DEV
  DEV -->|"build, deploy, floor plan"| SYS

  STAFF -->|"remove review<br/>print / reprint QR labels<br/>confirm labels printed"| SYS
  SYS -->|"QR labels to print<br/>reported reviews"| STAFF

  READER -->|"register / sign in · filter request · chatbot request<br/>review books · report review · save/remove book<br/>QR scan per book · update reading history and preferences"| SYS
  SYS -->|"book status and location<br/>book info and reviews · reading history and preferences<br/>recommendations and chatbot answer · saved list (physical books)"| READER
  SYS -->|"OTP email to send"| EMAIL
  EMAIL -->|"email with the OTP"| READER

  STAFF <-->|!| READER
  READER ==>|$| NLV
```

## 2. Actors and what each one gets

| Actor | Role in the chain | Gives | Gets |
|---|---|---|---|
| Ministry of Culture, Sport and Tourism | Owner and funder of the National Library | Funding, approval | Proposals from the library's directors |
| National Library of Vietnam (customer) | Buys the system; its Director and Vice Directors direct eight divisions | Catalogue, shelf placement, floors and rooms, loan records, reader and staff accounts (through the Library Internal System); payment to the web developers | A system that serves its readers and staff |
| Web developers | Build and run the system | Build, deployment, the digital floor plan | Payment from the library |
| On-site Staff | Library staff working in the reading rooms | Review removals, QR label print and reprint requests, confirmation that labels are printed | QR labels to print and attach, the list of reported reviews |
| Readers | People who use the library and its OPAC | Sign-in, searches, reviews, reports, saved books, QR scans, reading history and preferences; fees to the library | Shelf location, book information and reviews, reading history, recommendations and chatbot answers, saved list, OTP emails |
| Email Service | Outside service that delivers email | The OTP email, delivered to the reader's inbox | Each OTP email to send from our system |

## 3. Problems and opportunities

These are stakeholder needs and opportunities derived from the value flows above and the agreed
[scope](../function-list/w0-scope.md#table-2-feature-list), not new interview findings or measured claims.
They refine the earlier DBIZ1 themes of discoverability, personalisation and continued reader engagement
into the bounded DBIZ2 product. The existing OPAC and Library Internal System retain the work excluded in
[Table 3](../function-list/w0-scope.md#table-3-wont-have).

| # | Stakeholder | Problem or opportunity |
|---|---|---|
| P-1 | Readers | Finding a catalogue record does not complete the visit: readers also need the physical copy's floor, room and shelf, or a clear indication that no physical location exists. |
| P-2 | Readers | Room and shelf codes are hard to use without a spatial reference; a digital floor map can help readers identify the reading room associated with a book. |
| P-3 | Readers | Catalogue descriptions alone do not provide other readers' experiences; readers need a place to read text reviews and control the reviews they contribute. |
| P-4 | Readers | A reader holding a physical book has an opportunity to reach that title's information and reviews directly by scanning its label. |
| P-5 | On-site Staff | Physical titles need printable QR labels; staff need to distinguish titles awaiting their first label from labelled titles needing another label for an additional copy. |
| P-6 | Readers, On-site Staff | Offensive language, advertising or personal information can make reviews unsafe or unhelpful; readers need a reporting route and staff need a bounded moderation workflow. |
| P-7 | Readers | Readers need to narrow discovery to online books, physical books or titles offered in both formats without rebuilding the OPAC's keyword search. |
| P-8 | Readers | Borrowed physical books and online books selected through this platform can support a continuous personal reading history, but reading status and progress still need reader input. |
| P-9 | Readers | Readers may discover physical books before a visit and need to keep a personal list with shelf locations, removing titles they no longer plan to find. |
| P-10 | Readers | Readers may know a topic or learning need without knowing a title; conversational discovery and recommendations offer a way to connect that need, stated preferences and prior activity to the collection. |
| P-11 | Readers, On-site Staff, National Library of Vietnam | Personal reader actions and staff-only tasks must be linked to the correct existing library identity and role without creating a second account-registration service. |
| P-12 | National Library of Vietnam | The add-on depends on catalogue, location, layout and loan information owned by the internal system; it needs refreshed data without changing the library's authoritative records or losing the last usable data during a failed sync. |
| P-13 | National Library of Vietnam | Sign-ins, label printing, review removals and sync runs need an actor/action/time record so operational events can be traced without adding a reporting dashboard. |
| P-14 | Readers, On-site Staff | Readers and On-site Staff need to retry a failed network or loading request while retaining the information already shown on the screen. |
| P-15 | Ministry of Culture, Sport and Tourism, National Library of Vietnam | The funding-and-approval chain offers an opportunity to review a clearly bounded service improvement through the library's proposal and agreed project deliverables, rather than expanding into a replacement library-management system. |

## 4. Stakeholder requirements

Each requirement states a stakeholder outcome as "<stakeholder> shall be able to ...".
The **From** column traces the outcome to the problems and opportunities above. These IDs are inputs for
system requirements in [the system architecture](../architecture/architecture.md); they do not
replace the detailed rules and priorities in [the FR list](../function-list/w1-function-list.md).
Features marked **Could** there remain optional; adding a stakeholder trace does not raise their priority.

| ID | Stakeholder requirement | From |
|---|---|---|
| StR-01 | Readers shall be able to find the floor, room and shelf of a physical copy and distinguish an online-only title or an unavailable location from a usable physical location. | P-1 |
| StR-02 | Readers shall be able to browse the library's floors and reading rooms and locate a book's room on the digital map when that room is mapped. | P-2 |
| StR-03 | Readers shall be able to read the published text reviews associated with a book. | P-3 |
| StR-04 | Readers shall be able to publish a text review under their library-card name or anonymously, and edit or delete their own reviews. | P-3 |
| StR-05 | Readers shall be able to open a physical title's information and reviews by scanning its QR label. | P-4 |
| StR-06 | On-site Staff shall be able to select physical titles awaiting their first QR label, preview and print their labels, and confirm when printing is complete. | P-5 |
| StR-07 | On-site Staff shall be able to reprint an existing QR label for additional copies of a previously labelled title. | P-5 |
| StR-08 | Readers shall be able to report another reader's review for offensive language, advertising or personal information. | P-6 |
| StR-09 | On-site Staff shall be able to inspect reported reviews, remove a review that violates the agreed rules, or dismiss a report when the review follows those rules. | P-6 |
| StR-10 | Readers shall be able to filter catalogue titles by online, physical or both access formats and continue to the existing OPAC for online content. | P-7 |
| StR-11 | Readers shall be able to revisit a personal history containing borrowed physical books from the synced loan records and online books they selected to open on the OPAC from this platform. | P-8 |
| StR-12 | Readers shall be able to update the reading status and progress of books in their personal reading history. | P-8 |
| StR-13 | Readers shall be able to save physical books in a personal list, revisit their shelf locations and remove saved books. | P-9 |
| StR-14 | Readers shall be able to state and update reading preferences for personalised discovery. | P-10 |
| StR-15 | Readers shall be able to describe a need through a chatbot and receive matching catalogue books, with the conversation retained for that reader. | P-10 |
| StR-16 | Readers shall be able to receive book recommendations informed by their history, preferences and chatbot conversations, including popular or trending alternatives when personal data or matching titles are insufficient. | P-10 |
| StR-17 | Readers shall be able to sign in with an existing library card and a one-time code sent to its registered email, then resume the protected action that started sign-in. | P-11 |
| StR-18 | On-site Staff shall be able to sign in with an existing internal library account, access their permitted QR-label and reported-review tasks, and explicitly sign out. | P-11 |
| StR-19 | The National Library of Vietnam shall be able to limit protected reader actions to signed-in readers and staff tasks to authenticated accounts with the staff role. | P-11 |
| StR-20 | The National Library of Vietnam shall be able to have catalogue, shelf, floor, room and loan data refreshed daily from its internal system without writes back to it, while retaining the last successful data if an import fails. | P-12 |
| StR-21 | The National Library of Vietnam shall be able to retain an actor/action/time audit record of successful sign-ins, confirmed label prints, review removals and sync runs. | P-13 |
| StR-24 | Readers and On-site Staff shall be able to retry a failed network or loading request while retaining the information already shown on the screen. | P-14 |
| StR-25 | The Ministry of Culture, Sport and Tourism shall be able to review the library's proposed service improvement for approval through the existing proposal process, supported by the project's agreed scope and design deliverables. | P-15 |

StR-22 and StR-23 were retired on 28/11/2026; their IDs are not reused.

### Feature coverage and downstream handoff

This table checks that every agreed feature has stakeholder requirements behind it. The FR references are
existing examples for the architecture author, not new or changed FRs.

| Feature | Stakeholder requirements | Existing scope and requirement anchors |
|---|---|---|
| F-01 Book Location & Library Map | StR-01, StR-02 | UC-01, UC-02; [FR-01-01](../function-list/w1-function-list.md#fr-01-01), [FR-01-02](../function-list/w1-function-list.md#fr-01-02), [FR-01-03](../function-list/w1-function-list.md#fr-01-03), [FR-01-04](../function-list/w1-function-list.md#fr-01-04), [FR-01-05](../function-list/w1-function-list.md#fr-01-05), [FR-01-06](../function-list/w1-function-list.md#fr-01-06). |
| F-02 Reviews & QR | StR-03–StR-09 | UC-04, UC-05, UC-06, UC-10, UC-13, UC-14; [FR-02-01](../function-list/w1-function-list.md#fr-02-01), [FR-02-02](../function-list/w1-function-list.md#fr-02-02), [FR-02-03](../function-list/w1-function-list.md#fr-02-03), [FR-02-04](../function-list/w1-function-list.md#fr-02-04), [FR-02-05](../function-list/w1-function-list.md#fr-02-05), [FR-02-07](../function-list/w1-function-list.md#fr-02-07), [FR-02-08](../function-list/w1-function-list.md#fr-02-08), [FR-02-09](../function-list/w1-function-list.md#fr-02-09), [FR-02-10](../function-list/w1-function-list.md#fr-02-10), [FR-02-20](../function-list/w1-function-list.md#fr-02-20), [FR-02-23](../function-list/w1-function-list.md#fr-02-23), [FR-02-25](../function-list/w1-function-list.md#fr-02-25). |
| F-03 Discovery, Reading History & Recommendation | StR-10–StR-16 | UC-03, UC-07, UC-08, UC-09, UC-12; [FR-03-01](../function-list/w1-function-list.md#fr-03-01), [FR-03-02](../function-list/w1-function-list.md#fr-03-02), [FR-03-03](../function-list/w1-function-list.md#fr-03-03), [FR-03-04](../function-list/w1-function-list.md#fr-03-04), [FR-03-05](../function-list/w1-function-list.md#fr-03-05), [FR-03-06](../function-list/w1-function-list.md#fr-03-06), [FR-03-07](../function-list/w1-function-list.md#fr-03-07), [FR-03-08](../function-list/w1-function-list.md#fr-03-08), [FR-03-09](../function-list/w1-function-list.md#fr-03-09), [FR-03-10](../function-list/w1-function-list.md#fr-03-10), [FR-03-11](../function-list/w1-function-list.md#fr-03-11), [FR-03-12](../function-list/w1-function-list.md#fr-03-12), [FR-03-19](../function-list/w1-function-list.md#fr-03-19), [FR-03-20](../function-list/w1-function-list.md#fr-03-20). |
| F-04 Platform, Access & Operations | StR-17–StR-21, StR-24 | UC-11, UC-15 and staff access in UC-10/UC-13; [FR-04-01](../function-list/w1-function-list.md#fr-04-01), [FR-04-04](../function-list/w1-function-list.md#fr-04-04), [FR-04-07](../function-list/w1-function-list.md#fr-04-07), [FR-04-08](../function-list/w1-function-list.md#fr-04-08), [FR-04-09](../function-list/w1-function-list.md#fr-04-09), [FR-04-10](../function-list/w1-function-list.md#fr-04-10), [FR-04-11](../function-list/w1-function-list.md#fr-04-11), [FR-04-12](../function-list/w1-function-list.md#fr-04-12), [FR-04-20](../function-list/w1-function-list.md#fr-04-20), [FR-04-21](../function-list/w1-function-list.md#fr-04-21). |

- FR-04-13 and FR-04-14 stay in F-04 without a stakeholder requirement.
- **Project-level requirement:** StR-25 belongs to the existing funding/approval relationship, not an application
  feature. It requires no Ministry account, approval screen, analytics dashboard or new data exchange.
- **Boundaries preserved:** no loans, keyword-search engine, online-content viewer, Google sign-in, account
  registration, catalogue editing or floor-plan editor is added. Reviews stay in this platform; nothing writes
  them back to the Library Internal System.
- **Priority and decisions preserved:** the Could pool (chatbot, recommendations, reading history) remains
  optional. The agreed rules for reprinting, multi-page label sheets, online-selection events, integration and
  delivery stay as they are.
- **Trace check:** P-1 through P-15 each have at least one StR. StR-01 through StR-21 and StR-24 cover F-01 through F-04;
  StR-25 is handed over as a project constraint. Linh can use these IDs in the architecture's From column
  without adding an unsupported system feature.

## 5. Notes on the redraw

- The two staff arrows of the original are drawn with stacked labels («Remove review / attached QR code»,
  «Generate QR code / reported reviews»). Staff do not generate QR codes: the system generates one for each new
  physical title after the sync (FR-02-07). The redraw therefore shows staff **sending** "remove review", the
  request to print or reprint QR labels and the confirmation that labels are printed (StR-06, StR-07), and
  **receiving** the QR labels to print and the reported reviews.
- The flow "reader feedback and rate books" from readers to the library was removed from the CVCA before this
  redraw ([w0-scope.md](../function-list/w0-scope.md#table-3-wont-have)): reviews stay inside this product.
- "Availability" was removed from the flow "book catalogue and availability" (check of 23/11/2026): copy
  availability stays on the existing OPAC. The reader flow "book status and location" is kept as drawn.
- Payment flows: Readers → National Library, National Library → Web developers.
- The Email Service is not in the original chain. It is drawn between our system and Readers because every OTP email goes through it ([ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md)), as in the [Context Diagram](context-diagram.md).

## 6. Change log

Versions up to v1.3 are in the Git history of this file.

| Version | Date | Change |
|---|---|---|
| v1.5 | 07/12/2026 | The staff flows say "print / reprint QR labels, confirm labels printed" and "QR labels to print" instead of "generate QR code" and "attached QR code", in the diagram, the On-site Staff row of section 2 and the note in section 5 (DEC-03). |
| v1.4 | 07/12/2026 | Layout only: the arrow "fund, approval" is longer and the National Library → Library Core System flow is drawn from the other side, so that flow labels no longer overlap; no actor, flow or label changed. |

## 7. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | StR-22 and StR-23 (automated tests, automated deployment) named "Web developers", the project team itself, as the stakeholder. Keep them? | No stakeholder requirement comes from Web developers. StR-22 and StR-23 are retired (IDs not reused); P-14 keeps only the Readers and On-site Staff need to retry a failed request (StR-24). SyR-13, SyR-14 and the delivery part of architecture §3 are removed. Web developers stay in the value chain (they are paid by the library). FR-04-13 and FR-04-14 do not change and stay in architecture §7. Decided by Chi. | 28/11/2026 | [architecture.md](../architecture/architecture.md) §1–§3, §7; [README.md](../../README.md) section 4 |
| DEC-02 | The CVCA drew the OTP email going from our system straight to Readers, but the OTP email goes through the outside Email Service. Redraw? | Yes. The Email Service is added as an outside service: our system hands it the OTP email, and it delivers the email to Readers. Decided by Chi. | 07/12/2026 | Sections 1, 2 and 5 of this file; [ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md) |
| DEC-03 | The diagram and section 2 said staff "generate QR code", but the system generates each QR code itself after the sync (FR-02-07); staff print, reprint and confirm the labels (StR-06, StR-07). Keep the original label? | No. The staff flows are "remove review", "print / reprint QR labels" and "confirm labels printed"; the system sends staff "QR labels to print" and the reported reviews, as in the [Context Diagram](context-diagram.md). Decided by Chi. | 07/12/2026 | Sections 1, 2 and 5 of this file |
