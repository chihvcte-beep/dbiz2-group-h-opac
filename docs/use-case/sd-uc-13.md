# Sequence Diagram: SD-UC-13 Remove reviews that violate rules

| Field | Value |
|---|---|
| SD ID | SD-UC-13 |
| Use case | UC-13 Remove reviews that violate rules |
| Feature | F-02 Reviews & QR |
| Primary actor | On-site Staff |
| Participants | On-site Staff · Web App · Backend · Reader database · Library Internal System |
| Trigger | On-site Staff open the staff page to handle the reported reviews |
| Preconditions | Staff have an internal library account (FR-04-07). Readers have reported reviews through UC-14. |
| FRs covered | FR-02-10, FR-02-14, FR-02-19, FR-02-20, FR-04-07, FR-04-08, FR-04-12, FR-04-18, FR-04-21, FR-04-23 |
| Activity diagram | [AD-UC-13](../activity/ad-uc-13.md) |
| Version / status | v2.6 · Reviewed |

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
  actor S as On-site Staff
  participant W as Web App<br/>(Staff page)
  participant B as Backend<br/>(API)
  participant RDB as Reader database<br/>(reviews, reports)
  participant LIS as Library Internal System<br/>(staff accounts)
  S->>W: Open the staff page (FR-04-08)
  W->>B: Check the staff session and role (FR-04-08)
  B->>LIS: Check the staff account and role again (FR-04-23)
  alt The internal system answers
    LIS-->>B: Return the account and role (FR-04-23)
  else The internal system does not answer
    B-->>W: Keep the staff session and do not do the action (FR-04-23)
    W-->>S: Show MSG-04 with «Thử lại» (FR-04-23)
    Note over S,B: The flow stops here, staff try again from the same screen
  end
  opt No valid staff session, or the staff role is gone
    B->>B: End the staff session if there is one (FR-04-23)
    B-->>W: Deny the request (FR-04-08)
    W-->>S: Show the staff sign-in (FR-04-08)
    loop Until sign-in succeeds or staff stop trying
      S->>W: Sign in with the internal library account (FR-04-07)
      W->>B: Submit the credentials (FR-04-07)
      B->>LIS: Verify the account and the staff role (FR-04-07)
      LIS-->>B: Return the verification result (FR-04-07)
      alt Valid account with the staff role
        B->>B: Start a staff session (FR-04-07)
        B->>B: Write audit entry (actor, action, time) (FR-04-12)
        B-->>W: Open the staff page (FR-04-07)
      else Wrong account or no staff role
        B-->>W: Reject the sign-in (FR-04-18)
        W-->>S: Show an error message (FR-04-18)
      end
    end
  end
  Note over S,LIS: The same role check runs again before every staff action, and a withdrawn role ends the session (FR-04-23)
  S->>W: Open the reported reviews (FR-02-14)
  loop Each pass reads the list again, until it is empty or staff stop (AD-UC-13 m1, d5)
    W->>B: Get reported reviews (FR-02-14)
    B->>RDB: Read reported reviews (FR-02-14)
    RDB-->>B: Return reported reviews with current text, report count and edited mark (FR-02-14)
    alt No reported reviews
      B-->>W: Return an empty list (FR-02-19)
      W-->>S: Display that no reported reviews are waiting (FR-02-19)
      Note over S,B: The loop ends here, also when the last reported review has just been handled (AD-UC-13 d2 [No])
    else Reported reviews exist
      B-->>W: Return reported reviews (FR-02-14)
      W-->>S: Display the reported-reviews list, «Đã sửa» on edited reviews (FR-02-14)
      S->>W: Select a reported review (FR-02-10)
      rect rgba(120, 160, 220, 0.12)
        Note over S,B: Staff judgement: the review violates the rules (AD-UC-13 d3)
        S->>W: Ask to remove the review (FR-02-10)
        W-->>S: Ask to confirm the removal (FR-02-10)
        Note over S,B: Not confirming (AD-UC-13 d4) stops this removal and nothing changes
        S->>W: Confirm the removal (FR-02-10)
        W->>B: Remove the review (FR-02-10)
        B->>RDB: Remove the review from public display (FR-02-10)
        RDB-->>B: Confirm (FR-02-10)
        B->>B: Write audit entry (actor, action, time) (FR-04-12)
        B-->>W: Confirm (FR-02-10)
        W-->>S: Show review removed (FR-02-10)
      end
      rect rgba(120, 160, 220, 0.12)
        Note over S,B: Staff judgement: the review follows the rules (AD-UC-13 d3)
        S->>W: Dismiss the report (FR-02-20)
        W->>B: Dismiss the report (FR-02-20)
        B->>RDB: Keep the review public, take it off the reported list (FR-02-20)
        RDB-->>B: Confirm (FR-02-20)
        B-->>W: Confirm (FR-02-20)
        W-->>S: Show that the review stays public and is off the list (FR-02-20)
      end
      Note over S,B: Staff choice (AD-UC-13 d5): handle another reported review, which starts the next pass, or stop
    end
  end
  rect rgba(120, 160, 220, 0.12)
    Note over S,B: Staff choice, available on every staff screen
    S->>W: Ask to end the staff session «Đăng xuất» (FR-04-21)
    W->>B: Close the staff session (FR-04-21)
    B-->>W: Confirm the session is closed (FR-04-21)
    W-->>S: Show the staff sign-in (FR-04-21)
  end
```

## 2. Changes from the original diagram

- Split from the combined UC-14 + UC-13 image. Reporting is now in SD-UC-14.
- Opening the reported list now cites FR-02-14 instead of FR-02-10.
- Added staff sign-in with its audit entry (FR-04-07, FR-04-12), the empty list (FR-02-19), dismissing a report (FR-02-20) and sign-out (FR-04-21).
- v2.1 (23/11/2026): staff handle one reported review after another (`loop`, AD-UC-13 d5).
- v2.2 (03/12/2026): the list shows the current text and «Đã sửa» for a review edited after it was reported (AD-UC-13 v1.6).
- v2.3 (03/12/2026): the staff role is checked again in the internal system on every opening and before every staff action, and a withdrawn role ends the session (FR-04-23, AD-UC-13 v1.7).
- v2.4 (03/12/2026): when the internal system does not answer the role check, the session is kept, the action is not done and MSG-04 shows (FR-04-23; AD-UC-13 v1.8 `s13`).
- v2.5 (06/12/2026): the staff messages for removing a review and signing out use the business wording of AD-UC-13 v1.9 `a4`, `a6`.
- v2.6 (07/12/2026): reading the reported reviews and the empty-list check are inside the `loop`, so each next
  review starts by reading the list again, and the empty state shows when the last review has been handled
  (`m1`, `s2`, `d2` in AD-UC-13). After a dismissal the Web App shows the result; the next pass shows the list.
