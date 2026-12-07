# Sequence Diagram: SD-UC-15 Sync data from the library internal system

| Field | Value |
|---|---|
| SD ID | SD-UC-15 |
| Use case | UC-15 Sync data from the library internal system |
| Feature | F-04 Platform, Access & Operations |
| Primary actor | None: started by time (daily sync time) |
| Participants | Backend · Library Internal System · Book database · Reader database |
| Trigger | Time event: the daily sync time is reached (02:00) |
| Preconditions | The connection to the Library Internal System is set up. The digital floor plan exists (FR-01-04). |
| FRs covered | FR-01-05, FR-04-09, FR-04-10, FR-04-11, FR-04-12 |
| Activity diagram | [AD-UC-15](../activity/ad-uc-15.md) |
| Version / status | v1.3 · Reviewed |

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
  participant B as Backend<br/>(scheduled job)
  participant LIS as Library Internal System<br/>(catalogue, placement, loans)
  participant BDB as Book database<br/>(catalogue, shelf placement,<br/>floors and rooms)
  participant RDB as Reader database<br/>(loan records)
  rect rgba(150, 150, 150, 0.14)
    Note over B,RDB: Automatic: the daily sync time is reached (02:00). No person takes part.
    loop Until the run succeeds or 3 retries are used (FR-04-11)
      B->>LIS: Request the catalogue, shelf codes, floors and rooms (FR-04-09)
      LIS-->>B: Return the data, or an error (FR-04-09)
      alt Data returned
        opt Only if the Could FR-04-10 is built
          B->>LIS: Request the loan records of library card accounts (FR-04-10)
          LIS-->>B: Return the loan records, or an error (FR-04-10)
        end
        alt Every request answered without error
          B->>BDB: Import the catalogue, shelf codes, floors and rooms (FR-04-09)
          B->>BDB: Update the catalogue status (missing books out, returning books back in), keeping history, reviews, saved entries and QR codes (FR-04-09)
          opt Only if the Could FR-04-10 is built
            B->>RDB: Import the loan records (FR-04-10)
          end
          B->>B: Report room codes that do not match the floor plan (FR-01-05)
          B->>B: Write audit entry for the sync run (FR-04-12)
        else The loan records returned an error
          B->>B: Keep the last successful data and log the error (FR-04-11)
        end
      else Error
        B->>B: Keep the last successful data and log the error (FR-04-11)
      end
    end
  end
  Note over B,RDB: After a successful run, QR codes for new physical books (SD-UC-10) start by themselves, and history entries from new loans (SD-UC-07) start only if FR-04-10 is built
```

## 2. Changes from the original diagram

- New diagram for UC-15, which gives the daily sync its own use case.
- Nothing is written back to the Library Internal System (W0 Table 4).
- v1.1 (03/12/2026): both requests run first and the import starts only when both have answered without error, as in AD-UC-15 v1.1; books missing from the import are marked "no longer in the catalogue" (AD-UC-15 v1.2 `s8`).
- v1.2 (03/12/2026): a withdrawn book that is back in the import is in the catalogue again with its old QR code (AD-UC-15 v1.3).
- v1.3 (07/12/2026): the loan-record request, the loan import and the history entries from loans are marked as
  done only if the Could FR-04-10 is built, as AD-UC-15 v1.4 and v1.5; without it a run requests and imports the
  catalogue, shelf codes, floors and rooms only.
