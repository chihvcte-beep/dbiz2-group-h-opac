# ADR-007: Send the reader OTP through an outside Email Service

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 07/12/2026 |

## Context

Reader sign-in uses a one-time password (OTP) sent to the email declared on the library card ([FR-04-01](../../function-list/w1-function-list.md#fr-04-01), [FR-04-04](../../function-list/w1-function-list.md#fr-04-04)). [ADR-002](adr-002-reader-otp-without-external-email-service.md) kept the delivery of that email inside the system boundary: the Context Diagram and AD-UC-11 showed the OTP going straight from the Library Core System to the Reader, with no outside email service.

The product does not deliver email itself; the email reaches the reader's inbox through an outside service. Leaving that service out hides a dependency the product cannot work without, hides where a failed send comes from ([FR-04-16](../../function-list/w1-function-list.md#fr-04-16)), and leaves the diagrams without the participant that delivers the code.

## Decision

An outside **Email Service** is an external entity of the Library Core System. The product hands each OTP email (the reader's email address and the code) to the Email Service, for the first OTP and for every new OTP the reader requests. The Email Service delivers the email to the reader's inbox and returns the send result, accepted or failed, to the product. A failed send is handled as [FR-04-16](../../function-list/w1-function-list.md#fr-04-16) requires.

The Email Service sends the OTP emails only; the product sends no other email. Which provider is the Email Service is not decided here: it is chosen at the start of DBIZ3 ([ADR-009](adr-009-technology-choices-deferred-to-dbiz3.md)).

This ADR supersedes [ADR-002](adr-002-reader-otp-without-external-email-service.md). Decided by Chi on 07/12/2026.

## Consequences

- The [Context Diagram](../../context/context-diagram.md) shows the Email Service and its flows; the Library Core System no longer sends the OTP email straight to the Reader.
- The [Use Case Diagram](../../use-case/use-case-diagram.md) links the Email Service to UC-11 as a secondary actor.
- [AD-UC-11](../../activity/ad-uc-11.md) has an Email Service lane, and the failed-send branch starts from its send result; [SD-UC-11](../../use-case/sd-uc-11.md) has an Email Service participant.
- [architecture.md](../architecture.md) lists the Email Service as an outside system in its physical design and its table of outside systems.
- The FR criteria do not change: the product still emails the OTP (FR-04-04) and handles a failed send (FR-04-16); the integration work item `FR-04-04-INT` connects the Email Service.
- The provider, and how the product connects to it, stay open until DBIZ3 ([ADR-009](adr-009-technology-choices-deferred-to-dbiz3.md)). If the Email Service is unavailable, no reader can sign in; the product shows that the code could not be sent and lets the reader request a new OTP.
