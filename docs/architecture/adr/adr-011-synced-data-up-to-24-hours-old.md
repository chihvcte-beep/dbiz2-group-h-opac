# ADR-011: Accept synced data up to 24 hours old

| Field | Value |
|---|---|
| Status | Superseded by [ADR-012](adr-012-synced-data-age-after-failed-sync.md) |
| Date | 06/12/2026 |

## Context

Catalogue, shelf placement, floors and rooms, and loan records come from the Library Internal System through the daily sync at 02:00 ([ADR-006](adr-006-read-only-library-integration-and-daily-sync.md), [FR-04-09](../../function-list/w1-function-list.md#fr-04-09), [FR-04-10](../../function-list/w1-function-list.md#fr-04-10)). Between two runs, or after a failed run that keeps the last successful data ([FR-04-11](../../function-list/w1-function-list.md#fr-04-11)), the data shown to readers can be older than the internal system. [architecture.md](../architecture.md) §7.1 asked how old it may be and whether reader screens say when it was updated.

## Decision

Synced data (catalogue and shelf locations) may be up to 24 hours old. Reader screens show no "updated at" time.

## Consequences

No real-time sync, no on-demand refresh and no new screen element is introduced. A book moved to another shelf during the day shows its old shelf location until the next successful sync; readers are not told how old the data is.
