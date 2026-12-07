# ADR-012: Synced data is up to 24 hours old while the sync succeeds, older after a failed sync

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 07/12/2026 |

## Context

[ADR-011](adr-011-synced-data-up-to-24-hours-old.md) accepts synced data up to 24 hours old. Its context names the failed run that keeps the last successful data ([FR-04-11](../../function-list/w1-function-list.md#fr-04-11)), but its decision does not say what the 24 hours mean in that case. The sync runs once a day at 02:00 ([ADR-006](adr-006-read-only-library-integration-and-daily-sync.md), [FR-04-09](../../function-list/w1-function-list.md#fr-04-09)). If a run fails and its retries fail too, the last successful data stays until the next successful run, at the earliest the next night, so it is then more than 24 hours old. Read as a hard limit, ADR-011 would need a behaviour for data past 24 hours that no FR and no screen describes.

## Decision

The 24 hours are the age of synced data (catalogue and shelf locations) while the daily sync succeeds; they are not a hard limit. After a failed run, readers see the last successful data until the next successful run, however old it is by then. Nothing is hidden or flagged when the data passes 24 hours, and reader screens still show no "updated at" time.

This ADR supersedes [ADR-011](adr-011-synced-data-up-to-24-hours-old.md). Decided by Chi on 07/12/2026.

## Consequences

- No new FR, screen element or message is introduced; the criteria of [FR-04-09](../../function-list/w1-function-list.md#fr-04-09) and [FR-04-11](../../function-list/w1-function-list.md#fr-04-11) do not change.
- During a failure that lasts more than one day, a book moved to another shelf keeps showing its old shelf location, and readers are not told how old the data is.
- A failed run is written to the audit log ([FR-04-11](../../function-list/w1-function-list.md#fr-04-11)); there is no automatic alert in release 1, so how long stale data stays depends on the team noticing the failure ([architecture.md](../architecture.md) §7).
- [architecture.md](../architecture.md) §4 lists this ADR and marks ADR-011 superseded; §7.1 states the rule.
