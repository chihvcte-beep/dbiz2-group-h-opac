# Activity Diagram: AD-UC-11 Register and sign in (library card with email OTP)

| Field | Value |
|---|---|
| AD ID | AD-UC-11 |
| Use case | UC-11 Register and sign in (library card with email OTP) |
| Feature | F-04 Platform, Access & Operations |
| Primary actor | Reader |
| Lanes | Reader · Library Core System · Library Internal System · Email Service |
| Inputs (L3-L5) | Context Diagram (Reader flows "Library card info", "OTP code"; Library Internal System flow "Reader accounts"; Email Service flows "OTP email to send", "Send result", "Email with the OTP") · [ADR-007](../architecture/adr/adr-007-email-service-sends-reader-otp.md) · Use Case Diagram (UC-11, included by UC-04, UC-07, UC-08, UC-09, UC-12, UC-14) · Sequence: [SD-UC-11](../use-case/sd-uc-11.md) · W0 Table 3 (online accounts and Google sign-in cut), Table 4 (Reader accounts, EIF) · W1 rows FR-04-01, FR-04-04, FR-04-12, FR-04-16, FR-04-17, FR-04-19, FR-04-22, FR-04-25 |
| Trigger | The reader submits their library card number, directly or from the "Sign in (UC-11)" step of another use case |
| Preconditions | The reader holds a library card. Whether the card can be used (not expired, not locked, email declared) is checked in the flow (FR-04-22). |
| Success end state | A signed-in session has started for the reader, and an audit entry with actor, action and time is written. |
| Failure end state | No session: the reader chooses «Huỷ» on S-F00-01 or S-F00-02; or the card number is not found, or the card is expired, locked or has no declared email, and the reader does not try another; or the OTP is expired or already used; or 5 incorrect attempts were made; or the OTP email could not be sent; and the reader does not ask for a new OTP. |
| FRs covered | FR-04-01, FR-04-04, FR-04-12, FR-04-16, FR-04-17, FR-04-19, FR-04-22, FR-04-25 |
| Business rules applied | An OTP expires after 5 minutes and works only once (FR-04-04). A new OTP cancels the previous one (FR-04-04). At most 5 OTPs are generated for one card within 60 minutes; a sixth request makes none and the last OTP stays valid (FR-04-25). An OTP that is expired or already used is rejected before the code is compared, and that attempt is not counted as an incorrect one. After an incorrect code the reader sees how many attempts are left (FR-04-19). After 5 incorrect attempts the OTP is cancelled (FR-04-17). Every card rejection shows the same message MSG-17, which never says whether the card exists (FR-04-22). Every sign-in writes an audit entry (FR-04-01, FR-04-12). Reader accounts are read, never written (W0 Table 4). |
| Version / status | v1.11 · Reviewed |
| Author | Hà |

## 1. Diagram

Notation follows the DBIZ2 activity profile and the GeeksforGeeks notation sheet the team uses.
Rendered with `swimlane-beta`, which needs Mermaid 11.16 or later.

```mermaid
---
config:
  theme: base
  themeVariables:
    primaryColor: "#d5e8d4"
    primaryBorderColor: "#333333"
    lineColor: "#000000"
    clusterBkg: "#ffffff"
    clusterBorder: "#333333"
---
swimlane-beta TB
  subgraph RDR["Reader"]
    start@{ shape: sm-circ }
    m0{" "}
    r1("Submit the library card number (FR-04-01)")
    d7{"Try another card number?"}
    stop4@{ shape: fr-circ }
    m2{" "}
    d6{"Enter the code or request a new OTP?"}
    r2("Submit the OTP received by email (FR-04-01)")
    d5{"Request a new OTP?"}
    m4{" "}
    r3("Request a new OTP (FR-04-04)")
    stop3@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    s1("Request the reader account for the card number (FR-04-01)")
    d1{"Is the card number found?"}
    s2("Reject the sign-in and display MSG-17 (FR-04-01)")
    d8{"Can the card be used?<br/>(not expired or locked, email declared)"}
    s14("Reject the sign-in without an OTP<br/>and display MSG-17 (FR-04-22)")
    m5{" "}
    m1{" "}
    d9{"Fewer than 5 OTPs for this card<br/>in the last 60 minutes?"}
    s15("Generate no OTP, keep the last OTP<br/>and display MSG-21 (FR-04-25)")
    s3("Generate an OTP that expires after 5 minutes<br/>and can be used only once (FR-04-04)")
    s4("Ask the Email Service to send the OTP<br/>to the email declared on the card (FR-04-04)")
    d2{"Was the OTP email sent?"}
    s5("Display that the code could not be sent (FR-04-16)")
    s6("Verify the submitted OTP (FR-04-04)")
    d3{"What is the OTP result?"}
    s7("Start a signed-in session for the reader (FR-04-01)")
    s8("Write an audit entry with actor, action and time (FR-04-12)")
    d4{"Fewer than 5 incorrect attempts for this OTP?"}
    s9("Display that the code is incorrect<br/>and let the reader enter it again (FR-04-17)")
    s13("Display the number of OTP attempts left (FR-04-19)")
    s10("Invalidate the OTP and reject the sign-in (FR-04-17)")
    s11("Reject the sign-in and display an error message (FR-04-01)")
    m3{" "}
    s12("Invalidate the previous OTP, if any (FR-04-04)")
    stop1@{ shape: fr-circ }
    stop2@{ shape: fr-circ }
  end
  subgraph INT["Library Internal System"]
    i1("Return the reader account for the card number (FR-04-01)")
  end
  subgraph EML["Email Service"]
    e1("Return the send result of the OTP email (FR-04-16)")
    e2("Deliver the email with the OTP<br/>to the reader's inbox (FR-04-04)")
  end

  start --> m0 --> r1 --> s1 --> i1 --> d1
  d1 -->|"[No]"| s2 --> m5
  d1 -->|"[Yes]"| d8
  d8 -->|"[No]"| s14 --> m5
  d8 -->|"[Yes]"| m1
  m5 --> d7
  d7 -->|"[Yes]"| m0
  d7 -->|"[No: Huỷ]"| stop1
  m1 --> d9
  d9 -->|"[Yes]"| s12 --> s3
  d9 -->|"[No]"| s15 --> m2
  s3 --> s4 --> e1 --> d2
  d2 -->|"[No]"| s5 --> m3
  d2 -->|"[Yes]"| e2 --> m2 --> d6
  d6 -->|"[Enter the code]"| r2 --> s6 --> d3
  d6 -->|"[Request a new OTP]"| m4
  d6 -->|"[Huỷ]"| stop4
  d3 -->|"[Expired or already used]"| s11 --> m3
  d3 -->|"[Correct, OTP still active]"| s7 --> s8 --> stop2
  d3 -->|"[Incorrect, OTP still active]"| d4
  d4 -->|"[Yes]"| s9 --> s13 --> m2
  d4 -->|"[No]"| s10 --> m3
  m3 --> d5
  d5 -->|"[Yes]"| m4
  m4 --> r3 --> m1
  d5 -->|"[No]"| stop3
```

Reading notes:

- The Library Internal System lane only returns the reader account; the platform never writes to
  it (W0 Table 4).
- Three merges keep the loops legal: `m1` re-enters OTP generation after a new OTP is requested,
  `m2` re-enters OTP entry after a wrong code, and `m3` gathers every outcome after which the reader
  may ask for a new OTP.
- v1.4: `d6` lets the reader ask for a new OTP at any time on the code screen, as «Gửi mã mới» is
  always shown on S-F00-02 (for example when the email has not arrived). `m4` gathers it with `d5 [Yes]`.
- v1.5: after a card number that is not found, `d7` lets the reader type another number (back
  through the merge `m0`) or leave with «Huỷ». «Huỷ» on S-F00-02 is `d6 [Huỷ]`. Both end without a
  session; the calling use case then takes its [Huỷ] exit.
- v1.6: a card that is found but expired, locked or without a declared email is rejected at
  `d8` before any OTP is made (`s14`, FR-04-22). Both rejections show MSG-17, so the reader cannot tell
  whether the card exists; the merge `m5` leads both to `d7`.
- v1.7: `d3` checks first whether the OTP is expired or already used; only an OTP that is still
  active is compared with the submitted code. A wrong code on an expired OTP therefore takes
  `[Expired or already used]` and is not counted as an incorrect attempt, so the three guards of `d3`
  no longer overlap.
- v1.8: the OTP email passes through the Email Service lane. `s4` asks it to send the OTP, `e1` returns
  the send result, and `d2` reads that result: [No] leads to `s5` (FR-04-16), [Yes] to `e2`, which delivers
  the email to the reader's inbox. A new OTP (`r3` → `m1`, then `s12` after `d9`) goes through `s3`, `s4`, `e1` and `d2`
  again, so a failed re-send also takes `d2 [No]` and the reader may ask for another OTP at `d5`. Every
  other branch is unchanged.
- v1.9: every OTP request, the first and every new one, passes `d9` after the merge `m1`. When 5 OTPs
  were already generated for the card within 60 minutes, `s15` generates none, keeps the last OTP and shows MSG-21;
  the reader is back at the code entry (`m2`) and may still enter the last code, ask again or leave with «Huỷ».
- v1.10: the previous OTP is invalidated (`s12`) only on `d9 [Yes]`, just before the new OTP is generated, so
  a refused sixth request leaves the last OTP valid (FR-04-25). The first request has no previous OTP, so
  `s12` does nothing then. `r3` now leads straight to the merge `m1`.
- "Register" stays in the use case name, but no registration step is left: online accounts
  (FR-04-02, FR-04-03) are Won't, and library card accounts already exist in the Library Internal
  System.

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| r1 | Action (Reader) | Submit the library card number | FR-04-01 |
| s1 | Action | Request the reader account for the card number | FR-04-01 |
| i1 | Action (Library Internal System) | Return the reader account for the card number | FR-04-01 |
| d1 | Decision | Is the card number found? | FR-04-01 |
| s2 | Action | Reject the sign-in and display MSG-17 | FR-04-01 |
| d8 | Decision | Can the card be used (not expired or locked, email declared)? | FR-04-22 |
| s14 | Action | Reject the sign-in without an OTP and display MSG-17 | FR-04-22 |
| d7 | Decision (Reader) | Try another card number? | FR-04-01 |
| d9 | Decision | Fewer than 5 OTPs for this card in the last 60 minutes? | FR-04-25 |
| s15 | Action | Generate no OTP, keep the last OTP and display MSG-21 | FR-04-25 |
| s3 | Action | Generate an OTP that expires after 5 minutes and can be used only once | FR-04-04 |
| s4 | Action | Ask the Email Service to send the OTP to the email declared on the card | FR-04-04 |
| e1 | Action (Email Service) | Return the send result of the OTP email | FR-04-16 |
| d2 | Decision | Was the OTP email sent? | FR-04-16 |
| e2 | Action (Email Service) | Deliver the email with the OTP to the reader's inbox | FR-04-04 |
| s5 | Action | Display that the code could not be sent | FR-04-16 |
| d6 | Decision (Reader) | Enter the code or request a new OTP? | FR-04-01, FR-04-04 |
| r2 | Action (Reader) | Submit the OTP received by email | FR-04-01 |
| s6 | Action | Verify the submitted OTP | FR-04-04 |
| d3 | Decision | What is the OTP result? | FR-04-01, FR-04-04, FR-04-17 |
| s7 | Action | Start a signed-in session for the reader | FR-04-01 |
| s8 | Action | Write an audit entry with actor, action and time | FR-04-12 |
| d4 | Decision | Fewer than 5 incorrect attempts for this OTP? | FR-04-17 |
| s9 | Action | Display that the code is incorrect and let the reader enter it again | FR-04-17 |
| s13 | Action | Display the number of OTP attempts left | FR-04-19 |
| s10 | Action | Invalidate the OTP and reject the sign-in | FR-04-17 |
| s11 | Action | Reject the sign-in and display an error message | FR-04-01 |
| d5 | Decision (Reader) | Request a new OTP? | FR-04-04, FR-04-16 |
| r3 | Action (Reader) | Request a new OTP | FR-04-04 |
| s12 | Action | Invalidate the previous OTP, if any (runs only on `d9 [Yes]`) | FR-04-04 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [No] | card number 9999999 is not in the Library Internal System | the reader submits it | the sign-in is rejected with MSG-17; no OTP is sent |
| d1 [Yes] → d8 [No] | card 0054321 exists but expired on 30/06/2026 (or is locked, or has no email) | the reader submits 0054321 | the sign-in is rejected with the same MSG-17 as an unknown card; no OTP is made or sent |
| d8 [Yes] | card 0012345 is valid and has an email | the reader submits 0012345 | an OTP is generated and emailed |
| d1 [No] → d7 [Yes] | 9999999 was rejected | the reader corrects it to 0012345 and submits | the card is looked up again and an OTP is sent |
| d7 [No: Huỷ] | 9999999 was rejected | the reader chooses «Huỷ» on S-F00-01 | the activity ends without a session; the reader is back on the starting screen |
| d6 [Huỷ] | an OTP was sent | the reader chooses «Huỷ» on S-F00-02 | the activity ends without a session; the OTP stays unused and expires |
| d1 [Yes] → d2 [No] | card 0012345 exists but the Email Service returns that the email could not be sent | the reader submits 0012345 | a message says the code could not be sent and offers a new OTP |
| d2 [Yes] → d3 [Correct, OTP still active] | an OTP 482913 was sent 2 minutes ago | the reader submits 482913 | a signed-in session starts and an audit entry "reader 0012345, sign-in, time" is written |
| d3 [Incorrect, OTP still active] → d4 [Yes] | the reader has made 1 incorrect attempt on an OTP sent 2 minutes ago | they submit 111111 | a message says the code is incorrect and 3 attempts are left, and the reader can enter it again |
| d4 [No] | the reader has made 4 incorrect attempts | they submit a fifth incorrect code | the OTP is cancelled and the sign-in is rejected |
| d3 [Expired or already used] | OTP 482913 was sent 6 minutes ago | the reader submits 482913 | the sign-in is rejected with an error message |
| d3 [Expired or already used], wrong code | OTP 482913 was sent 6 minutes ago and the reader has made 1 incorrect attempt | the reader submits 111111 | the sign-in is rejected with the expired-or-used message, not the incorrect-code message; the attempt is not counted |
| d6 [Request a new OTP] | the code was sent to the reader's email 2 minutes ago but has not arrived | the reader chooses «Gửi mã mới» without entering a code | the old OTP is cancelled and a new one is generated and emailed |
| d5 [Yes] | the sign-in was rejected because the OTP expired | the reader asks for a new OTP | the old OTP is cancelled and a new one is generated and emailed |
| d6 [Request a new OTP] → d2 [No] | an OTP was sent to card 0012345 two minutes ago, and the Email Service now cannot send the email | the reader asks for a new OTP | the old OTP is cancelled, a message says the code could not be sent, and the reader may ask for a new OTP again (`d5`) |
| d5 [No] | the sign-in was rejected | the reader does not ask for a new OTP | the activity ends without a session |
| d9 [No] | 5 OTPs were generated for card 0012345 between 09:00 and 09:20; the last one, sent at 09:20, is still unused | at 09:22 the reader asks for a new OTP | no OTP is generated or sent, MSG-21 is shown, and the code sent at 09:20 still signs the reader in |
| d9 [No] → d3 [Expired or already used] | 5 OTPs were generated for card 0012345 between 09:00 and 09:20; MSG-21 was shown at 09:22 | at 09:27 the reader submits the code sent at 09:20 | the sign-in is rejected with the expired-or-used message; asking for a new OTP before 10:00 shows MSG-21 again and generates none |
| d4 [No] → d9 [No] | 5 OTPs were generated for card 0012345 between 09:00 and 09:20, and the reader then made 5 incorrect attempts on the last one | at 09:25 the reader asks for a new OTP | no OTP is generated or sent and MSG-21 is shown; the cancelled OTP stays cancelled, so the reader waits until 10:00 |
| d9 [Yes] | 5 OTPs were generated for card 0012345 between 09:00 and 09:20 | at 10:05 the reader asks for a new OTP | fewer than 5 OTPs fall within the last 60 minutes, so a new OTP is generated and emailed |

## 4. Object states used

| Object | States in this diagram |
|---|---|
| OTP | Active (written by `s3`), Used (by `s7`), Expired (read by `d3`), Invalidated (by `s10`, `s12`) |
| Reader session | Signed-in (written by `s7`) |
| Audit entry | written by `s8` |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Submit the library card number (r1), Try another card number? (d7) | S-F00-01 (field kept for a new number; «Huỷ» leaves) |
| See that the card is rejected: not found (s2), or expired, locked or without an email (s14) | S-F00-01 (error state, MSG-17) |
| Enter the code or request a new OTP? (d6), Submit the OTP received by email (r2), Request a new OTP? (d5), Request a new OTP (r3) | S-F00-02 |
| See that the code could not be sent (s5), is incorrect with the attempts left (s9, s13), or that the sign-in is rejected (s10, s11) | S-F00-02 (error state) |
| See that too many codes were requested (s15) | S-F00-02 (error-7, MSG-21) |
| Signed in (s7) | Back to the screen where sign-in started (for example S-F02-01, S-F03-02) |

## 6. Open questions

None.

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders (Mermaid 12.2.0, swimlane-beta) | Pass | Chi | 04/11/2026 |
| Every decision has guards on all outgoing flows | Pass | Chi | 04/11/2026 |
| No action or decision has two incoming flows without a merge | Pass | Chi | 04/11/2026 |
| Every fork has a matching join | Not applicable (no fork) | Chi | 04/11/2026 |
| Every action cites one FR | Pass | Chi | 04/11/2026 |
| Every FR of UC-11 appears in the diagram | Pass (6 of 6 non-Won't rows whose source trace names UC-11, with FR-04-19 since v1.3 and FR-04-22 since v1.6; FR-04-02, FR-04-03, FR-04-05, FR-04-06 are Won't online-account rows) | Chi | 04/11/2026 |
| Lane names match the Context Diagram | Pass | Chi | 04/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.3: `s13` (FR-04-19) added between `s9` and `m2` | Pass (checked by script and by reading) | Chi | 23/11/2026 |
| Renders after v1.3 (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 23/11/2026 |
| v1.4: `d6` and merge `m4` added; the new decision has guards on both flows | Pass (checked by script) | Chi | 23/11/2026 |
| v1.5: merge `m0`, decision `d7` and final `stop4` added; every new decision has guards on all flows | Pass (checked by reading) | Chi | 03/12/2026 |
| v1.6: decision `d8`, action `s14` and merge `m5` added; `d8` has guards on both flows; `d7` has one incoming flow (from `m5`) | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass with 1 finding: `d3` [Incorrect] and [Expired or already used] could both hold for a wrong code on an expired OTP. Fixed in v1.7: expired or already used is checked first and not counted; the guard is now [Incorrect, OTP still active] | Chi | 06/12/2026 |
| v1.7: `d3` guards no longer overlap; test row for a wrong code on an expired OTP added | Pass (checked by reading) | Chi | 06/12/2026 |
| v1.8: Email Service lane added (ADR-007) with `e1` and `e2`; `s4` reworded, node IDs kept; `d2` reads the send result of `e1`; guards on all new flows; every action cites one FR; lane names match the Context Diagram v1.2; test row for a failed new OTP added | Pass (checked by script and by reading) | Chi | 07/12/2026 |
| Renders after v1.8 (Mermaid 11.17.2, swimlane-beta, headless Chrome) | Pass | Chi | 07/12/2026 |
| v1.9: decision `d9` and action `s15` (FR-04-25) added after `m1`; `d9` has guards on both flows; `m2` gathers `s15` with `e2` and `s13`; every action cites one FR | Pass (checked by reading) | Chi | 07/12/2026 |
| v1.10: `s12` moved from `r3` → `m1` to `d9 [Yes]` → `s12` → `s3`, so a refused request no longer invalidates the last OTP; `r3` → `m1`; no node ID added, changed or reused; every action still cites one FR | Pass (checked by script and by reading) | Chi | 07/12/2026 |
| Renders after v1.10 (Mermaid 11 from jsdelivr, swimlane-beta, headless Chromium) | Pass | Chi | 07/12/2026 |
| v1.11: two test rows for the limit when the last OTP no longer works (`error-2`, `error-3` and `error-7` of [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md)); no node or flow changed | Pass (checked by reading) | Claude | 07/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Is there a limit on how many new OTPs a reader may request? | No limit in release 1; the 5-attempt rule applies to each OTP. Decided by Chi. Superseded by DEC-04. | 04/11/2026 | `d5`, `r3`; [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md) |
| DEC-02 | The diagram ended on a rejected card number with no exit, while S-F00-01 lets the reader type again and has «Huỷ». | A rejected card number loops back to the card entry; «Huỷ» on S-F00-01 or S-F00-02 ends the sign-in without a session, and the calling use case takes its [Huỷ] exit. Decided by Chi. | 03/12/2026 | `m0`, `d7`, `stop4`; [screen-spec-s-f00-01.md](../external-design/screens/specs/screen-spec-s-f00-01.md), [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md); [sd-uc-11.md](../use-case/sd-uc-11.md) |
| DEC-03 | A wrong code typed on an expired OTP satisfied both guards [Incorrect] and [Expired or already used] of `d3`. Which check comes first? | The system checks "expired or already used" first, and that attempt is not counted as a wrong attempt. The guard [Incorrect] becomes [Incorrect, OTP still active]. Decided by Chi. | 06/12/2026 | `d3`; [sd-uc-11.md](../use-case/sd-uc-11.md); [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md); [w1-function-list.md](../function-list/w1-function-list.md) (FR-04-17, FR-04-19) |
| DEC-04 | Without a limit, anyone who knows a card number can fill its owner's inbox, and every new OTP gives 5 more attempts. Limit new OTPs? | Yes: at most 5 OTPs per card within 60 minutes (FR-04-25, Must). A sixth request generates none, keeps the last OTP and shows MSG-21 (`d9`, `s15`). Decided by Chi. | 07/12/2026 | `d9`, `s15`; [sd-uc-11.md](../use-case/sd-uc-11.md); [screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md); [w1-function-list.md](../function-list/w1-function-list.md) FR-04-25 |
