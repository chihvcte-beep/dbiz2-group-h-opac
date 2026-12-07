# Sequence Diagram: SD-UC-11 Register and sign in (library card with email OTP)

| Field | Value |
|---|---|
| SD ID | SD-UC-11 |
| Use case | UC-11 Register and sign in (library card with email OTP) |
| Feature | F-04 Platform, Access & Operations |
| Primary actor | Reader |
| Participants | Reader · Web App · Backend · Library Internal System · Email Service |
| Trigger | The reader submits their library card number, directly or from the "Sign in (UC-11)" step of another use case |
| Preconditions | The reader holds a library card. Whether the card can be used is checked in the flow (FR-04-22). |
| FRs covered | FR-04-01, FR-04-04, FR-04-12, FR-04-16, FR-04-17, FR-04-19, FR-04-22, FR-04-24, FR-04-25 |
| Activity diagram | [AD-UC-11](../activity/ad-uc-11.md) |
| Version / status | v2.9 · Reviewed |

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
  participant LIS as Library Internal System<br/>(reader accounts)
  participant ES as Email Service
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
        Note over R,B: Reader's choice (AD-UC-11 d7): enter another card number (the loop repeats), or «Huỷ», which stops here: no session, and the calling use case takes its [Huỷ] exit
      end
    end
  end
  Note over B,LIS: Card found and usable
  alt 5 OTPs already generated for this card within 60 minutes (AD-UC-11 d9)
    B-->>W: Refuse a new OTP, the last OTP stays valid (FR-04-25)
    W-->>R: Show the code entry with MSG-21 (FR-04-25)
  else Fewer than 5 OTPs within 60 minutes
  B->>B: Generate a 6-digit OTP, 5 minutes, single use (FR-04-04)
  B->>ES: Send the OTP email to the email declared on the card (FR-04-04)
  ES-->>B: Return the send result, accepted or failed (FR-04-16)
  alt OTP email could not be sent
    B-->>W: Return that the code could not be sent (FR-04-16)
    W-->>R: Display that the code could not be sent (FR-04-16)
  else OTP email sent
    ES-)R: Deliver the email with the OTP to the reader's inbox (FR-04-04)
    B-->>W: Return that the OTP was sent (FR-04-04)
    W-->>R: Show the OTP entry with the masked email address (FR-04-04)
  end
  end
  opt An OTP is active: the one sent now, or the last one kept after MSG-21 (AD-UC-11 m2, d6)
    rect rgba(120, 160, 220, 0.12)
      Note over R,B: Reader's choice on the code screen (AD-UC-11 d6): enter the code (below), request a new OTP (last blue section),<br/>or «Huỷ», which stops here: no session is started, the OTP stays unused and expires, and the calling use case takes its [Huỷ] exit:<br/>the reader is back on the starting screen with what was entered there kept, and the sign-in prompt opens again only when the reader repeats the action (FR-04-24)
    end
    R->>W: Enter the OTP code (FR-04-01)
    W->>B: Verify the card number and OTP (FR-04-04)
    alt OTP expired or already used (checked first, not counted as an incorrect attempt)
      B-->>W: Reject the sign-in (FR-04-01)
      W-->>R: Show an error message (FR-04-01)
    else OTP still active, code correct
      B->>B: Start a signed-in session (FR-04-01)
      B->>B: Write audit entry (actor, action, time) (FR-04-12)
      B-->>W: Return the signed-in session (FR-04-01)
      W-->>R: Return to the starting screen and continue the pending action (FR-04-24)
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
    Note over R,ES: Reader's choice at any time on the code screen (AD-UC-11 d6), or after a failed send or a rejected OTP (d5 [Yes]). After a failed send or a rejected OTP the reader may also not ask (d5 [No]), which ends the sign-in without a session
    R->>W: Request a new OTP (FR-04-04)
    W->>B: Request a new OTP (FR-04-04)
    alt 5 OTPs already generated for this card within 60 minutes (AD-UC-11 d9)
      B-->>W: Refuse a new OTP, the last OTP stays valid (FR-04-25)
      W-->>R: Show MSG-21, the reader may still enter the last code (FR-04-25)
    else Fewer than 5 OTPs within 60 minutes
    B->>B: Invalidate the previous OTP and generate a new one (FR-04-04)
    B->>ES: Send the email with the new OTP to the email declared on the card (FR-04-04)
    ES-->>B: Return the send result, accepted or failed (FR-04-16)
    alt New OTP email could not be sent
      B-->>W: Return that the code could not be sent (FR-04-16)
      W-->>R: Display that the code could not be sent, the reader may request a new OTP again (FR-04-16)
    else New OTP email sent
      ES-)R: Deliver the email with the new OTP to the reader's inbox (FR-04-04)
      B-->>W: Return that the new OTP was sent (FR-04-04)
      W-->>R: Show the OTP entry again, back to entering the code (FR-04-04)
    end
    end
  end
```

## 2. Changes from the original diagram

- The image had no FR labels. Every step now cites one FR.
- Added a failed OTP email (FR-04-16), the 5-attempt limit (FR-04-17, FR-04-19) and a new OTP (FR-04-04).
- The full email is shown (replaced in v2.7: the email is masked). The pending action continues after sign-in.
- v2.1 (23/11/2026): the incorrect-code message and the attempts left are two steps, as `s9` and `s13` in AD-UC-11 v1.3.
- v2.2 (23/11/2026): a new OTP can be requested at any time on the code screen (AD-UC-11 v1.4).
- v2.3 (03/12/2026): a card that is expired, locked or has no declared email is rejected before an OTP is made; every card rejection shows MSG-17 (FR-04-22; AD-UC-11 v1.6).
- v2.4 (06/12/2026): after a card rejection the reader may enter another card number or leave with «Huỷ»; the
  card-number steps are drawn as a loop, as `d7` and the merge `m0` in AD-UC-11 v1.5.
- v2.5 (06/12/2026): the Backend checks first whether the OTP is expired or already used, and that attempt is not
  counted as an incorrect one; only an OTP that is still active is compared with the code. The `alt` now starts with
  that branch, so its conditions no longer overlap (`d3` in AD-UC-11 v1.7).
- v2.6 (07/12/2026): the Email Service is a participant ([ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md)):
  the Backend sends it each OTP email, it returns the send result, and it delivers the email to the reader's inbox
  (`s4`, `e1`, `d2`, `e2` in AD-UC-11 v1.8). A new OTP now shows its send result too: a failed re-send displays that
  the code could not be sent and the reader may ask again (`d2 [No]`, `d5`); a successful one goes back to entering the
  code. The reader's choice on the code screen (`d6`) now shows «Huỷ», which ends the sign-in without a session.
- v2.7 (07/12/2026): every OTP request, the first and every new one, first checks the limit of 5 OTPs per card
  within 60 minutes (FR-04-25; `d9`, `s15` in AD-UC-11 v1.9): over the limit no OTP is made, the last one stays
  valid and MSG-21 is shown. The OTP entry shows the email masked (BR-01).
- v2.8 (07/12/2026): the return to the starting screen, after sign-in or after «Huỷ», cites FR-04-24 (BR-04), as
  AD-UC-11 does.
- v2.9 (07/12/2026): entering the code is drawn once, in an `opt` after the OTP request, so the reader who sees
  MSG-21 can still enter the last code that stays valid (`s15` → `m2` → `d6` in AD-UC-11). The bullet "The full
  email is shown" is marked as replaced by v2.7. The note on the reader's choice after a card rejection spans
  Reader to Backend, so its text is no longer cut off on the left.
