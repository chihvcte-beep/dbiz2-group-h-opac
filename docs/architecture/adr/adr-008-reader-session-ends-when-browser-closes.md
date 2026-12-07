# ADR-008: End the reader session when the browser closes

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 03/12/2026 |

## Context

Readers sign in with their library card number and an email OTP ([FR-04-01](../../function-list/w1-function-list.md#fr-04-01)). No document said how long a reader session lasts, and no reader screen has a «Đăng xuất» button. Readers also use shared computers in the library, where a reader who does not close the browser leaves the next person signed in. An idle time-out or a reader sign-out button was considered for that case.

## Decision

A reader session ends when the reader closes the browser. There is no reader sign-out button and no idle time-out, also on the shared computers in the library. The staff session is not changed by this ADR: it follows [ADR-003](adr-003-staff-session-ends-on-sign-out.md).

The architecture mapping is in [architecture.md](../architecture.md), §6 (Authentication state).

## Consequences

The reader screens have no «Đăng xuất» and the architecture adds no inactivity expiry for readers. On a shared computer the next person may find the previous reader still signed in until the browser is closed; the product accepts this risk and adds no protection for it. If the server no longer accepts a reader session while a page is open, the next protected action asks the reader to sign in again ([ui-conventions.md](../../external-design/ui/ui-conventions.md)). How the session is stored and ended technically is a DBIZ3 choice and is not selected here.
