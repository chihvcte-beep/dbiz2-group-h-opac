# Sequence Diagram: SD-UC-11 Register and sign in (library card with email OTP)

| Field | Value |
|---|---|
| SD ID | SD-UC-11 |
| Use case | UC-11 Register and sign in (library card with email OTP) |
| Feature | F-04 Platform, Access & Operations |
| Primary actor | Reader |
| Participants | Reader · Web App · Backend · Library Internal System |
| Trigger | The reader submits their library card number, directly or from the "Sign in (UC-11)" step of another use case |
| Preconditions | The reader holds a library card. Whether the card can be used is checked in the flow (FR-04-22, D79). |
| FRs covered | FR-04-01, FR-04-04, FR-04-12, FR-04-16, FR-04-17, FR-04-19, FR-04-22 |
| Activity diagram | [AD-UC-11](../activity/ad-uc-11.md) |
| Redrawn from | `Library Sign-In OTP Pipeline-2026-10-12-035036.pdf` |
| Version / status | v2.5 · Draft |

## 1. Diagram

Blue sections are choices of the actor, grey sections run automatically, and `alt` / `opt` are system
conditions. Reading rules: [use-case-diagram.md#5-sequence-diagrams](use-case-diagram.md#53-drawing-rules).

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
  participant LIS as Library Internal System<br/>(reader accounts)
  loop Each card number the reader enters, until one is found and usable (AD-UC-11 m0, d7)
    R->>W: Enter the library card number (FR-04-01)
    W->>B: Request an OTP for the library card (FR-04-01)
    B->>LIS: Look up the card number, its validity and email (FR-04-01)
    LIS-->>B: Return the card holder, validity and email, or not found (FR-04-01)
    opt Card rejected
      alt Card not found
        B-->>W: Reject the sign-in (FR-04-01)
        W-->>R: Show MSG-17 (FR-04-01)
      else Card expired, locked or without an email
        B-->>W: Reject the sign-in without an OTP (FR-04-22)
        W-->>R: Show MSG-17, the same message as card not found (FR-04-22)
      end
      rect rgba(120, 160, 220, 0.12)
        Note over R,W: Reader's choice (AD-UC-11 d7): enter another card number (the loop repeats), or «Huỷ», which stops here: no session, and the calling use case takes its [Huỷ] exit (D64, D69)
      end
    end
  end
  Note over B,LIS: Card found and usable
  B->>B: Generate a 6-digit OTP, 5 minutes, single use (FR-04-04)
  alt OTP email could not be sent
    B-->>W: Return that the code could not be sent (FR-04-16)
    W-->>R: Display that the code could not be sent (FR-04-16)
  else OTP email sent
    B-)R: Email the OTP to the email declared on the card (FR-04-04)
    B-->>W: Return that the OTP was sent (FR-04-04)
    W-->>R: Show the OTP entry with the full email address (FR-04-04)
    R->>W: Enter the OTP code (FR-04-01)
    W->>B: Verify the card number and OTP (FR-04-04)
    alt OTP expired or already used (checked first; not counted as an incorrect attempt, D116)
      B-->>W: Reject the sign-in (FR-04-01)
      W-->>R: Show an error message (FR-04-01)
    else OTP still active, code correct
      B->>B: Start a signed-in session (FR-04-01)
      B->>B: Write audit entry (actor, action, time) (FR-04-12)
      B-->>W: Return the signed-in session (FR-04-01)
      W-->>R: Show signed-in state and continue the pending action (FR-04-01)
    else OTP still active, code incorrect, fewer than 5 attempts
      B-->>W: Return incorrect code and attempts left (FR-04-17)
      W-->>R: Display that the code is incorrect, the reader may enter it again (FR-04-17)
      W-->>R: Display the number of attempts left (FR-04-19)
    else OTP still active, code incorrect, 5th attempt
      B->>B: Invalidate the OTP (FR-04-17)
      B-->>W: Reject the sign-in (FR-04-17)
      W-->>R: Show an error message (FR-04-17)
    end
  end
  rect rgba(120, 160, 220, 0.12)
    Note over R,B: Reader's choice at any time on the code screen (AD-UC-11 d6), or after a failed send or a rejected OTP (d5), then back to entering the code
    R->>W: Request a new OTP (FR-04-04)
    W->>B: Request a new OTP (FR-04-04)
    B->>B: Invalidate the previous OTP and generate a new one (FR-04-04)
    B-)R: Email the new OTP (FR-04-04)
  end
```

## 2. Changes from the original diagram

- The image had no FR labels. Every step now cites one FR.
- Added a failed OTP email (FR-04-16), the 5-attempt limit (FR-04-17, FR-04-19) and a new OTP (FR-04-04).
- The full email is shown (D2). The pending action continues after sign-in (D1).
- v2.1 (23/11/2026): the incorrect-code message and the attempts left are two steps, as `s9` and `s13` in AD-UC-11 v1.3.
- v2.2 (23/11/2026): a new OTP can be requested at any time on the code screen (AD-UC-11 v1.4).
- v2.3 (03/12/2026): a card that is expired, locked or has no declared email is rejected before an OTP is made; every card rejection shows MSG-17 (FR-04-22; D79, D82; AD-UC-11 v1.6).
- v2.4 (06/12/2026): after a card rejection the reader may enter another card number or leave with «Huỷ»; the
  card-number steps are drawn as a loop, as `d7` and the merge `m0` in AD-UC-11 v1.5 (D69).
- v2.5 (06/12/2026): the Backend checks first whether the OTP is expired or already used, and that attempt is not
  counted as an incorrect one; only an OTP that is still active is compared with the code. The `alt` now starts with
  that branch, so its conditions no longer overlap (D116; `d3` in AD-UC-11 v1.7).
