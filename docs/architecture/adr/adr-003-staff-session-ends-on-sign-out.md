# ADR-003: End staff sessions only on explicit sign-out

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-11-26 |

## Context

On-site Staff use protected staff screens to print QR labels and moderate reported reviews. The session rule must be consistent across staff screens and the sign-in/sign-out flow.

## Decision

A staff session has no inactivity time-out. It remains valid until the staff member explicitly chooses «Đăng xuất», which ends the session and opens the staff sign-in screen.

The staff account and role are checked again in the Library Internal System each time the staff page opens and before each staff action. If the account or the staff role has been withdrawn, the action is not done, the session ends and the staff sign-in screen opens. If the internal system does not answer, the action is not done and the session is kept. This check is not a time-out ([decision-index.md, D84](../../project/decision-index.md#group-decisions-03122026); [FR-04-23](../../function-list/w1-function-list.md#fr-04-23)).

**Decision sources:** [decision-index.md, D7](../../project/decision-index.md#group-decisions-22112026); [FR-04-21](../../function-list/w1-function-list.md#fr-04-21). The architecture mapping is in [architecture.md](../architecture.md), §§1, 3.1 and 7.

## Consequences

The architecture must not add automatic staff-session expiry based on inactivity. Staff screens must check that the session is still valid before performing protected actions. If the session has already ended elsewhere, the next staff action follows D36 ([decision-index.md](../../project/decision-index.md#group-decisions-22112026)) and returns to the staff sign-in screen; this check is not a time-out. The same applies when the role check of D84 finds that the staff role has been withdrawn. Session storage and revocation implementation remain technical choices and are not specified by this ADR.
