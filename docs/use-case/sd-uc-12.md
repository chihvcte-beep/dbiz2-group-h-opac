# Sequence Diagram: SD-UC-12 Save physical books to a personal list for finding them later in the library, and remove them from the list

| Field | Value |
|---|---|
| SD ID | SD-UC-12 |
| Use case | UC-12 Save physical books to a personal list for finding them later in the library, and remove them from the list |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Primary actor | Reader |
| Participants | Reader · Web App · Backend · Reader database · Book database |
| Trigger | The reader asks for a saved-books action: save a physical book, or open the saved books list |
| Preconditions | The reader may not be signed in yet: the flow checks the session (FR-04-08) and calls Sign in (UC-11). |
| FRs covered | FR-01-07, FR-03-06, FR-03-07, FR-03-08, FR-03-24, FR-03-25, FR-03-26, FR-04-08 |
| Activity diagram | [AD-UC-12](../activity/ad-uc-12.md) |
| Version / status | v2.7 · Reviewed |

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
  participant RDB as Reader database<br/>(saved list)
  participant BDB as Book database<br/>(catalogue, placement,<br/>synced daily - FR-04-09)
  rect rgba(120, 160, 220, 0.12)
    Note over R,W: Reader's choice, one of two (AD-UC-12 d2)
    R->>W: Save: ask to save a physical book to the saved books list (FR-03-06)
    R->>W: View: open the saved books list (FR-03-07)
  end
  W->>B: Send the chosen action (FR-04-08)
  B->>B: Check the reader's session (FR-04-08)
  opt No valid session
    B-->>W: Deny the request (FR-04-08)
    W-->>R: Ask "Sign in to continue?" (FR-04-08)
    Note over R,B: ref Sign in (UC-11), see SD-UC-11 (FR-04-01). «Để sau» or «Huỷ» in UC-11 stops here (AD-UC-12 d1 [No], c1 [Huỷ]). After sign-in the action already chosen continues, the reader does not choose again.
  end
  alt Requested action: save a physical book
    B->>RDB: Check whether the book is already saved (FR-03-24)
    RDB-->>B: Return the result (FR-03-24)
    alt Book already saved
      B-->>W: Return already saved (FR-03-24)
      W-->>R: Display that the book is already saved (FR-03-24)
    else Book not saved yet
      B->>RDB: Store the book in the reader's saved list (FR-03-06)
      RDB-->>B: Confirm (FR-03-06)
      B-->>W: Confirm (FR-03-06)
      W-->>R: Show the book as saved (FR-03-06)
    end
  else Requested action: view the saved list
    loop Each pass reads the list again, until it is empty or the reader leaves it (AD-UC-12 m2, d6)
      B->>RDB: Read saved books (FR-03-07)
      RDB-->>B: Return saved books (FR-03-07)
      alt List is empty
        B-->>W: Return an empty list (FR-03-25)
        W-->>R: Display that no books have been saved yet (FR-03-25)
        Note over R,B: The loop ends here, also when the last saved book has just been removed (AD-UC-12 d4 [Yes])
      else List has books
        B->>BDB: Read the shelf location of each saved book (FR-03-07)
        BDB-->>B: Return shelf locations, and which books are no longer in the catalogue (FR-03-07)
        B-->>W: Return saved books with shelf locations (FR-03-07)
        W-->>R: Display saved books with shelf locations (FR-03-07)
        opt A book still in the catalogue has a missing or inconsistent shelf location (AD-UC-12 d5)
          W-->>R: Show location unavailable and direct the reader to staff (FR-01-07)
        end
        opt A saved book is no longer in the catalogue
          W-->>R: Show MSG-18 on that book, with only «Bỏ khỏi danh sách» (FR-03-26)
        end
        rect rgba(120, 160, 220, 0.12)
          Note over R,B: Reader's choice: remove a saved book (AD-UC-12 d6 [Yes]), which starts the next pass, or leave the list (d6 [No]), which ends the loop
          R->>W: Ask to remove a book from the saved books list «Bỏ khỏi danh sách» (FR-03-08)
          W->>B: Remove the book from the saved list (FR-03-08)
          B->>RDB: Delete the book from the saved list (FR-03-08)
          RDB-->>B: Confirm, also when the book was no longer in the list (FR-03-08)
          Note over R,B: If the answer is lost, «Thử lại» sends the same removal again. A book no longer in the list counts as removed: the Toast is shown and the next pass reads the list again (FR-03-08). Network errors (FR-04-20) are not drawn, as in every other diagram.
        end
      end
    end
  end
```

## 2. Changes from the original diagram

- Added the session check, already saved (FR-03-24), empty list (FR-03-25) and missing shelf location (FR-01-07).
- Removing a book is a reader's choice, so it is a marked section instead of `opt`.
- v2.1 (23/11/2026): the reader chooses the action before the session check, so it continues by itself after sign-in (AD-UC-12 v1.2).
- v2.2 (23/11/2026): the first step "Request a saved-books action" is removed, as in AD-UC-12 v1.3.
- v2.3 (03/12/2026): a saved book that is no longer in the catalogue shows MSG-18 and can only be removed (FR-03-26, AD-UC-12 v1.5).
- v2.4 (06/12/2026): the reader messages for saving and removing a book use the business wording of AD-UC-12 v1.6 `r2`, `r4`.
- v2.5 (07/12/2026): after a removal the list is read again and can turn into the empty state: reading the list,
  the empty-list `alt` and the removal are inside a `loop`, as `s8` → `m2` → `s4` → `d4` in AD-UC-12. The two
  messages that returned and displayed "the refreshed list" are replaced by the next pass, which reads and displays
  the list with current shelf locations. The sign-in note names both exits, «Để sau» and «Huỷ» in UC-11.
- v2.6 (07/12/2026): the missing-shelf-location `opt` looks only at books still in the catalogue, as `d5` in
  AD-UC-12: a book no longer in the catalogue shows MSG-18 only, never MSG-06 as well.
- v2.7 (07/12/2026): a removal sent again after a lost answer finds the book no longer in the list and counts as done
  (FR-03-08): the Toast is shown and the list is read again. Network errors themselves are not drawn.
