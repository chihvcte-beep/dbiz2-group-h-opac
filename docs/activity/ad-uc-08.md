# Activity Diagram: AD-UC-08 AI-based conversational book search

| Field | Value |
|---|---|
| AD ID | AD-UC-08 |
| Use case | UC-08 AI-based conversational book search |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Primary actor | Reader |
| Lanes | Reader · Library Core System (the AI Service step sits inside this lane) |
| Inputs (L3-L5) | Context Diagram (Reader flows "Chatbot questions", "Recommendations & chatbot answers"; system function "AI chatbot & recommendations") · Use Case Diagram (UC-08, includes Sign in UC-11) · Sequence: [SD-UC-08](../use-case/sd-uc-08.md) · W0 Table 1 (login required), Table 4 (Chatbot conversations, ILF) · W1 rows FR-03-09, FR-03-10, FR-03-16, FR-03-17, FR-03-18, FR-04-08, FR-04-20 |
| Trigger | The reader sends an inquiry message to the chatbot |
| Preconditions | The reader may not be signed in yet: the flow checks the session and prompts sign-in with a library card (FR-03-18). |
| Success end state | Each message got a reply: book result cards, or a no-results message with other search terms. The reader message and the chatbot reply are saved in that reader's conversation history (FR-03-10). |
| Failure end state | The AI Service did not answer in time or returned an error: the reader is told AI search is temporarily unavailable and advised to use the format filter (FR-03-17). Or the reader chose not to sign in. |
| FRs covered | FR-03-09, FR-03-10, FR-03-16, FR-03-17, FR-03-18, FR-04-08, FR-04-20; FR-04-01, FR-01-01 and FR-03-12 through the calls to UC-11, UC-01 and UC-03; FR-04-24 (return to the starting screen and continue) after the call |
| Business rules applied | The chatbot is only for signed-in library card readers (FR-03-18). Every reader message and chatbot reply is saved per reader (FR-03-10). If the AI fails, the reader is pointed to the format filter (FR-03-17). A message sent before sign-in is kept and goes on by itself after sign-in. A blank question is stopped on the screen before anything is sent. Each new message carries a send ID and «Thử lại» resends the same ID, so a message and its reply are saved only once. While a message is being answered, a resend of it waits for that answer and never asks the AI Service a second time. The check of the send ID and the mark "being answered" are one atomic step, so only one request can take the mark. The mark lasts 30 seconds at most, so a request that stopped half way cannot block a send ID for longer. |
| Version / status | v1.12 · Reviewed |
| Author | Triệu |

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
    r1("Send an inquiry message to the chatbot (FR-03-09)")
    d1{"Sign in now?"}
    c1[["Sign in (UC-11) (FR-04-01)"]]
    stopC@{ shape: fr-circ }
    d4{"What does the reader do next?"}
    c2[["View book shelf location (UC-01) (FR-01-01)"]]
    c3[["Filter books by access format (UC-03) (FR-03-12)"]]
    r2("Open an online book from the reply on the OPAC (FR-03-09)")
    r3("Send the same question again («Thử lại») (FR-04-20)")
    stop5@{ shape: fr-circ }
    stop1@{ shape: fr-circ }
    stop2@{ shape: fr-circ }
    stop3@{ shape: fr-circ }
    stop4@{ shape: fr-circ }
  end
  subgraph SYS["Library Core System"]
    d5{"Is the question blank?"}
    s9("Show that the question is empty and send nothing (FR-03-09)")
    mS{" "}
    dN{"Did the message reach the system?"}
    s8("Keep the typed question and show that it could not<br/>be sent, with «Thử lại» (FR-04-20)")
    s0("Check the reader's session (FR-04-08)")
    d0{"Valid signed-in session?"}
    s1("Deny the request and prompt the reader<br/>to sign in with a library card (FR-03-18)")
    d6{"Is this message already saved (same send ID)?"}
    s2("Save the reader message to the conversation history (FR-03-10)")
    s10("Take the reply already saved for this message<br/>instead of asking the AI Service again (FR-03-10)")
    s12("Wait up to 10 seconds for the reply of the request<br/>already answering this message (FR-03-10)")
    d7{"Did that request end with a saved reply?"}
    m5{" "}
    m6{" "}
    s11("Mark the message as being answered,<br/>for 30 seconds at most (FR-03-10)")
    m3{" "}
    m4{" "}
    s3("Forward the message and reader context<br/>to the AI Service (FR-03-09)")
    d2{"Did the AI Service reply in time without error?"}
    s4("Display that AI search is temporarily unavailable<br/>and advise filtering books by access format (FR-03-17)")
    s5("Save the chatbot reply to the conversation history (FR-03-10)")
    d3{"Are there matching catalogue books?"}
    s6("Display the reply with the matching books (FR-03-09)")
    s7("Display that no results were found and suggest<br/>alternative search terms or subjects (FR-03-16)")
    m2{" "}
    a1("AI Service: find matching catalogue books<br/>and compose the reply (FR-03-09)")
  end

  start --> m0 --> r1 --> d5
  d5 -->|"[Yes]"| s9 --> m0
  d5 -->|"[No]"| mS --> dN
  dN -->|"[No: network or server failure]"| s8 --> m2
  dN -->|"[Yes]"| s0 --> d0
  d0 -->|"[No]"| s1 --> d1
  d1 -->|"[Yes]"| c1
  c1 -->|"[Signed in]"| mS
  c1 -->|"[Huỷ]"| stopC
  d1 -->|"[No]"| stop1
  d0 -->|"[Yes]"| d6
  d6 -->|"[No]"| s2 --> m3
  d6 -->|"[Yes, no reply saved, not being answered]"| m3
  d6 -->|"[Yes, being answered]"| s12 --> d7
  d6 -->|"[Yes, with its reply]"| m5
  d7 -->|"[Yes]"| m5
  d7 -->|"[No]"| m6
  m5 --> s10 --> m4
  m3 --> s11 --> s3 --> a1 --> d2
  d2 -->|"[No]"| m6
  m6 --> s4 --> m2
  d2 -->|"[Yes]"| s5 --> m4 --> d3
  d3 -->|"[Yes]"| s6 --> m2
  d3 -->|"[No]"| s7 --> m2
  m2 --> d4
  d4 -->|"[Send another message]"| m0
  d4 -->|"[Try again after a failed send]"| r3 --> mS
  d4 -->|"[Filter by access format]"| c3 --> stop4
  d4 -->|"[Open a physical book from the reply]"| c2 --> stop3
  d4 -->|"[Open an online book from the reply]"| r2 --> stop5
  d4 -->|"[Close the chat]"| stop2
```

Reading notes:

- The AI Service is part of the Library Core System (FR-03-09 says "the AI service in the Library
  Core System"), and the Context Diagram does not show it as an outside party. So its step `a1` sits
  in the system lane with the prefix "AI Service:". The old flowchart drew it as a box inside the
  system lane; `swimlane-beta` does not draw nested lanes.
- `m0` is the merge the reader comes back through for each new message. After sign-in the flow
  re-enters at `mS`, after `r1`: the message already sent goes on by itself, and the reader does
  not send it again.
- When the AI fails (`d2 [No]`), the reader message is already saved (`s2`) but no reply is saved.
- v1.2 turns `d4` into the reader's next choice and adds two calls: `c2` opens a physical book from
  a result card on the existing OPAC Book Detail and asks for its shelf location (UC-01, drawn in
  AD-UC-01); `c3` follows the advice of `s4` and opens the format filter (UC-03, drawn in AD-UC-03).
  They back the usage-flow arrows UC-08 to UC-01 and UC-08 to UC-03.
- v1.4 adds `r2`: a card of an online book opens the book on the existing OPAC Book Detail, where the
  reader opens or downloads it. The platform does not see that step.
- v1.5 adds `dN` / `s8`: when the message cannot reach the system (network or server failure), the
  screen keeps the typed question and shows MSG-20 with «Thử lại» (FR-04-20); nothing is saved. This is not the
  AI-unavailable message `s4`, which is only for a failure of the AI Service itself (FR-03-17). The reader then
  chooses again in `d4` («Thử lại» is "[Send another message]" with the same text).
- v1.7 (07/12/2026): «Thử lại» has its own branch of `d4`, `[Try again after a failed send]`, offered only after
  `s8`. The reader action `r3` sends the kept question again and re-enters at `mS`, as after sign-in, so the reader
  does not type it again. This replaces the reading of «Thử lại» as "[Send another message]" in the v1.5 note.
  The message is saved (`s2`) only once it has reached the system and the session is valid.
- v1.9 (07/12/2026): `d5` / `s9` stop a blank question on the screen, before anything is sent and before sign-in
  is asked; nothing reaches the system. The check has no FR of its own and traces to FR-03-09, whose message must
  hold a question.
- v1.9 (07/12/2026): the screen gives each new message a send ID, and «Thử lại» (`r3`) sends the same ID again.
  If the connection drops after the system received the message, the screen gets no answer and shows the same
  MSG-20 (`s8`): it cannot tell a message that never arrived from an answer lost on the way back. `d6` makes the
  resend safe: a message already saved is not saved again (`[Yes, no reply saved yet]` goes straight to the AI
  Service), and a reply already saved is shown without asking the AI Service again (`s10`). `m3` and `m4` are the
  merges these paths need.
- v1.10 (07/12/2026): a «Thử lại» can reach the system while the first request with the same send ID is still
  waiting for the AI Service. Before the system asks the AI Service it marks the message as being answered (`s11`);
  the mark ends when the reply is saved (`s5`) or the AI Service fails (`d2 [No]`). A request that finds the mark
  (`d6 [Yes, being answered]`) does not ask the AI Service: it waits for that answer (`s12`), up to the 10 seconds of
  `d2`, then shows the saved reply (`d7 [Yes]` → `m5` → `s10`) or the AI-unavailable message (`d7 [No]` → `m6` → `s4`).
  Only a message whose earlier request ended without a reply asks the AI Service again. So one send ID has at most
  one request to the AI Service running and at most one saved reply. `m5` and `m6` are the merges these paths need.
- v1.11 (07/12/2026): the check `d6` and the mark `s11` are one atomic step: the system looks up the send ID and,
  when no request is answering it and no reply is saved, marks it in the same step. Two requests with the same send
  ID that arrive at the same moment therefore cannot both reach `s3`: one takes the mark, the other finds it and
  goes to `d6 [Yes, being answered]`. The drawing does not change; a test row covers the case.
- v1.12 (07/12/2026): the mark set by `s11` lasts 30 seconds at most. A request that stops half way after `s11`
  (the Backend stops, or the request is dropped) no longer blocks the send ID: a «Thử lại» that arrives while the
  mark holds waits as before (`s12`, `d7 [No]` after 10 seconds); one that arrives after the mark has expired
  finds no reply and no mark and goes to `d6 [Yes, no reply saved, not being answered]`. 30 seconds is longer than
  the 10 seconds of `d2`, so a request that is still running always ends before its mark expires. A reply that
  reaches the system after the mark of its request has expired is not saved, so a send ID keeps at most one saved
  reply. Only the label of `s11` changes; no node or flow is added.

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| r1 | Action (Reader) | Send an inquiry message to the chatbot | FR-03-09 |
| d5 | Decision | Is the question blank? | FR-03-09 |
| s9 | Action | Show that the question is empty and send nothing | FR-03-09 |
| dN | Decision | Did the message reach the system? | FR-04-20 |
| s8 | Action | Keep the typed question and show that it could not be sent, with «Thử lại» (MSG-20) | FR-04-20 |
| s0 | Action | Check the reader's session | FR-04-08 |
| d0 | Decision | Valid signed-in session? | FR-03-18, FR-04-08 |
| s1 | Action | Deny the request and prompt the reader to sign in with a library card | FR-03-18 |
| d1 | Decision (Reader) | Sign in now? | FR-03-18 |
| c1 | Call (Reader) | Sign in (UC-11); exits [Signed in] and [Huỷ] | FR-04-01, FR-04-24 |
| stopC | Flow final (Reader) | Sign-in cancelled: the reader stays on S-F03-06, the action is not done and is not asked again | FR-04-01 |
| d6 | Decision | Is this message already saved (same send ID)? | FR-03-10 |
| s2 | Action | Save the reader message to the conversation history | FR-03-10 |
| s10 | Action | Take the reply already saved for this message instead of asking the AI Service again | FR-03-10 |
| s12 | Action | Wait up to 10 seconds for the reply of the request already answering this message | FR-03-10 |
| d7 | Decision | Did that request end with a saved reply? | FR-03-10 |
| s11 | Action | Mark the message as being answered, for 30 seconds at most | FR-03-10 |
| s3 | Action | Forward the message and reader context to the AI Service | FR-03-09 |
| a1 | Action (AI Service, in the system) | Find matching catalogue books and compose the reply | FR-03-09 |
| d2 | Decision | Did the AI Service reply in time without error? | FR-03-17 |
| s4 | Action | Display that AI search is temporarily unavailable and advise filtering books by access format | FR-03-17 |
| s5 | Action | Save the chatbot reply to the conversation history | FR-03-10 |
| d3 | Decision | Are there matching catalogue books? | FR-03-16 |
| s6 | Action | Display the reply with the matching books | FR-03-09 |
| s7 | Action | Display that no results were found and suggest alternative search terms or subjects | FR-03-16 |
| d4 | Decision (Reader) | What does the reader do next? | FR-03-09, FR-01-01, FR-03-17, FR-04-20 |
| r3 | Action (Reader) | Send the same question again («Thử lại») | FR-04-20 |
| c2 | Call (Reader) | View book shelf location (UC-01) | FR-01-01 |
| c3 | Call (Reader) | Filter books by access format (UC-03) | FR-03-12 |
| r2 | Action (Reader) | Open an online book from the reply on the OPAC | FR-03-09 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| d5 [Yes] | the reader has typed only spaces | they choose «Gửi» | nothing is sent and no sign-in is asked; the question field shows that the question is empty, and the reader can type again |
| c1 [Huỷ] → stopC | the reader is not signed in | they send a chatbot message, choose «Đăng nhập», then «Huỷ» on S-F00-01 | they are back on S-F03-06 with the typed message kept; the modal does not show again by itself |
| dN [No: network or server failure] | the reader's phone has lost its connection | the signed-in reader sends "books about supply chains" | nothing is saved; the question stays in the field and MSG-20 shows with «Thử lại» |
| d0 [No] → d1 [No] | the reader is not signed in | they send "books about supply chains" and decline to sign in | the message is not sent; a prompt to sign in with a library card is shown |
| d0 [No] → d1 [Yes] | the reader is not signed in | they send the message and sign in with card 0012345 | the session is checked again and the message goes on by itself, without sending it again |
| d0 [Yes] → d2 [No] | the AI Service does not answer within 10 seconds | the signed-in reader sends "books about supply chains" | the message is saved; a notice says AI search is temporarily unavailable and suggests the format filter |
| d2 [Yes] → d3 [Yes] | the catalogue holds 4 books on supply chains | the reader sends "books about supply chains" | message and reply are saved; the reply shows 4 book cards |
| d3 [No] | the catalogue holds no book on "underwater basket weaving" | the reader sends that inquiry | message and reply are saved; the reply says no results were found and suggests other terms or subjects |
| d6 [Yes, no reply saved, not being answered] | "books about supply chains" reached the system and was saved, then the AI Service failed and the answer of that failure was lost on the way back; the screen shows MSG-20 | the reader chooses «Thử lại» | the same send ID arrives again; the message is not saved a second time, the AI Service is asked and its reply is saved and shown once |
| d6 [Yes, with its reply] | the message and its reply with 4 book cards were saved, but the answer was lost on the way back; the screen shows MSG-20 | the reader chooses «Thử lại» | the saved reply with its 4 book cards is shown; nothing is saved again and the AI Service is not asked again |
| d6 [Yes, being answered] → d7 [Yes] | "books about supply chains" was saved and the AI Service has been composing its reply for 4 seconds; the screen got no answer and shows MSG-20 | the reader chooses «Thử lại» | the second request does not ask the AI Service; it waits, and when the first request saves its reply 2 seconds later that one reply is shown; the conversation holds one message and one reply |
| d6 [Yes, being answered] → d7 [No] | as above, but the AI Service does not answer within its 10 seconds | the reader chooses «Thử lại» | the second request does not ask the AI Service; after the first request fails, the notice says AI search is temporarily unavailable and suggests the format filter; no reply is saved |
| d6 [Yes, being answered] (two requests at the same moment) | "books about supply chains" was sent and the same send ID arrives twice at the same moment (the request was duplicated on the way); nothing is saved or marked for it yet | both requests reach `d6` | only one request marks the message and asks the AI Service; the other finds the mark and waits (`s12`); the AI Service is asked once and the conversation holds one message and one reply |
| d6 [Yes, no reply saved, not being answered] (mark expired) | "books about supply chains" was saved and marked as being answered, then the Backend stopped before the AI Service was asked; the screen shows MSG-20 | the reader chooses «Thử lại» 40 seconds later | the mark has expired, so the request marks the message again and asks the AI Service; the reply is saved and shown once and the conversation holds one message and one reply |
| d4 [Send another message] | a reply is shown | the reader sends another message | the flow starts again from `r1` |
| d4 [Try again after a failed send] → r3 | "books about supply chains" could not be sent and MSG-20 shows; the connection is back | the reader chooses «Thử lại» | the same question is sent without typing it again; the session is checked, the message is saved and the reply shows |
| d4 [Open a physical book from the reply] | the reply shows 4 book cards | the reader opens the card of a physical book | the book opens on the existing OPAC Book Detail and UC-01 starts (shelf location) |
| d4 [Open an online book from the reply] | the reply shows a card of an online book | the reader chooses «Xem chi tiết sách» on it | the book opens on the existing OPAC Book Detail; the activity ends |
| d4 [Filter by access format] | the notice says AI search is temporarily unavailable | the reader follows the advice to use the format filter | the access-format filter opens and UC-03 starts |
| d4 [Close the chat] | a reply is shown | the reader closes the chat | the activity ends; the conversation stays saved |

## 4. Object states used

| Object | States in this diagram |
|---|---|
| Chatbot message | Saved (reader message by `s2`, chatbot reply by `s5`); Being answered (reader message, from `s11` until `s5` saves the reply, `d2 [No]`, or 30 seconds pass) |

## 5. Screens touched

Filled in during Lesson 8, from the Screen List.

| Reader action | Screen ID |
|---|---|
| Send an inquiry message to the chatbot (r1), What does the reader do next? (d4) | S-F03-06 |
| View book shelf location (UC-01) (c2) | S-F03-06 → existing OPAC Book Detail → S-F01-01 |
| Filter books by access format (UC-03) (c3) | S-F03-06 → S-F03-01 |
| Open an online book from the reply on the OPAC (r2) | S-F03-06 (book result card, «Xem chi tiết sách») → existing OPAC Book Detail (exit) |
| Sign in now? (d1) | S-F03-06 (modal M-F00-01 "Sign in to continue?", text FR-03-18) |
| Sign in (UC-11) (c1) | S-F00-01 → S-F00-02, then back to S-F03-06; «Huỷ» on S-F00-01 / S-F00-02 also goes back (`stopC`) |
| See the reply with the matching books (s6) | S-F03-06 (book result cards) |
| See that no results were found (s7) | S-F03-06 (no-results state) |
| See that AI search is temporarily unavailable (s4) | S-F03-06 (error state, link «Lọc theo hình thức» to S-F03-01) |
| See that the question could not be sent (s8), Send the same question again (r3) | S-F03-06 (Error — send failed, MSG-20 with «Thử lại») |
| See that the question is empty (s9) | S-F03-06 (Error — empty question) |
| See the reply already saved after «Thử lại» (s10) | S-F03-06 (Success — results or No match) |
| Wait for the reply of the request already answering the message (s12) | S-F03-06 (the busy send button, as for any send) |

## 6. Open questions

None.

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders (Mermaid 12.3.0, swimlane-beta) | Pass (re-checked after the new calls) | Chi | 08/11/2026 |
| Every decision has guards on all outgoing flows | Pass | Chi | 04/11/2026 |
| No action or decision has two incoming flows without a merge | Pass | Chi | 04/11/2026 |
| Every fork has a matching join | Not applicable (no fork) | Chi | 04/11/2026 |
| Every action cites one FR | Pass | Chi | 04/11/2026 |
| Every FR of UC-08 appears in the diagram | Pass (5 of 5 W1 rows whose source trace names UC-08) | Chi | 04/11/2026 |
| Lane names match the Context Diagram | Pass (AI Service step moved into the system lane) | Chi | 04/11/2026 |
| Renders (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 22/11/2026 |
| v1.3: sign-in returns through merge `mS` after `r1`, so the message continues | Pass (checked by script and by reading) | Chi | 23/11/2026 |
| Renders after v1.3 (Mermaid 12.3.0, swimlane-beta, Chrome) | Pass | Chi | 23/11/2026 |
| v1.4: `r2` and `stop5` added for an online book; the new action cites one FR | Pass (checked by script) | Chi | 23/11/2026 |
| v1.5: decision `dN` and action `s8` added; `dN` has guards on both flows; `s8` joins `m2` | Pass (checked by reading) | Chi | 03/12/2026 |
| AI critic prompt run (8 checks), findings resolved or logged | Pass: no finding on the 8 checks; also fixed: the header input list now names FR-04-20, cited by `dN` and `s8` | Chi | 06/12/2026 |
| v1.6 (action-text scan): `r2`, `s4`, `s6` and the guards of `d4` no longer name components ("result card", "format filter"); node IDs and flows unchanged | Pass (checked by reading) | Chi | 06/12/2026 |
| v1.7: new branch `d4 [Try again after a failed send]` with action `r3` (one FR, FR-04-20) into the merge `mS`; every flow out of `d4` has a guard; no other node ID changed | Pass (checked by script and by reading) | Chi | 07/12/2026 |
| Renders after v1.7 (Mermaid 11.17.2, swimlane-beta, headless Chrome) | Pass | Chi | 07/12/2026 |
| v1.8: `c1` also traces FR-04-24 (return to the starting screen and continue the pending action, BR-04); no node or flow changed | Pass (checked by reading) | Chi | 07/12/2026 |
| v1.9: decisions `d5`, `d6` (guards on every flow), actions `s9`, `s10` (one FR each) and merges `m3`, `m4` added; `s3` and `d3` each have one incoming flow, from a merge | Pass (checked by script and by reading) | Chi | 07/12/2026 |
| v1.10: decision `d7` (guards on both flows), actions `s11`, `s12` (one FR each) and merges `m5`, `m6` added; `d6` has four guarded flows that do not overlap; `s10`, `s3` and `s4` each have one incoming flow | Pass (checked by script and by reading) | Chi | 07/12/2026 |
| v1.11: `d6` and `s11` stated as one atomic step (header, reading note, DEC-06); test row for two requests with the same send ID at the same moment; no node or flow changed; SD-UC-08 v2.8 matches | Pass (checked by reading) | Chi | 07/12/2026 |
| v1.12: label of `s11` and its trace row say the mark lasts 30 seconds at most; object state, reading note, test row for an expired mark and DEC-07 added; no node or flow added; SD-UC-08 v2.9 matches | Pass (checked by reading) | Chi | 07/12/2026 |
| Renders after v1.12 (Mermaid 11.17.2, swimlane-beta, headless Chromium): the guards «[Open a physical book from the reply]» and «[Filter by access format]» of `d4` overlapped; the two flows are now written in the other order, so the labels no longer overlap; no node, flow or guard changed | Pass (checked by script) | Chi | 07/12/2026 |

## 8. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | What is "in time" for an AI reply (FR-03-17)? | 10 seconds. Decided by Chi. | 04/11/2026 | `d2`; [screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md) |
| DEC-02 | Is the "temporarily unavailable" notice saved in the conversation history? | No; only the reader message is saved. Decided by Chi. | 04/11/2026 | `s2`, `s4`; [screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md) |
| DEC-03 | How long are chatbot conversations kept, and can a reader delete them? | Kept for the whole release; no delete function in release 1. Decided by Chi. | 04/11/2026 | `s2`, `s5`; [screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md) |
| DEC-04 | «Thử lại» resends a question that may already be saved, when the connection dropped after the system received it. Is it saved again? | No. The screen gives each new message a send ID and «Thử lại» resends the same ID. The system saves a message only once per send ID: a message already saved goes on to the AI Service without a second copy, and a reply already saved is shown again without asking the AI Service. Decided by Chi. | 07/12/2026 | `d6`, `s10`, `r3`; [sd-uc-08.md](../use-case/sd-uc-08.md); [screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md) |
| DEC-05 | The screen stops a blank question, but no FR covers that check. Does it need an FR of its own? | No. It is a check on the screen before the message is sent; nothing reaches the system. It is drawn as `d5`, `s9` and traced to FR-03-09. Decided by Chi. | 07/12/2026 | `d5`, `s9`; [screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md) |
| DEC-06 | «Thử lại» can reach the system while the first request with the same send ID is still being answered; both would find no saved reply and ask the AI Service twice. What happens? | When the system saves a message it marks the send ID as being answered, before it asks the AI Service. Looking up the send ID and setting the mark are one atomic step, so of two requests with the same send ID that arrive at the same moment only one takes the mark. A request whose send ID is being answered does not ask the AI Service: it waits for that answer, within the 10 seconds of DEC-01, then shows the saved reply, or the AI-unavailable message (FR-03-17) if the first request failed. Only a send ID whose earlier request ended without a reply may ask the AI Service again. One send ID therefore has at most one request to the AI Service running and at most one saved reply. Decided by Chi. | 07/12/2026 | `s11`, `s12`, `d7`, `d6`; [sd-uc-08.md](../use-case/sd-uc-08.md); [screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md) |
| DEC-07 | The mark "being answered" ends only when the reply is saved or the AI Service fails. If the request stops half way, the send ID stays marked and every «Thử lại» waits and gets the AI-unavailable message. How does the mark end? | The mark lasts 30 seconds at most. After that the send ID counts as not being answered, and a «Thử lại» that finds no saved reply marks it again and asks the AI Service. A request still waiting for the mark keeps the 10 seconds of DEC-01. A reply that reaches the system after the mark of its request has expired is not saved, so a send ID keeps at most one saved reply. Decided by Chi. | 07/12/2026 | `s11`, `d6`, `s5`; [sd-uc-08.md](../use-case/sd-uc-08.md) |
