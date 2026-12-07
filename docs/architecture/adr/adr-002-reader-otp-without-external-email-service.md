# ADR-002: Send reader OTP without a separate external email service

| Field | Value |
|---|---|
| Status | Superseded by [ADR-007](adr-007-email-service-sends-reader-otp.md) |
| Date | 26/11/2026 |

## Context

Reader sign-in uses a one-time password (OTP) sent to the reader's registered email address. The Context Diagram and AD-UC-11 show the OTP email going to the Reader without a separate external email-service participant. The architecture must preserve this agreed system boundary while avoiding an unsupported choice of email-delivery technology.

## Decision

Do not include a separate external email service as a system participant. Keep the Context Diagram and AD-UC-11 unchanged: the Library Core System sends the OTP to the Reader's email inbox.

**Decision sources:** accepted by Chi on 28/11/2026; superseded by [ADR-007](adr-007-email-service-sends-reader-otp.md) on 07/12/2026, as [architecture.md](../architecture.md) §4 lists it. The underlying boundary decision: no outside email service and no separate lane. The corresponding architecture mapping is in [architecture.md](../architecture.md), §§3 and 6; the OTP flow is covered by [FR-04-04](../../function-list/w1-function-list.md#fr-04-04).

The technical email-delivery mechanism is not decided by this ADR. It remains an implementation choice, made at the start of DBIZ3; no email provider, SMTP server or delivery technology is selected here.

## Consequences

The system boundary and diagrams do not depend on a separately modelled external email-service component. The reader sign-in flow must handle code-send failure as required by [FR-04-16](../../function-list/w1-function-list.md#fr-04-16). The implementation team must resolve the delivery mechanism separately without changing the recorded system-boundary decision.
