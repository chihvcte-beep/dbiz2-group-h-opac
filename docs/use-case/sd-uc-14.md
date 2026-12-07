# Sequence Diagram: SD-UC-14 Report a review that violates rules

| Field | Value |
|---|---|
| SD ID | SD-UC-14 |
| Use case | UC-14 Report a review that violates rules |
| Feature | F-02 Reviews & QR |
| Primary actor | Reader |
| Participants | Reader · Web App · Backend · Reader database |
| Trigger | The reader asks to report a review (usually from UC-05) |
| Preconditions | The review is on public display. The reader may not be signed in yet: the flow checks the session (FR-04-08) and calls Sign in (UC-11). |
| FRs covered | FR-02-09, FR-02-21, FR-02-24, FR-04-08 |
| Activity diagram | [AD-UC-14](../activity/ad-uc-14.md) |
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
  participant RDB as Reader database<br/>(reviews, reports)
  R->>W: Ask to report a review (FR-02-09)
  W->>B: Send the request (FR-04-08)
  B->>B: Check the reader's session (FR-04-08)
  opt No valid session
    B-->>W: Deny the request (FR-04-08)
    W-->>R: Ask "Sign in to continue?" (FR-04-08)
    Note over R,B: ref Sign in (UC-11), see SD-UC-11 (FR-04-01). «Để sau» or «Huỷ» in UC-11 stops here (AD-UC-14 d1 [No], c1 [Huỷ]). After sign-in the session is checked again and the pending action continues.
  end
  B->>RDB: Read who wrote the review (FR-02-24)
  RDB-->>B: Return the author (FR-02-24)
  alt The reader wrote this review
    B-->>W: Reject the report (FR-02-24)
    W-->>R: Display that a reader cannot report their own review (FR-02-24)
  else Another reader's review
    B-->>W: Confirm the session is valid (FR-04-08)
    W-->>R: Ask to confirm the report (FR-02-09)
    Note over R,B: Reader's choice (AD-UC-14 d4): confirm, or «Huỷ» (r3), which stops here and nothing is saved
    R->>W: Submit the report for the selected review (FR-02-09)
    W->>B: Report the review (FR-02-09)
    B->>RDB: Check whether this reader reported it since its last edit (FR-02-21)
    RDB-->>B: Return the result (FR-02-21)
    alt Already reported by this reader, and not edited since
      B-->>W: Return already reported (FR-02-21)
      W-->>R: Display that the review has already been reported (FR-02-21)
    else Not reported yet, or edited since the last report
      B->>RDB: Save the report against the review (FR-02-09)
      RDB-->>B: Confirm (FR-02-09)
      B-->>W: Confirm (FR-02-09)
      W-->>R: Show report received (FR-02-09)
    end
  end
```

Release 1 ([W4](../function-list/w4-priorities.md) effective priorities): FR-02-09 is Should, FR-02-21 and FR-02-24 are
Could. Until FR-02-24 is built, messages 6 to 9 (who wrote the review, and the rejection) are not sent and the
flow goes on with the `else` branch. Until FR-02-21 is built, the duplicate check and its `alt` are not run and
the report is saved at once. The release-1 path is the one named in [AD-UC-14](../activity/ad-uc-14.md) reading notes.

## 2. Changes from the original diagram

- Split from the combined UC-14 + UC-13 image. Staff handling is now in SD-UC-13.
- Added the session check, the confirmation step and the duplicate report rule (FR-02-21).
- v2.1 (23/11/2026): a reader cannot report their own review, also when the report was requested before sign-in (FR-02-24, AD-UC-14 v1.4).
- v2.2 (03/12/2026): a reader may report a review again after its author has edited it (FR-02-21, AD-UC-14 v1.5).
- v2.3 (06/12/2026): the first message uses the business wording of AD-UC-14 v1.6 `r1` ("Ask to report a review").
- v2.4 (07/12/2026): the confirmation note names the reader's decision `d4` and the «Huỷ» action `r3` of AD-UC-14
- v2.5 (07/12/2026): a note says which steps run in release 1, while FR-02-21 and FR-02-24 (Could) are not built (AD-UC-14 v1.9).
  v1.7; the sign-in note names both exits, «Để sau» and «Huỷ» in UC-11. No message changed.
