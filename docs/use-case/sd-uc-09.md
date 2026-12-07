# Sequence Diagram: SD-UC-09 Automatic personalised book recommendations

| Field | Value |
|---|---|
| SD ID | SD-UC-09 |
| Use case | UC-09 Automatic personalised book recommendations |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Primary actor | Reader |
| Participants | Reader · Web App · Backend · AI Service · Reader database · Book database |
| Trigger | The reader opens the recommendations section |
| Preconditions | The reader may not be signed in yet: the flow checks the session and shows a sign-in prompt (FR-03-21). |
| FRs covered | FR-03-11, FR-03-19, FR-03-20, FR-03-21, FR-04-08 |
| Activity diagram | [AD-UC-09](../activity/ad-uc-09.md) |
| Version / status | v2.5 · Reviewed |

## 1. Diagram

Blue sections are choices of the actor, grey sections run automatically, and `alt` / `opt` are system
conditions. Reading rules: [use-case-diagram.md#5-sequence-diagrams](use-case-diagram.md#52-drawing-rules).

```mermaid
---
config:
  sequence:
    actorMargin: 110
---
sequenceDiagram
  autonumber
  actor R as Reader
  participant W as Web App<br/>(User Interface)
  participant B as Backend<br/>(API)
  participant AI as AI Service<br/>(inside Library Core System)
  participant RDB as Reader database<br/>(history, preferences, chatbot, synced loans)
  participant BDB as Book database<br/>(catalogue, QR scan counts)
  R->>W: Open the recommendations section (FR-03-11)
  W->>B: Request personalised recommendations (FR-03-11)
  B->>B: Check the reader's session (FR-04-08)
  opt No valid session
    B-->>W: Deny the request (FR-03-21)
    W-->>R: Show that recommendations require a library card account (FR-03-21)
    Note over R,B: ref Sign in (UC-11), see SD-UC-11 (FR-04-01). «Để sau» or «Huỷ» in UC-11 stops here (AD-UC-09 d1 [No], c1 [Huỷ]). After sign-in the request starts again from the session check (message 3, AD-UC-09 m0).
  end
  B->>RDB: Retrieve history, preferences and chatbot conversations (FR-03-11)
  RDB-->>B: Return the reader data (FR-03-11)
  alt No reader data
    B->>BDB: Read popular books still in the catalogue by QR scan count (FR-03-19)
    BDB-->>B: Return popular books (FR-03-19)
    B-->>W: Return popular books and a preferences prompt (FR-03-19)
    W-->>R: Prompt the reader to set reading preferences (FR-03-19)
  else Reader data exists
    B->>AI: Send the reader context (FR-03-11)
    AI->>BDB: Find books still in the catalogue matching the context (FR-03-11)
    BDB-->>AI: Return candidate books and metadata (FR-03-11)
    AI->>AI: Compute recommendation scores (FR-03-11)
    AI-->>B: Return ranked recommendations (FR-03-11)
    opt Fewer than three matching titles
      B->>RDB: Find the most borrowed books of the same subjects in the last 30 days, still in the catalogue (FR-03-20)
      RDB-->>B: Return trending books (FR-03-20)
    end
    B-->>W: Return the recommended books (FR-03-11)
  end
  alt The list holds at least one book
    W-->>R: Display the recommended book list (FR-03-11)
  else No personalised, trending or popular book was found
    W-->>R: Display that no book can be recommended yet (FR-03-11)
  end
  Note over R,B: When the list holds a book: ref Open a physical book (UC-01, SD-UC-01) or open an online book on the OPAC. In every case: set preferences (UC-07, SD-UC-07).<br/>After UC-07 the request starts again from the session check (message 3, AD-UC-09 c3 to m0) and the list is built again with the new preferences
```

## 2. Changes from the original diagram

- Split from the combined UC-07 + UC-09 image.
- Added the sign-in prompt (FR-03-21), popular books when there is no reader data (FR-03-19) and the top-up (FR-03-20).
- v2.1 (23/11/2026): a recommended online book opens on the OPAC (AD-UC-09 v1.3).
- v2.2 (03/12/2026): every list holds only books still in the catalogue (AD-UC-09 v1.4).
- v2.3 (07/12/2026): the sign-in note names both exits, «Để sau» and «Huỷ» in UC-11, and says that after sign-in,
  and after returning from preferences (UC-07), the request starts again from the session check, as the merge `m0`
  in AD-UC-09.
- v2.4 (07/12/2026): the top-up adds the trending books that exist, so a list can hold fewer than three books;
  a list with no book shows that no book can be recommended yet, as `d5`, `s6` in AD-UC-09 v1.6.
- v2.5 (07/12/2026): a book is opened only when the list holds one; after "no book can be recommended yet" the
  reader can only set preferences, as the guards of `d4` in AD-UC-09 v1.7.
