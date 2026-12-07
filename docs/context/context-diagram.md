# Context Diagram: Group H Library Core System

The system boundary: the outside parties our system talks to and the information that crosses the boundary.

| Field | Value |
|---|---|
| Version | v1.3 · 07/12/2026 |
| Status | Reviewed |
| Used by | [w0-scope.md](../function-list/w0-scope.md#table-4-data-functions) (data the system keeps or only reads), [architecture.md](../architecture/architecture.md), source traces "DFD L0" in [w1-function-list.md](../function-list/w1-function-list.md) |

## 1. Diagram

```mermaid
flowchart LR
  R["READER"]
  S["ON-SITE STAFF"]
  L["LIBRARY INTERNAL SYSTEM"]
  E["EMAIL SERVICE"]
  SYS(["LIBRARY CORE SYSTEM<br/>filter access format · shelf map · QR<br/>reviews · saved list · history<br/>AI chatbot and recommendations · OTP sign-in"])

  R -->|"library card info · OTP code · filter queries<br/>reviews · report reviews · save / remove book<br/>reading history and preferences<br/>chatbot questions · QR scan"| SYS
  SYS --->|"book info · reading format<br/>shelf location and library map<br/>reviews from other readers · saved list<br/>reading history · recommendations and chatbot answers"| R

  L ---->|"book catalogue<br/>shelf placement, floors and rooms<br/>borrow/return records<br/>reader accounts · staff accounts"| SYS

  SYS -->|"OTP email to send:<br/>reader's email address and code"| E
  E ---->|"send result:<br/>accepted or failed"| SYS
  E -->|"email with the OTP"| R

  S ---->|"print QR request · remove review<br/>staff sign-in"| SYS
  SYS -->|"QR code labels<br/>reported reviews"| S

  classDef ext fill:#E8DCD0,stroke:#555,stroke-dasharray:4 3,color:#B3261E
  classDef core fill:#B3261E,stroke:#B3261E,color:#FFFFFF
  class R,S,L,E ext
  class SYS core
```

## 2. Flows across the boundary

| From | To | Information |
|---|---|---|
| Reader | Library Core System | Library card info, OTP code, filter queries, reviews, report reviews, save / remove book, reading history and preferences, chatbot questions, QR scan |
| Library Core System | Reader | Book info, reading format, shelf location and library map, reviews from other readers, saved list, reading history, recommendations and chatbot answers |
| Library Internal System | Library Core System | Book catalogue, shelf placement, floors and rooms, borrow/return records, reader accounts, staff accounts |
| On-site Staff | Library Core System | Print QR request, remove review, staff sign-in |
| Library Core System | On-site Staff | QR code labels, reported reviews |
| Library Core System | Email Service | OTP email to send: the reader's email address and the code (first OTP and every new OTP) |
| Email Service | Library Core System | Send result: accepted or failed |
| Email Service | Reader | Email with the OTP |

## 3. Rules the boundary sets

- **Read only from the Library Internal System.** Nothing flows back to it: the system never writes the catalogue,
  shelf codes, loans or accounts (FR-04-09, FR-04-10; [w0-scope.md](../function-list/w0-scope.md#table-3-wont-have)).
- The existing OPAC is not an external entity here: it is where readers already are, and this product adds links to
  its pages ([screen-list.md](../external-design/screen-list.md)).
- "Availability" was removed from the flows of the original (check of 23/11/2026): copy availability and borrow
  status stay on the existing OPAC and are not read by this product ([w0-scope.md](../function-list/w0-scope.md#table-3-wont-have)).
- **The OTP email goes through the Email Service.** The system does not deliver email itself: it hands each OTP
  email, first and new, to the outside Email Service, which delivers it to the reader's inbox and returns the send
  result. A failed send is handled by FR-04-16. The Email Service sends no other email; its provider is chosen in
  DBIZ3 ([ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md),
  [ADR-009](../architecture/adr/adr-009-technology-choices-deferred-to-dbiz3.md)).
- The daily sync that brings the internal data in is UC-15, started by time at 02:00: catalogue, shelf
  placement, floors and rooms, and borrow/return records. Reader and staff accounts are not synced: they are
  checked live at sign-in.

## 4. Change log

| Version | Date | Change |
|---|---|---|
| v1.1 | 03/12/2026 | Section 3 says which data comes through the daily sync and which is checked live at sign-in. |
| v1.2 | 07/12/2026 | External entity Email Service added with three flows (OTP email to send, send result, email with the OTP); "email OTP" removed from the Library Core System → Reader flow; section 3 rule on the OTP email ([ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md)). |
| v1.3 | 07/12/2026 | Layout only: longer arrows so that flow labels no longer overlap; no entity or flow changed. |
