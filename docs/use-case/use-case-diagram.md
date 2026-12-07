# Use Cases: Group H Library Core System

Who uses the system for what, and the full list of use cases with links to their activity and sequence diagrams.

| Field | Value |
|---|---|
| Version | v1.10 · 07/12/2026 |
| Status | Reviewed |
| Changes from the original diagram | Applied the changes agreed on 23/11/2026 (check of 23/11/2026): UC-15 added, started by time; On-site Staff no longer linked to UC-11 (staff sign in with their internal account, FR-04-07); relation UC-14 → UC-06 removed; UC-04 and UC-14 now extend UC-05. UC-14 is named as in W0 Table 1. |

## 1. Diagram

Rounded boxes are use cases, grouped by area as in the original. Dotted arrows are `include` and `extend`
relations; an `extend` arrow points from the optional use case to the one it extends. The Email Service is a
secondary actor: UC-11 uses it to send the OTP email; it starts no use case.

```mermaid
flowchart LR
  R(("Reader"))
  S(("On-site<br/>Staff"))
  T(("Time<br/>(daily)"))
  E(("Email<br/>Service"))

  subgraph SYS["Library Core System"]
    direction TB
    subgraph G1["Book access"]
      UC03(["UC-03 Filter books by access format<br/>(online, physical or both)"])
    end
    subgraph G2["Book reviews"]
      UC05(["UC-05 View book reviews"])
      UC04(["UC-04 Write, edit and delete<br/>own book reviews"])
      UC14(["UC-14 Report a review<br/>that violates rules"])
    end
    subgraph G3["QR code book information"]
      UC06(["UC-06 Access book information<br/>and reviews via QR code"])
    end
    subgraph G4["Library map and shelf location"]
      UC01(["UC-01 View book shelf location<br/>(shelf, floor and room)"])
      UC02(["UC-02 Browse interactive<br/>digital library map"])
    end
    subgraph G5["Personal list"]
      UC12(["UC-12 Save physical books<br/>to personal list"])
    end
    subgraph G6["AI book search and recommendation"]
      UC08(["UC-08 AI conversational<br/>book search"])
      UC09(["UC-09 Automatic personalised<br/>book recommendations"])
    end
    subgraph G7["Reading history and preferences"]
      UC07(["UC-07 Update and view personal<br/>reading history and preferences"])
    end
    subgraph G8["Account"]
      UC11(["UC-11 Register and sign in"])
    end
    subgraph G9["Staff functions"]
      UC10(["UC-10 Print QR code labels"])
      UC13(["UC-13 Remove violating reviews"])
    end
    subgraph G10["Operations"]
      UC15(["UC-15 Sync data from the<br/>library internal system"])
    end
  end

  R --- UC03 & UC05 & UC04 & UC14 & UC06
  R --- UC01 & UC02 & UC12 & UC08 & UC09 & UC07 & UC11
  S --- UC10 & UC13
  T --- UC15
  UC11 --- E

  UC06 -.->|include| UC05
  UC04 -.->|extend| UC06
  UC04 -.->|extend| UC05
  UC14 -.->|extend| UC05
  UC04 & UC07 & UC08 & UC09 & UC12 & UC14 -.->|include| UC11
```

## 2. Actors

| Actor | Who | Signs in with |
|---|---|---|
| Reader | Anyone using the library's OPAC. Some use cases need a library card. | Library card number and a one-time code sent to the card's email (UC-11) |
| On-site Staff | Library staff in the reading rooms | Their internal library account (FR-04-07), not UC-11 |
| Time | The daily schedule that starts the sync; the data comes from the Library Internal System | Not a person |
| Email Service | Secondary actor of UC-11: the outside service that delivers the sign-in OTP, and every new OTP, to the reader's inbox and returns the send result ([ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md)); provider chosen in DBIZ3 | Not a person; does not sign in |

## 3. Use case inventory (W0 Table 1)

Priority is the effective priority of the use case's main FR in [w1-function-list.md](../function-list/w1-function-list.md).

| Use case | Name | Primary actor | Feature | Sign-in required | Priority | Activity diagram | Sequence diagram |
|---|---|---|---|---|---|---|---|
| UC-01 | View book shelf location | Reader | F-01 | No | Must | [ad-uc-01.md](../activity/ad-uc-01.md) | [sd-uc-01.md](sd-uc-01.md) |
| UC-02 | Browse interactive digital library map | Reader | F-01 | No | Must | [ad-uc-02.md](../activity/ad-uc-02.md) | [sd-uc-02.md](sd-uc-02.md) |
| UC-03 | Filter books by access format (online, physical or both) | Reader | F-03 | No | Should | [ad-uc-03.md](../activity/ad-uc-03.md) | [sd-uc-03.md](sd-uc-03.md) |
| UC-04 | Write, edit and delete own book reviews | Reader | F-02 | Yes | Must | [ad-uc-04.md](../activity/ad-uc-04.md) | [sd-uc-04.md](sd-uc-04.md) |
| UC-05 | View book reviews | Reader | F-02 | No | Must | [ad-uc-05.md](../activity/ad-uc-05.md) | [sd-uc-05.md](sd-uc-05.md) |
| UC-06 | Access book information and reviews via QR code (physical books; reviews via UC-04) | Reader | F-02 | No | Must | [ad-uc-06.md](../activity/ad-uc-06.md) | [sd-uc-06.md](sd-uc-06.md) |
| UC-07 | Update and view personal reading history and preferences | Reader | F-03 | Yes | Could | [ad-uc-07.md](../activity/ad-uc-07.md) | [sd-uc-07.md](sd-uc-07.md) |
| UC-08 | AI-based conversational book search | Reader | F-03 | Yes | Could | [ad-uc-08.md](../activity/ad-uc-08.md) | [sd-uc-08.md](sd-uc-08.md) |
| UC-09 | Automatic personalised book recommendations | Reader | F-03 | Yes | Could | [ad-uc-09.md](../activity/ad-uc-09.md) | [sd-uc-09.md](sd-uc-09.md) |
| UC-10 | Print QR code labels for physical books (QR codes are generated automatically) | On-site Staff | F-02 | Staff login | Must | [ad-uc-10.md](../activity/ad-uc-10.md) | [sd-uc-10.md](sd-uc-10.md) |
| UC-11 | Register and sign in (library card with email OTP) | Reader | F-04 | No | Must | [ad-uc-11.md](../activity/ad-uc-11.md) | [sd-uc-11.md](sd-uc-11.md) |
| UC-12 | Save physical books to a personal list for finding them later in the library, and remove them from the list | Reader | F-03 | Yes | Should | [ad-uc-12.md](../activity/ad-uc-12.md) | [sd-uc-12.md](sd-uc-12.md) |
| UC-13 | Remove reviews that violate rules | On-site Staff | F-02 | Staff login | Should | [ad-uc-13.md](../activity/ad-uc-13.md) | [sd-uc-13.md](sd-uc-13.md) |
| UC-14 | Report a review that violates rules | Reader | F-02 | Yes | Should | [ad-uc-14.md](../activity/ad-uc-14.md) | [sd-uc-14.md](sd-uc-14.md) |
| UC-15 | Sync data from the library internal system | Time (daily sync); data from the Library Internal System | F-04 | No (no person) | Must | [ad-uc-15.md](../activity/ad-uc-15.md) | [sd-uc-15.md](sd-uc-15.md) |

Indexes: [activity-index.md](../activity/activity-index.md) · [use-case-diagram.md#5-sequence-diagrams](use-case-diagram.md#5-sequence-diagrams).

## 4. Relations

| Relation | Meaning |
|---|---|
| UC-06 include UC-05 | The QR landing page always shows the book's reviews. |
| UC-04 extend UC-06 | From the QR page a signed-in reader may write, edit or delete own review. |
| UC-04 extend UC-05 | From a book's reviews (S-F02-01) a signed-in reader may write, edit or delete own review (AD-UC-05 `c2`–`c4`). |
| UC-14 extend UC-05 | From a book's reviews (S-F02-01) a signed-in reader may report another reader's review. Not on the QR page: S-F02-02 omits Report ([screen-spec-s-f02-02.md](../external-design/screens/specs/screen-spec-s-f02-02.md) SR-001), so the original UC-14 → UC-06 arrow was removed. |
| UC-04, UC-07, UC-08, UC-09, UC-12, UC-14 include UC-11 | Each needs a signed-in reader; without a session it calls Sign in (UC-11) and continues afterwards. «Huỷ» on the sign-in screens ends the call without a session. Drawn as the call `c1` in each activity diagram. |

## 5. Sequence diagrams

One sequence diagram per use case, 15 in total. Each file pairs with the activity diagram of the same
number: `sd-uc-xx.md` and `ad-uc-xx.md`.

| Field | Value |
|---|---|
| Version | v2.11 · 07/12/2026 |
| Sources | The 10 original diagrams of 12/10/2026 · [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx) W0, W1 · AD-UC-01 … AD-UC-15 |
| Status | Reviewed |

### 5.1 Diagrams

| Sequence diagram | Use case | Name | Messages | FRs |
|---|---|---|---|---|
| [SD-UC-01](sd-uc-01.md) | UC-01 | View book shelf location | 19 | 6 |
| [SD-UC-02](sd-uc-02.md) | UC-02 | Browse interactive digital library map | 22 | 5 |
| [SD-UC-03](sd-uc-03.md) | UC-03 | Filter books by access format (online, physical or both) | 22 | 4 |
| [SD-UC-04](sd-uc-04.md) | UC-04 | Write, edit and delete own book reviews | 47 | 7 |
| [SD-UC-05](sd-uc-05.md) | UC-05 | View book reviews | 18 | 3 |
| [SD-UC-06](sd-uc-06.md) | UC-06 | Access book information and reviews via QR code (physical books; reviews via UC-04) | 19 | 5 |
| [SD-UC-07](sd-uc-07.md) | UC-07 | Update and view personal reading history and preferences | 32 | 7 |
| [SD-UC-08](sd-uc-08.md) | UC-08 | AI-based conversational book search | 30 | 7 |
| [SD-UC-09](sd-uc-09.md) | UC-09 | Automatic personalised book recommendations | 21 | 5 |
| [SD-UC-10](sd-uc-10.md) | UC-10 | Print QR code labels for physical books (QR codes are generated automatically) | 85 | 12 |
| [SD-UC-11](sd-uc-11.md) | UC-11 | Register and sign in (library card with email OTP) | 44 | 9 |
| [SD-UC-12](sd-uc-12.md) | UC-12 | Save physical books to a personal list for finding them later in the library, and remove them from the list | 28 | 8 |
| [SD-UC-13](sd-uc-13.md) | UC-13 | Remove reviews that violate rules | 46 | 10 |
| [SD-UC-14](sd-uc-14.md) | UC-14 | Report a review that violates rules | 21 | 4 |
| [SD-UC-15](sd-uc-15.md) | UC-15 | Sync data from the library internal system | 11 | 5 |

[FR-04-13](../function-list/w1-function-list.md#fr-04-13) and [FR-04-14](../function-list/w1-function-list.md#fr-04-14)
have no sequence diagram on purpose: they belong to no use case and are the project team's own deployment and
automated tests, with no actor and no message between participants. They are traced to
[architecture.md](../architecture/architecture.md) section 7, as in the [activity index](../activity/activity-index.md#use-cases).

### 5.2 Drawing rules

- **File name:** `sd-uc-xx.md`, where `xx` is the use case number. One use case has one diagram.
- **Participant names:** Reader, On-site Staff, Web App, Backend, AI Service, Reader database, Book database,
  Library Internal System and Email Service, spelled the same in every file.
- **Message label:** the text, then exactly one FR at the end, for example `Save the review (FR-02-01)`.
- **`alt` / `opt`:** only for system or interaction conditions.
- **Blue section:** a choice of the actor, which is a decision in the activity diagram of the same number.
- **Grey section:** a flow started automatically, by a daily sync or by another use case.
- **Preconditions:** work done before the use case runs, such as the digital floor plan (FR-01-04), is written in
  the Preconditions row and in a note, never as a message, as in the activity diagrams.
- **`ref` note:** a call to another use case, drawn once in that use case's own file. The sign-in step is
  "Sign in (UC-11)".
- **FR-04-20 (network or loading error):** applies to every call between Web App and Backend, so it is stated here
  and not repeated in each diagram. Exception: where the activity diagram gives it its own branch, the sequence
  diagram draws it too (SD-UC-08, MSG-20).
- **Staff session ended elsewhere:** applies to every staff request: it changes nothing and the staff sign-in
  opens. It is stated here and not repeated in each diagram.
- **FR-02-23, FR-04-21 and the new FR-02-08 text:** decided on 22/11/2026 and added to W1 on 23/11/2026.

### 5.3 Verification log

| Check | Result | Date |
|---|---|---|
| All 14 diagrams render (Mermaid 12.3.0, Chrome) | Pass | 23/11/2026 |
| Every message carries exactly one FR, at the end of its label | Pass | 23/11/2026 |
| Every FR cited exists in W1 | Pass | 23/11/2026 |
| Every FR a use case owns in its activity diagram appears in its sequence diagram | Pass | 23/11/2026 |
| v2.1: SD-UC-03, 04, 05, 06, 08, 10, 11, 12 match the activity diagrams of 23/11/2026; all 14 render (Mermaid 12.3.0, Chrome) and every message carries one FR | Pass | 23/11/2026 |
| v2.2: SD-UC-10 and SD-UC-14 match AD-UC-10 v1.7 and AD-UC-14 v1.4; every message carries one FR (script); all 14 render (Mermaid 12.3.0, Chrome) | Pass | 23/11/2026 |
| v2.3: SD-UC-01, 08, 09, 10, 11, 12, 13 updated and SD-UC-15 added; counts measured by script; all 15 render (Mermaid 12.3.0, Chrome) | Pass | 23/11/2026 |
| v2.4: SD-UC-01, 07, 08, 11 match AD-UC-01 v1.3, AD-UC-07 v1.4, AD-UC-08 v1.5, AD-UC-11 v1.6; SD-UC-02 keeps FR-01-04 as a precondition, as AD-UC-02; message and FR counts of all 15 measured by script (messages = arrows; FRs = distinct FRs at the end of message labels, equal to each file's "FRs covered" row) | Pass | 06/12/2026 |
| Group review | Done | 07/12/2026 |
| v2.5: SD-UC-11 has the participant Email Service and matches AD-UC-11 v1.8 (send result of the first and of a new OTP, «Huỷ» on the code screen); its messages and FRs counted by script (40 messages, 7 FRs), every message carries one FR at the end of its label; renders (Mermaid 11.17.2, headless Chrome) | Pass | 07/12/2026 |
| v2.6: SD-UC-07, 09, 12, 13 match AD-UC-07, AD-UC-09, AD-UC-12, AD-UC-13 (loop around the two choices of SD-UC-07; return to the session check in SD-UC-09; the list read again with its empty branch after a removal in SD-UC-12 and before each next review in SD-UC-13); SD-UC-10 and SD-UC-14 notes match AD-UC-10 v1.11 and AD-UC-14 v1.7; the sign-in note of SD-UC-04, 07, 08, 09, 12, 14 names «Để sau» and «Huỷ» in UC-11; messages and FRs of the changed files counted by script (SD-UC-12 now 28 messages, the others unchanged), every message carries one FR at the end of its label; all changed diagrams render (Mermaid 11.17.2, headless Chrome) | Pass | 07/12/2026 |
| v2.7: SD-UC-11 matches AD-UC-11 v1.9 (OTP limit `d9`, `s15`, FR-04-25, before the first and every new OTP; masked email); 44 messages and 8 FRs counted by script, every message carries one FR at the end of its label | Pass | 07/12/2026 |
| v2.8: SD-UC-11 cites FR-04-24 for the return to the starting screen after sign-in and after «Huỷ», as AD-UC-11 does; 44 messages and 9 FRs counted by script; renders (Mermaid 11, headless Chrome) | Pass | 07/12/2026 |
| v2.10: SD-UC-08, 09 and 15 match AD-UC-08 v1.9, AD-UC-09 v1.6 and AD-UC-15 v1.5; messages and FRs counted by script (SD-UC-08 24 and 7, SD-UC-09 21 and 5, SD-UC-15 11 and 5), every message carries one FR at the end of its label; the three diagrams render (Mermaid 11, headless Chrome) | Pass | 07/12/2026 |
| v2.11: SD-UC-08 and SD-UC-09 match AD-UC-08 v1.10 (a resend that finds its message being answered waits and does not ask the AI Service again) and AD-UC-09 v1.7 (a book is opened only when the list holds one); messages and FRs counted by script (SD-UC-08 30 and 7, SD-UC-09 21 and 5), every message carries one FR at the end of its label; both diagrams render (Mermaid 11, headless Chromium) | Pass | 07/12/2026 |

## 6. Change log

| Version | Date | Change |
|---|---|---|
| v1.1 | 03/12/2026 | The six include relations to UC-11 drawn and listed, as every activity diagram already cites them; group G1 renamed "Book access" (availability is not in scope). |
| v1.2 | 06/12/2026 | Section 5 (sequence index, now part of this file) v2.4: SD-UC-01, 02, 07, 08, 11 caught up with the activity diagrams; message and FR counts of every sequence diagram corrected (SD-UC-02, 04, 07, 08, 10, 11, 12, 13, 15 had changed). |
| v1.3 | 07/12/2026 | Secondary actor Email Service added and linked to UC-11, with its row in the actor table ([ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md)); section 5 v2.5: Email Service added to the participant names, SD-UC-11 now has 40 messages. |
| v1.4 | 07/12/2026 | Section 5 v2.6: SD-UC-04, 07, 08, 09, 10, 12, 13 and 14 caught up with their activity diagrams (see the verification log); SD-UC-12 now has 28 messages. |
| v1.5 | 07/12/2026 | The separator row of the use case table has eight cells, so the table renders; the decision rows name who decided. |
| v1.6 | 07/12/2026 | Inventory priorities follow [W4](../function-list/w4-priorities.md#decisions) of 07/12/2026: UC-07 Could, UC-13 and UC-14 Should. Section 5 v2.7: SD-UC-11 has the OTP limit (FR-04-25), now 44 messages and 8 FRs. |
| v1.7 | 07/12/2026 | Section 5 v2.8: SD-UC-11 cites FR-04-24, now 44 messages and 9 FRs. |
| v1.8 | 07/12/2026 | Section 5 v2.9: states that FR-04-13 and FR-04-14 have no sequence diagram on purpose (no use case, no actor). |
| v1.9 | 07/12/2026 | Section 5 v2.10: SD-UC-08 (blank question, send ID on «Thử lại», now 24 messages), SD-UC-09 (empty list, now 21 messages) and SD-UC-15 (loan steps only if FR-04-10 is built) match AD-UC-08 v1.9, AD-UC-09 v1.6 and AD-UC-15 v1.5. |
| v1.10 | 07/12/2026 | Section 5 v2.11: SD-UC-08 (a resend while the message is being answered, now 30 messages) and SD-UC-09 (book opened only from a list that holds one) match AD-UC-08 v1.10 and AD-UC-09 v1.7. |

## 7. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | "Register" is in the name of UC-11, but online registration and account linking (FR-04-02, FR-04-03, FR-04-05, FR-04-06) are Won't. Rename UC-11 to "Sign in with library card and email OTP"? | No. The name "Register and sign in (library card with email OTP)" is kept. Decided by Chi. | 04/11/2026 | [ad-uc-11.md](../activity/ad-uc-11.md) |
| DEC-02 | Several original sequence diagrams told two use cases (UC-01 + UC-02, UC-05 + UC-04, UC-06 + UC-04, UC-07 + UC-09, UC-14 + UC-13). May one sequence diagram cover two use cases? | No: one sequence diagram per use case. The combined diagrams were split into SD-UC-01 … SD-UC-14 on 23/11/2026. Decided by Chi. | 04/11/2026; 23/11/2026 | Section 5 (SD-UC-01 … SD-UC-15) |
| DEC-03 | The original sequence diagrams used `opt` / `alt` for a reader's choice (map link, edit or delete own review, view history or set preferences). How is an actor's choice drawn? | An actor's choice is a decision in the activity diagram and a marked section in the sequence diagram; `alt` / `opt` are kept only for system or interaction conditions, such as an API error. Decided by Chi. | 04/11/2026; 23/11/2026 | Section 5 (SD-UC-01 … SD-UC-15); [ad-uc-02.md](../activity/ad-uc-02.md) `d4`; [ad-uc-04.md](../activity/ad-uc-04.md) `d2`; [ad-uc-07.md](../activity/ad-uc-07.md) `d2` |
