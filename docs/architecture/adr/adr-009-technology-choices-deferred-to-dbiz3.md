# ADR-009: Defer the technology choices to the start of DBIZ3

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 06/12/2026 |

## Context

The design package of DBIZ2 describes what the product does, its screens and its logical architecture ([architecture.md](../architecture.md)). It does not depend on any implementation technology, and [architecture.md](../architecture.md) §8 leaves the implementation choices open. The team and its AI coding agent build the product in DBIZ3, when the hosting conditions of the library and the team's skills are known.

## Decision

The technology is chosen at the start of DBIZ3, not in this design package. The choices left open are:

1. the programming language and framework;
2. the database product;
3. the hosting, with the test and deploy tool of [FR-04-13](../../function-list/w1-function-list.md#fr-04-13) and [FR-04-14](../../function-list/w1-function-list.md#fr-04-14);
4. the AI model of the chatbot and the recommendations;
5. which email delivery provider sends the reader OTP;
6. how data is read from the Library Internal System (for example an export, a file or an interface), within the read-only rule of [ADR-006](adr-006-read-only-library-integration-and-daily-sync.md).

Each choice is recorded as a new ADR at the start of DBIZ3. DBIZ3 agents must not pick any of these on their own.

## Consequences

No document of the design package names a language, framework, database, host, AI model or email provider, and none may be inferred from the diagrams. An agent that needs one of these choices asks the team and waits for the ADR that records it. Until then, the logical architecture, the FRs and the screens stay valid whatever is chosen.
