# ADR-010: Link to the existing OPAC without integrating with it

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 28/11/2026 |

## Context

The product is an add-on to the existing OPAC of the National Library of Vietnam. Readers already search and read there, and the existing OPAC opens and downloads online books. This product builds no viewer and no download of its own ([W0 Table 3](../../function-list/w0-scope.md#table-3-wont-have)), yet [FR-03-02](../../function-list/w1-function-list.md#fr-03-02) and [FR-03-13](../../function-list/w1-function-list.md#fr-03-13) need to know when a reader chooses an online book. The architecture had to say whether the OPAC is an external system that the product exchanges data with.

## Decision

The existing OPAC is not an external system of this product. The product exchanges no data with it:

- readers enter the product from links on existing OPAC pages, and leave to the OPAC to read or download online books;
- the product records the reader's click on an online book in its own results itself ([FR-03-02](../../function-list/w1-function-list.md#fr-03-02), [FR-03-13](../../function-list/w1-function-list.md#fr-03-13)); what the reader does on the OPAC afterwards is not tracked;
- all data comes from the Library Internal System, the only external system the product reads ([ADR-006](adr-006-read-only-library-integration-and-daily-sync.md)).

The architecture draws the OPAC as "existing OPAC pages, links only" ([architecture.md](../architecture.md) §3 and §6), matching [context-diagram.md](../../context/context-diagram.md#3-rules-the-boundary-sets).

## Consequences

No interface, data feed or account link to the OPAC is designed or built. FR-03-02 and FR-03-13 stay in scope, because the product records the selection itself rather than the reading. Changes to the OPAC pages (the new links) are made by the library.
