# Architecture: Group H Library Core System

The Library Core System is a web-based add-on to the National Library of Vietnam's existing OPAC. It provides book location, a digital library map, reviews and QR labels, discovery and personal reading features, and minimal staff operations. This document describes the logical system architecture without selecting implementation technologies.

| Field | Value |
|---|---|
| Version | v1.13 · 07/12/2026 |
| Status | Reviewed — the CVCA and the ADR files are synchronised |
| Inputs | [CVCA](../context/cvca.md), [Context Diagram](../context/context-diagram.md), [Use Case Diagram](../use-case/use-case-diagram.md) |
| Detailed requirements | [Function List](../function-list/w1-function-list.md); [Scope and data functions](../function-list/w0-scope.md) |
| Design basis | [Sequence diagrams](../use-case/use-case-diagram.md#5-sequence-diagrams); [ADRs](adr/) |

## 1. System requirements

The system requirements (SyR) consolidate the in-scope features into system-level capabilities. The **From** column identifies stakeholders and StR IDs in [CVCA §4](../context/cvca.md#4-stakeholder-requirements); **Feature** uses [w0-scope.md Table 2](../function-list/w0-scope.md#table-2-feature-list). StR-22 and StR-23 are retired, and their IDs are not reused.

| ID | System requirement | From | Feature |
|---|---|---|---|
| SyR-01 | The system shall show floor, room and shelf for each physical copy and distinguish online-only titles and unavailable locations. | StR-01 (Readers) | F-01 |
| SyR-02 | The system shall display floors and reading rooms and identify a selected book's room when mapped. | StR-02 (Readers) | F-01 |
| SyR-03 | The system shall display published reviews and let signed-in readers publish under their library-card name or anonymously, edit and delete their own reviews (anonymous posting, editing and deleting: Could). | StR-03, StR-04 (Readers) | F-02 |
| SyR-04 | The system shall provide QR-linked information and reviews for physical titles and let staff select, preview, print, confirm and reprint labels using one QR per title. | StR-05 (Readers); StR-06, StR-07 (On-site Staff) | F-02 |
| SyR-05 | The system shall filter the synced catalogue by access format and link readers to the existing OPAC for online content. | StR-10 (Readers) | F-03 |
| SyR-06 | The system shall maintain signed-in readers' history from synced loans and online-book selections, allow manual status and progress updates, maintain preferences and allow saving and removing physical titles with shelf locations (reading history, status and progress, and preferences: Could; saved list: Should). | StR-11, StR-12, StR-13, StR-14 (Readers) | F-03 |
| SyR-07 | The system shall support conversational catalogue search with retained conversations and personalised recommendations using history, preferences and conversations, including popular or trending alternatives when needed (Could). | StR-15, StR-16 (Readers) | F-03 |
| SyR-08 | The system shall authenticate readers using library-card email OTP, resume the initiating action, authenticate staff using internal accounts, enforce roles and allow explicit staff sign-out. | StR-17 (Readers); StR-18 (On-site Staff); StR-19 (National Library of Vietnam) | F-04 |
| SyR-09 | The system shall allow readers to report another reader's review and authorised staff to inspect reports, remove violating reviews or dismiss reports (rejecting a duplicate report or a report on one's own review: Could). | StR-08 (Readers); StR-09 (On-site Staff) | F-02 |
| SyR-10 | The system shall import catalogue, shelf, layout and loan data daily without write-back, retaining the last successful data on failure (loan data: Could). | StR-20 (National Library of Vietnam) | F-04 |
| SyR-11 | The system shall retain actor, action and time for successful sign-ins, confirmed label prints, review removals and sync runs. | StR-21 (National Library of Vietnam) | F-04 |
| SyR-12 | The system shall let users retry failed network or loading requests while retaining displayed information. | StR-24 (Readers, On-site Staff) | F-04 |

The source CVCA maps **StR-25** to the Ministry’s existing proposal/approval process. This is a **project-level constraint**, not a software system requirement: it does not add a Ministry user account, approval workflow, dashboard, or new integration. All non-retired application-facing StR-01–StR-21 and StR-24 have at least one SyR above. StR-22 and StR-23 are retired. FR-04-13 and FR-04-14 remain valid delivery requirements without corresponding stakeholder requirements.

The detailed and testable requirements are in [w1-function-list.md](../function-list/w1-function-list.md). The four features are F-01 Book Location & Library Map, F-02 Reviews & QR, F-03 Discovery, Reading History & Recommendation, and F-04 Platform, Access & Operations ([w0-scope.md](../function-list/w0-scope.md#table-2-feature-list)). A SyR does not change the priority or scope of its underlying FRs.

## 2. Functional design

Each system requirement is divided into subordinate functions. Functions with optional/Could scope remain optional according to the linked FRs. **External** denotes a function that must interact with an outside system during execution, rather than ownership of the data it handles.

| Function | Serves | Internal / External |
|---|---|---|
| Present reader and staff screens | SyR-01–SyR-09, SyR-12 | Internal |
| Retrieve shelf locations and map data | SyR-01, SyR-02 | Internal |
| Manage and retrieve reviews | SyR-03 | Internal |
| Report and moderate reviews | SyR-09 | Internal |
| Generate QR codes, resolve QR-linked details and count scans (scan counting optional) | SyR-04 | Internal |
| Select, preview, confirm and reprint labels | SyR-04 | Internal |
| Filter catalogue and resolve OPAC destinations | SyR-05 | Internal |
| Maintain history, preferences and saved lists | SyR-06 | Internal |
| Search conversationally and recommend books (Could) | SyR-07 | Internal |
| Authenticate readers and staff, manage OTP and sessions, enforce roles | SyR-08 | External |
| Import and validate data, retry failed imports and retain last good data | SyR-10, SyR-01, SyR-02, SyR-06 | External |
| Record audit events | SyR-11 | Internal |
| Handle failed requests | SyR-12 | Internal |
| Retain displayed data and offer retry | SyR-12 | Internal |
| Keep catalogue, locations and QR data | SyR-01, SyR-02, SyR-04, SyR-05, SyR-10 | Internal |
| Keep reviews, history, preferences, saved lists, loans and conversations | SyR-03, SyR-06, SyR-07, SyR-09, SyR-10 | Internal |
| Maintain transient OTP and session state | SyR-08 | Internal |
| Keep audit records | SyR-11 | Internal |
| Provide floor-plan representation | SyR-02 | Internal |

## 3. Physical design

Functions are allocated to elements in a **three-layer logical architecture**, following the teacher's example. This is a logical allocation, not a choice of programming language, cloud provider, database engine or AI model.

```mermaid
flowchart TB
  READER([Reader])
  STAFF([On-site Staff])

  subgraph P["1 Presentation layer"]
    WEB["Web app: Reader screens and Staff screens"]
  end

  subgraph B["2 Business layer"]
    direction LR
    API["Backend API"]
    BOOK["Book location, map and format functions"]
    REVIEW["Review and moderation functions"]
    QR["QR and label functions"]
    PERSONAL["History and saved-list functions"]
    AI["AI search and recommendation service"]
    AUTH["Authentication and access control"]
    SYNC["Daily scheduled sync"]
    OPS["Audit function"]
  end

  subgraph D["3 Data access layer"]
    BDB[("Book database: catalogue copy, locations, QR and scan data")]
    RDB[("Reader database: reviews, saved lists, history, preferences")]
    MAP[("Digital floor-plan asset")]
    AUD[("Audit log")]
    STATE[("Authentication state (storage: §8)")]
  end

  OPAC["Existing OPAC pages (links only)"]
  LIS["Library Internal System (external): catalogue, locations, loans and accounts"]
  EMAIL["Email Service (external): sends the reader OTP emails"]

  READER --> WEB
  STAFF --> WEB
  WEB --> API
  API --> BOOK & REVIEW & QR & PERSONAL & AI
  SYNC --> BOOK & PERSONAL & QR
  API --> AUTH
  API --> OPS
  SYNC --> OPS
  BOOK --> BDB & MAP
  REVIEW --> RDB
  QR --> BDB & RDB
  PERSONAL --> RDB
  AI --> BDB & RDB
  OPS --> AUD
  SYNC --> BDB & RDB
  WEB -->|Navigation links only| OPAC
  AUTH --> STATE
  AUTH -.-> LIS
  SYNC -.-> LIS
  AUTH -.->|OTP email to send| EMAIL
  EMAIL -.->|send result| AUTH
  EMAIL -.->|email with the OTP| READER
```

Solid arrows show internal interactions and reader navigation to existing OPAC pages; dotted arrows are reserved for communications with the external Library Internal System and the external Email Service. The existing OPAC pages are **links only**, not an external system: no data is exchanged with OPAC, as shown in the [Context Diagram](../context/context-diagram.md#3-rules-the-boundary-sets) and [ADR-010](adr/adr-010-opac-linked-not-integrated.md). The Library Internal System is read-only from this product. The OTP email, first and new, is handed to the outside Email Service, which delivers it to the reader's inbox and returns the send result ([ADR-007](adr/adr-007-email-service-sends-reader-otp.md)); its provider is chosen in DBIZ3 (§8). The scheduler invokes the daily import and QR-generation functions without a person initiating them (UC-15 and UC-10).

### 3.1 Runtime function allocation

| Function | Element | Layer |
|---|---|---|
| Present reader and staff screens | Web app | Presentation |
| Retrieve shelf locations and map data | Book location, map and format functions | Business |
| Manage and retrieve reviews | Review and moderation functions | Business |
| Report and moderate reviews | Review and moderation functions | Business |
| Generate QR codes, resolve QR-linked details and count scans (scan counting optional) | QR and label functions | Business |
| Select, preview, confirm and reprint labels | QR and label functions | Business |
| Filter catalogue and resolve OPAC destinations | Book location, map and format functions | Business |
| Maintain history, preferences and saved lists | History and saved-list functions | Business |
| Search conversationally and recommend books (Could) | AI search and recommendation service | Business |
| Authenticate readers and staff, manage OTP and sessions, enforce roles | Authentication and access control | Business, external |
| Import and validate data, retry failed imports and retain last good data | Daily scheduled sync | Business, external |
| Record audit events | Audit function | Business |
| Handle failed requests | Backend API | Business |
| Retain displayed data and offer retry | Web app | Presentation |
| Keep catalogue, locations and QR data | Book database | Data access |
| Keep reviews, history, preferences, saved lists, loans and conversations | Reader database | Data access |
| Maintain transient OTP and session state | Authentication state (storage not decided, §8) | Data access |
| Keep audit records | Audit log | Data access |
| Provide floor-plan representation | Digital floor-plan asset | Data access |

All Lesson 8 screens belong to the Presentation layer. The data groups follow [w0-scope.md](../function-list/w0-scope.md#table-4-data-functions).

## 4. Decisions

The records below link to the actual files in [adr/](adr/). Status `Accepted` reflects the group decisions confirmed by Chi: ADR-001 to ADR-006 on 28/11/2026 (the copies uploaded on 29/11/2026 replaced them on 03/12/2026), ADR-008 to ADR-011 written on 07/12/2026 from decisions taken between 28/11/2026 and 06/12/2026, ADR-007 decided on 07/12/2026, which supersedes ADR-002, and ADR-012 decided on 07/12/2026, which supersedes ADR-011. The ADR files carry the same status, and the CVCA marks StR-22 and StR-23 as retired.

| ADR | Decision | Status |
|---|---|---|
| [ADR-001](adr/adr-001-one-web-app.md) | One web app for Readers and On-site Staff | Accepted |
| [ADR-002](adr/adr-002-reader-otp-without-external-email-service.md) | Reader OTP without a separate external email service | Superseded by [ADR-007](adr/adr-007-email-service-sends-reader-otp.md) |
| [ADR-003](adr/adr-003-staff-session-ends-on-sign-out.md) | Staff session ends on explicit sign-out | Accepted |
| [ADR-004](adr/adr-004-shared-qr-code-per-book-title.md) | Shared QR code per book title; reprints omit shelf location | Accepted |
| [ADR-005](adr/adr-005-reader-and-staff-screen-widths.md) | Reader screens 360px; Staff screens 1280px | Accepted |
| [ADR-006](adr/adr-006-read-only-library-integration-and-daily-sync.md) | Read-only library integration and daily sync | Accepted |
| [ADR-007](adr/adr-007-email-service-sends-reader-otp.md) | Reader OTP sent through an outside Email Service | Accepted |
| [ADR-008](adr/adr-008-reader-session-ends-when-browser-closes.md) | Reader session ends when the browser closes | Accepted |
| [ADR-009](adr/adr-009-technology-choices-deferred-to-dbiz3.md) | Technology choices deferred to the start of DBIZ3 | Accepted |
| [ADR-010](adr/adr-010-opac-linked-not-integrated.md) | Existing OPAC linked, not integrated | Accepted |
| [ADR-011](adr/adr-011-synced-data-up-to-24-hours-old.md) | Synced data may be up to 24 hours old | Superseded by [ADR-012](adr/adr-012-synced-data-age-after-failed-sync.md) |
| [ADR-012](adr/adr-012-synced-data-age-after-failed-sync.md) | Synced data up to 24 hours old while the sync succeeds, older after a failed sync | Accepted |


## 5. Component responsibilities and major flows

| Component | Responsibility | Main FRs / diagrams |
|---|---|---|
| Reader screens | UI for location, map, reviews, QR, filter, saved list, history, AI discovery and OTP | F-01 to F-04; reader [screen list](../external-design/screen-list.md) |
| Staff screens | Minimal staff page, sign-in, QR label print/reprint, moderation and sign-out | FR-04-07, FR-04-21, FR-02-08, FR-02-25; UC-10, UC-13 |
| Backend API | Enforce sessions and business rules, handle data access, OTP and audits | FR-04-01, FR-04-08, FR-04-12, FR-04-20; all interactive UCs |
| Scheduled job | Daily read-only data import at 02:00, QR generation and missing room-code checks; retry on failure. Release 1 imports the catalogue, shelf locations and layout; the loan import (FR-04-10, Could) is added with UC-07 if the Could part is built | FR-04-09, FR-04-10 (Could), FR-04-11, FR-02-07, FR-01-05; UC-15 |
| AI service | Conversational catalogue search and personalized book recommendations | FR-03-09 to FR-03-11; UC-08, UC-09 |
| Digital floor plan | Fixed floor/room display asset with room codes matched to the internal system | FR-01-04; UC-01, UC-02 |
| Audit log | Operational events: sign-in, label print, review removal and sync | FR-04-12 |

| Flow | Path | Reference |
|---|---|---|
| Reader sign-in | Reader screen → authentication → internal account lookup → OTP email through the Email Service → OTP validation → session | [SD-UC-11](../use-case/sd-uc-11.md) |
| Staff sign-in | Staff screen → account and role check → staff session → staff page | [SD-UC-10](../use-case/sd-uc-10.md), [SD-UC-13](../use-case/sd-uc-13.md) |
| QR book access | Phone camera → QR landing page → book record and scan count → reviews | [SD-UC-06](../use-case/sd-uc-06.md) |
| QR label print/reprint | Scheduled QR creation → staff selection → label preview → print/reprint confirmation → audit | [SD-UC-10](../use-case/sd-uc-10.md) |
| AI search | Reader → access check → AI service → synced book catalogue and permitted reader data | [SD-UC-08](../use-case/sd-uc-08.md) |
| Daily sync | Scheduled job → read-only internal system → local stores → room check and audit | [SD-UC-15](../use-case/sd-uc-15.md) |

## 6. Data access and external systems

ILF means data kept and updated by this product. EIF means data owned by the Library Internal System and read by this product. The exact groups follow W0 Table 4.

| Data store / group | Holds | ILF / EIF | Updated or obtained through |
|---|---|---|---|
| Book database — synced catalogue | Titles, authors, subjects, summaries, access formats | EIF | Read-only daily 02:00 catalogue sync (FR-04-09) |
| Book database — placement | Shelf placements, floors, room codes | EIF | Read-only daily 02:00 catalogue/layout sync (FR-04-09) |
| Book database — QR data | Shared per-title QR codes, label-printed status, scan counts | ILF | QR generation, first-print confirmation and scanning; reprint confirmation audits without changing label status (FR-02-07, FR-02-08, FR-02-25, FR-02-06) |
| Reader database — reviews | Review texts, report status and moderation outcomes | ILF | Reader review/report actions and staff moderation |
| Reader database — saved list | Saved physical books | ILF | Reader save/remove actions |
| Reader database — reading | History, status, progress, preferences and conversations | ILF | Reader actions, online-book events, AI conversations and synced loan records |
| Reader database — loans | Synced loan records | EIF | Read-only daily 02:00 loan sync (FR-04-10, Could: only when UC-07 is built) |
| Reader database — anonymous reads | Book and time only, no reader identity | ILF | Online-book openings (FR-03-13) |
| Library Internal System — accounts | Library-card holder and staff account/role information | External read-only source; no local account master | On-demand sign-in checks (FR-04-01, FR-04-07); staff role checked again on every staff page opening and staff action (FR-04-23) |
| Authentication state | Temporary OTP validity, attempt count and authenticated session/role state; logical requirement only; a reader session ends when the browser closes ([ADR-008](adr/adr-008-reader-session-ends-when-browser-closes.md)), a staff session on sign-out ([ADR-003](adr/adr-003-staff-session-ends-on-sign-out.md)); storage mechanism not decided (§8) | Transient operational state; not a new W0 data group | Authentication and access control (FR-04-08, FR-04-17, FR-04-21) |
| Audit log | Actor, action and time | ILF | Backend and scheduled operations (FR-04-12) |

| Outside system | Interaction / direction | Failure handling |
|---|---|---|
| Library Internal System | Read catalogue, location, layout and account/role information, and loans only when UC-07 (Could) is built; **no write-back** | Daily sync keeps last successful data and retries up to three times (FR-04-11); access errors show the applicable failure state |
| [Existing OPAC pages (links only)](../context/context-diagram.md#3-rules-the-boundary-sets) | Readers follow entry and exit links to OPAC pages and online books; **no data is exchanged** | Not an external system or data integration ([ADR-010](adr/adr-010-opac-linked-not-integrated.md)); online-book selection events are recorded by this product itself (FR-03-02, FR-03-13) |
| Email Service | Receives each OTP email from this product (the reader's email address and the code, for the first OTP and every new one), delivers it to the reader's inbox and returns the send result, accepted or failed; the product sends no other email ([ADR-007](adr/adr-007-email-service-sends-reader-otp.md)); provider chosen in DBIZ3 ([ADR-009](adr/adr-009-technology-choices-deferred-to-dbiz3.md)) | A failed send shows that the code could not be sent and lets the reader request a new OTP (FR-04-16) |

## 7. Security, accessibility and operations

| Topic | Architectural rule | Source |
|---|---|---|
| Access control | Protect reader-only actions and all staff pages by checking the appropriate session and role; the staff role is read again from the internal accounts on every staff request | FR-04-08, FR-04-23 |
| Reader sign-in | Library-card number + one-time 6-digit emailed code; valid for 5 minutes, one use, revoked after five wrong attempts; at most 5 codes per card within 60 minutes; the email is shown masked | FR-04-01, FR-04-04, FR-04-17, FR-04-25; [BR-01](../function-list/w0-scope.md#business-rules) |
| Reader return flow | After successful sign-in return to the initiating screen and continue its pending action | FR-04-24; [BR-04](../function-list/w0-scope.md#business-rules) |
| Staff sessions | No inactivity timeout; «Đăng xuất» terminates the session; a withdrawn staff role ends it at the next role check | [ADR-003](adr/adr-003-staff-session-ends-on-sign-out.md); FR-04-21, FR-04-23 |
| Privacy | Anonymous online-read events contain book and time, not identity, so no privacy notice is needed; the product deletes no entries and the library applies its own record-keeping policy | FR-03-13; [BR-19](../function-list/w0-scope.md#business-rules) |
| Reader and Staff UI | Reader screens designed and supported at 360px; Staff at 1280px; smaller widths unsupported | [ADR-005](adr/adr-005-reader-and-staff-screen-widths.md); [UI conventions](../external-design/ui/ui-conventions.md) |
| Network errors | Retain already displayed or typed information, show MSG-04 (loading failed) or MSG-20 (sending failed) and allow «Thử lại» | FR-04-20 |
| Automated tests | Run unit/integration tests for changes | FR-04-14 (Must) |
| Deployment | Build and deploy merges to `main` only after tests pass | FR-04-13 |
| Monitoring | No automatic tracking/alerts in release 1; the team checks the system by hand | FR-04-15 Won't; [ADR-006](adr/adr-006-read-only-library-integration-and-daily-sync.md) |

### 7.1 Risks and open design questions

- **Staff session ([ADR-003](adr/adr-003-staff-session-ends-on-sign-out.md)):** no inactivity timeout is an agreed rule, not a new recommendation. An unattended authenticated workstation may permit unauthorised actions. No staff-session protection is added beyond [ADR-003](adr/adr-003-staff-session-ends-on-sign-out.md) (sign-out only, no time-out, account and role checked again before each staff action); how the session is stored and ended is a DBIZ3 detail. This document does not introduce a timeout. The role check on every staff request (FR-04-23) limits the risk of a staff member whose role has been withdrawn.
- **Daily sync ([ADR-006](adr/adr-006-read-only-library-integration-and-daily-sync.md)):** data can be stale between imports or after a failed import. The agreed last-good-data fallback preserves usability but does not guarantee current shelf locations. Synced data is up to 24 hours old while the daily sync succeeds; after a failed run it stays at the last successful data until the next successful run, so it can be older, and reader screens show no "updated at" time ([ADR-012](adr/adr-012-synced-data-age-after-failed-sync.md)); no real-time sync or new screen requirement is introduced.
- **Authentication state:** OTP and session state are logically required by the existing rules. Their storage, protection and lifecycle implementation remain DBIZ3 choices; no new account master or costed data function is asserted.

## 8. Not decided here

The following implementation choices are **not** established by the current analysis and must not be inferred from this diagram. [ADR-009](adr/adr-009-technology-choices-deferred-to-dbiz3.md) places them at the start of DBIZ3, where each choice is recorded as a new ADR: programming language and framework, database products, hosting and CI/CD tools, AI model and hosting, which email delivery provider sends the reader OTP, and the technical method for reading Library Internal System data, export, file or interface ([ADR-006](adr/adr-006-read-only-library-integration-and-daily-sync.md)).

Each active SyR has stakeholder and feature traces, each function has an allocation, and each decision links to its ADR file. This document meets these architecture requirements against the currently available [CVCA](../context/cvca.md), [scope](../function-list/w0-scope.md) and ADR files. The retired identifiers are not reused. Delivery FR-04-13 and FR-04-14 remain in section 7 without creating new SyRs for Web developers.

## Change log

| Version | When | Change | Why |
|---|---|---|---|
| v1.0 | 23/11/2026 | Logical architecture, components, data stores, external connections, security and operations | Initial design from sequence diagrams, context and FRs |
| v1.1 | 26/11/2026 | Reorganized into SyR, functional design, three-layer physical design, decisions and change log; retained detailed architecture notes | Align with the teacher's [LabDesk format](https://github.com/chienact-code/dbiz2-labdesk-example/blob/main/docs/architecture/architecture.md) |
| v1.2 | 26/11/2026 | Traced SyR to CVCA StR IDs; recorded StR-25 as a project-level constraint | Complete stakeholder-to-system requirements trace without adding scope |
| v1.3 | 26/11/2026 | Refined SyR coverage, separated delivery from runtime, aligned function allocation and clarified authentication state and risks | Architecture review; no change to agreed scope or FR priorities |
| v1.4 | 28/11/2026 | Added stakeholder/Feature mapping, retired developer SyRs and delivery allocation, marked external functions, clarified links-only OPAC, linked six ADRs including the one-web-app decision | Group check of 28/11/2026 |
| v1.5 | 03/12/2026 | Status and §4 updated after the ADR files and the CVCA were synchronised; "TBD" storage now points to §8; session ends written for readers and staff; accounts are checked live at sign-in | Full check against the teacher's repository, 03/12/2026 |
| v1.6 | 03/12/2026 | Staff role checked again on every staff request; a withdrawn role ends the staff session (FR-04-23) | Logic check of 03/12/2026 |
| v1.7 | 06/12/2026 | Privacy row: no privacy notice, the library keeps its own record-keeping policy; §7.1: data up to 24 hours old, and the staff session; §8 points to the deferred technology choices; MSG-20 added to network errors; links to the removed task-assignment files removed | Audit of 06/12/2026 |
| v1.8 | 07/12/2026 | Decision citations removed; ADR-008 to ADR-011 added to §4 and cited in §6–§8; §9 Decisions added | Decisions moved into the files that own them (Chi, 07/12/2026) |
| v1.9 | 07/12/2026 | The outside Email Service replaces the reader email inbox in §3 (diagram and text) and in the outside-system table of §6; the reader sign-in flow in §5 passes through it; ADR-007 added to §4 and ADR-002 marked superseded; DEC-03 supersedes DEC-01 | [ADR-007](adr/adr-007-email-service-sends-reader-otp.md), decided by Chi on 07/12/2026 |
| v1.10 | 07/12/2026 | SyR-03 and SyR-06 mark their Could parts; the monitoring row says the team checks the system by hand, as W0 Table 3 does; a date in §4 gets its year | Final check of 07/12/2026, decided by Chi |
| v1.11 | 07/12/2026 | SyR-06, SyR-09 and SyR-10 and the moderation function follow the priorities of 07/12/2026 (reporting and removal in release 1; reading history and loan sync Could); the reader sign-in row adds the OTP limit (FR-04-25) and the masked email, the return-flow row cites FR-04-24 | [W4 Decisions](../function-list/w4-priorities.md#decisions), decided by Chi |
| v1.12 | 07/12/2026 | ADR-012 added to §4 and ADR-011 marked superseded; §7.1: the 24 hours hold while the sync succeeds, a failed sync leaves older data until the next successful run | [ADR-012](adr/adr-012-synced-data-age-after-failed-sync.md), decided by Chi |
| v1.13 | 07/12/2026 | The scheduled-job row of §5, the loans and Library Internal System rows of §6 say that release 1 syncs the catalogue, shelf locations and layout, and that the loan sync (FR-04-10, Could) comes with UC-07; the v1.12 row moved below v1.11 | Review of 07/12/2026; [W4](../function-list/w4-priorities.md#decisions), fixed on Chi's request |

## 9. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | "Internal" and "external" in the architecture: mark functions by who runs them, or data by who owns it? | By function at run time, as in the teacher's physical design ("Business, external"): a function that must call a system outside this product while it runs (Library Internal System, the reader's email inbox) is external; every other function is internal. Sign-in, the daily sync and the OTP email are external. Data ownership stays as ILF / EIF in W0 Table 4. Decided by Chi. Superseded by DEC-03. | 28/11/2026 | §2–§3 of this file; [w0-scope.md Table 4](../function-list/w0-scope.md#table-4-data-functions) |
| DEC-02 | The SyR table gave only StR IDs; readers could not see the stakeholder or the feature behind each SyR. | The From column names the stakeholder next to each StR (for example "StR-01 (Readers)") and a Feature column (F-01 … F-04) is added. The chain StR → SyR → UC → F → FR is written in the README, as in the teacher's README. Decided by Chi. | 28/11/2026 | §1 of this file; [README.md](../../README.md) section 4 |
| DEC-03 | With the outside Email Service ([ADR-007](adr/adr-007-email-service-sends-reader-otp.md)), DEC-01 names the reader's email inbox as the outside system the OTP email calls. Which outside systems make a function external? | The rule of DEC-01 is kept: a function that must call a system outside this product while it runs is external. The outside systems called at run time are the Library Internal System and the Email Service, which delivers the OTP email to the reader's inbox; the inbox itself is not called by the product. Sign-in, the daily sync and the OTP email stay external. Data ownership stays as ILF / EIF in W0 Table 4. Decided by Chi. | 07/12/2026 | §2–§3 and §6 of this file; [w0-scope.md Table 4](../function-list/w0-scope.md#table-4-data-functions) |
| DEC-04 | The monitoring row said library staff monitor issues by hand, while W0 Table 3 and W4 say the team checks the system by hand. Who checks? | The team, as W0 Table 3 states. Decided by Chi. | 07/12/2026 | The Monitoring row of this file; [ADR-006](adr/adr-006-read-only-library-integration-and-daily-sync.md); [w0-scope.md Table 3](../function-list/w0-scope.md#table-3-wont-have) |
