# Sequence Diagram: SD-UC-08 AI-based conversational book search

| Field | Value |
|---|---|
| SD ID | SD-UC-08 |
| Use case | UC-08 AI-based conversational book search |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Primary actor | Reader |
| Participants | Reader · Web App · Backend · AI Service · Reader database · Book database |
| Trigger | The reader sends an inquiry message to the chatbot |
| Preconditions | The reader may not be signed in yet: the flow checks the session and prompts sign-in with a library card (FR-03-18). |
| FRs covered | FR-03-09, FR-03-10, FR-03-16, FR-03-17, FR-03-18, FR-04-08, FR-04-20 |
| Activity diagram | [AD-UC-08](../activity/ad-uc-08.md) |
| Version / status | v2.9 · Reviewed |

## 1. Diagram

Blue sections are choices of the actor, grey sections run automatically, and `alt` / `opt` are system
conditions. Reading rules: [use-case-diagram.md#5-sequence-diagrams](use-case-diagram.md#52-drawing-rules).

```mermaid
---
config:
  sequence:
    actorMargin: 110
---
sequenceDiagram
  autonumber
  actor R as Reader
  participant W as Web App<br/>(User Interface)
  participant B as Backend<br/>(API)
  participant AI as AI Service<br/>(inside Library Core System)
  participant RDB as Reader database<br/>(chatbot conversations)
  participant BDB as Book database<br/>(catalogue, synced daily - FR-04-09)
  R->>W: Send an inquiry message to the chatbot (FR-03-09)
  alt The question is blank
    W-->>R: Show that the question is empty and send nothing (FR-03-09)
    Note over R,W: Checked on the screen before anything is sent and before sign-in is asked (AD-UC-08 d5, s9).
  else The question has text
    W->>B: Send the chat message with its send ID (FR-03-09)
    alt The message does not reach the Backend (network or server failure, AD-UC-08 dN)
      W-->>R: Keep the typed question and display MSG-20 with «Thử lại» (FR-04-20)
      Note over R,W: Nothing is saved. «Thử lại» sends the same text with the same send ID again from message 3 (AD-UC-08 d4, r3). This is not the AI-unavailable message.
    else The message reaches the Backend
      B->>B: Check the reader's session (FR-04-08)
      opt No valid session
        B-->>W: Deny the request (FR-03-18)
        W-->>R: Prompt the reader to sign in with a library card (FR-03-18)
        Note over R,B: ref Sign in (UC-11), see SD-UC-11 (FR-04-01). «Để sau» or «Huỷ» in UC-11 stops here (AD-UC-08 d1 [No], c1 [Huỷ]). After sign-in the message already sent goes on by itself, the reader does not send it again.
      end
      B->>RDB: Look up the send ID and, if no request is answering it and no reply is saved, mark it as being answered for 30 seconds at most, in one atomic step (FR-03-10)
      RDB-->>B: Return whether the message is saved, already being answered by an earlier request, has its reply saved, or was marked for this request (FR-03-10)
      alt Message and reply already saved («Thử lại» after an answer lost on the way back, AD-UC-08 d6)
        B-->>W: Return the saved reply (FR-03-10)
        W-->>R: Display the saved reply again, without a second copy (FR-03-09)
      else Message being answered by an earlier request («Thử lại» while the first request waits for the AI Service, AD-UC-08 s12)
        B->>RDB: Wait up to 10 seconds for the earlier request to end and read its reply (FR-03-10)
        alt The earlier request saved a reply (AD-UC-08 d7 [Yes])
          B-->>W: Return the saved reply (FR-03-10)
          W-->>R: Display the reply once, the AI Service is not asked again (FR-03-09)
        else The earlier request ended without a reply (AD-UC-08 d7 [No])
          B-->>W: Return that AI search is unavailable (FR-03-17)
          W-->>R: Display AI search unavailable and advise filtering books by access format (FR-03-17)
        end
      else No reply saved, and this request marked the message as being answered
        opt The message is not saved yet
          B->>RDB: Save the reader message in the conversation history (FR-03-10)
        end
        B->>AI: Forward the message and reader context (FR-03-09)
        alt AI Service replies in time without error
          AI->>BDB: Search the catalogue for matching books (FR-03-09)
          BDB-->>AI: Return matching books (FR-03-09)
          AI-->>B: Return the composed reply (FR-03-09)
          B->>RDB: Save the reply in the conversation history (FR-03-10)
          alt Matching books found
            B-->>W: Return the reply with book results (FR-03-09)
            W-->>R: Display the reply with the matching books (FR-03-09)
          else No matching books
            B-->>W: Return the no-results reply (FR-03-16)
            W-->>R: Display no results and suggest other terms or subjects (FR-03-16)
          end
        else AI Service unresponsive, timed out or in error
          AI--xB: No reply, or an error (FR-03-17)
          B-->>W: Return that AI search is unavailable (FR-03-17)
          W-->>R: Display AI search unavailable and advise filtering books by access format (FR-03-17)
          Note over B,RDB: The reader message stays saved. No reply is saved. The mark "being answered" ends here, when the reply is saved, or after 30 seconds. A reply that arrives after the mark has expired is not saved.
        end
      end
      Note over R,B: If the connection drops after message 3 reached the Backend, the Web App gets no answer and shows MSG-20 as in message 4. «Thử lại» sends the same send ID, so the send-ID lookup (messages 8 and 9) keeps one saved copy of the message and of its reply, and a resend that finds the message being answered waits instead of asking the AI Service again.
    end
  end
  Note over R,B: ref Open a physical book (UC-01, SD-UC-01), open an online book on the OPAC, or use the format filter (UC-03, SD-UC-03)
```

## 2. Changes from the original diagram

- Added the sign-in prompt (FR-03-18), no results (FR-03-16) and AI failure (FR-03-17), as in AD-UC-08.
- Participant names are cleaned (the image showed "WebApp as Web App").
- v2.1 (23/11/2026): the note on sign-in now says that the message goes on by itself (AD-UC-08 v1.3).
- v2.2 (23/11/2026): an online book card opens the book on the OPAC (AD-UC-08 v1.4).
- v2.3 (06/12/2026): a message that cannot reach the Backend keeps the typed question and shows MSG-20 with
  «Thử lại» (FR-04-20), as `dN` / `s8` in AD-UC-08 v1.5. FR-04-20 is drawn here, not only stated in the
  drawing rules, because the activity diagram gives it its own branch.
- v2.4 (06/12/2026): two reply messages use the business wording of AD-UC-08 v1.6 `s4`, `s6`.
- v2.5 (07/12/2026): the sign-in note names both exits, «Để sau» and «Huỷ» in UC-11; the «Thử lại» note points to
  the branch `r3` of AD-UC-08 v1.7.
- v2.6 (07/12/2026): a blank question is stopped on the screen and nothing is sent (AD-UC-08 v1.9 `d5`, `s9`).
  Each message carries a send ID and «Thử lại» resends the same ID; the Backend looks it up and saves a message
  and its reply only once, and returns a reply already saved without asking the AI Service again (`d6`, `s10`).
  A note covers an answer lost on the way back after the Backend received the message.
- v2.7 (07/12/2026): a «Thử lại» that arrives while the first request is still waiting for the AI Service does not
  ask it again: the Backend marks a message as being answered before it asks the AI Service, and a resend that finds
  the mark waits up to 10 seconds, then shows the saved reply or that AI search is unavailable (`s11`, `s12`, `d7`
  in AD-UC-08 v1.10).
- v2.8 (07/12/2026): the send-ID lookup and the mark "being answered" are one atomic step (message 8), so two
  requests with the same send ID that arrive at the same moment cannot both ask the AI Service: only one gets the
  mark, the other takes the branch "being answered" (AD-UC-08 v1.11, DEC-06). The separate mark message is removed.
- v2.9 (07/12/2026): the mark "being answered" lasts 30 seconds at most, so a request that stops half way cannot
  block a send ID; a reply that arrives after its mark has expired is not saved (AD-UC-08 v1.12, DEC-07).
