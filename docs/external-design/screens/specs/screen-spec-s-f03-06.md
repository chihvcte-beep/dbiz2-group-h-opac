# Screen Spec: S-F03-06 AI chatbot book search

| Field | Value |
|---|---|
| Screen ID | `S-F03-06` |
| Screen name | AI chatbot book search |
| Vietnamese title | Trợ lý tìm sách AI |
| Frame width | 360px (export 3x = 1080px) |
| Actor | Reader |
| Priority | Could |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Activity diagrams | `AD-UC-08` |
| Wireframe source | [s-f03-06.html](../src/s-f03-06.html) (updated 06/12/2026: Hint text, red field border with the Inline error) |
| Wireframe notes | [s-f03-06-notes.md](../notes/s-f03-06-notes.md) (same element numbers as section 3) |
| Mockup image | [s-f03-06.png](../img/s-f03-06/s-f03-06.png) |
| Author | Triệu |
| Status | Reviewed |
| UI conventions | v1.5 |

---

## 1. Purpose

**Shown when:**
- A reader selects "Ask the library chatbot" (Trợ lý tìm sách AI) link on the existing OPAC main menu (`AD-UC-08` action `r1`).
- Or returns directly from `S-F00-02` after completing reader sign-in (if the inquiry was submitted while unauthenticated, `FR-03-18`).

**The user leaves this screen when:**
- The reader taps the Back navigation button (`<`) in the screen header, returning to the existing OPAC main menu (`exit`).
- The reader taps "Xem chi tiết sách" on any book result card, opening that book on the existing OPAC Book Detail (`exit`, leading to `S-F01-01` / `UC-01`).
- The reader taps the fallback link «Lọc theo hình thức» inside the AI error banner, navigating to `S-F03-01` (`UC-03 Access-format filter`).

---

## 2. Mockup

![S-F03-06](../img/s-f03-06/s-f03-06.png)

### State Mockup Inventory

| State | Image | Numbered image |
|---|---|---|
| Default | [s-f03-06.png](../img/s-f03-06/s-f03-06.png) | [s-f03-06-numbered.png](../img/s-f03-06/s-f03-06-numbered.png) |
| Empty | [s-f03-06-empty.png](../img/s-f03-06/s-f03-06-empty.png) | [s-f03-06-empty-numbered.png](../img/s-f03-06/s-f03-06-empty-numbered.png) |
| Loading | [s-f03-06-loading.png](../img/s-f03-06/s-f03-06-loading.png) | [s-f03-06-loading-numbered.png](../img/s-f03-06/s-f03-06-loading-numbered.png) |
| Success — results | [s-f03-06-success.png](../img/s-f03-06/s-f03-06-success.png) | [s-f03-06-success-numbered.png](../img/s-f03-06/s-f03-06-success-numbered.png) |
| No match | [s-f03-06-no-match.png](../img/s-f03-06/s-f03-06-no-match.png) | [s-f03-06-no-match-numbered.png](../img/s-f03-06/s-f03-06-no-match-numbered.png) |
| Error — AI service unavailable | [s-f03-06-error.png](../img/s-f03-06/s-f03-06-error.png) | [s-f03-06-error-numbered.png](../img/s-f03-06/s-f03-06-error-numbered.png) |
| Error — send failed (`MSG-20`) | [s-f03-06-error-2.png](../img/s-f03-06/s-f03-06-error-2.png) | [s-f03-06-error-2-numbered.png](../img/s-f03-06/s-f03-06-error-2-numbered.png) |
| Error — empty question | [s-f03-06-error-3.png](../img/s-f03-06/s-f03-06-error-3.png) | [s-f03-06-error-3-numbered.png](../img/s-f03-06/s-f03-06-error-3-numbered.png) |
| States board | [s-f03-06-states.png](../img/s-f03-06/s-f03-06-states.png) | — |

Exported from the [HTML mockup](../src/s-f03-06.html) using the [image conventions](../../ui/ui-conventions.md#8-images).

---

## 3. Element inventory

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Back navigation | Screen header | Icon button `<` (Quay lại); returns to existing OPAC main menu | Yes | none |
| 2 | Screen title | Screen header | Static text: “Trợ lý tìm sách AI” | Yes | none |
| 3 | Welcome hint | Hint text | Small muted text: “Nhập câu hỏi bằng ngôn ngữ tự nhiên để tìm sách theo chủ đề, nội dung hoặc tác giả.” | Yes | none |
| 4 | Reader message bubble | Chat bubble | Natural-language inquiry entered by reader; right-aligned, styled with `colour/info-bg` | Yes | none |
| 5 | Chatbot reply bubble | Chat bubble | Conversational assistant response; left-aligned, styled with `colour/surface` | Yes | none |
| 6 | Book result card | Book card | Embedded in assistant reply: title, author, format label (“Bản giấy” / “Trực tuyến”) with icon, and action text link | Yes | none |
| 7 | Book detail action link | Text link | Static text: “Xem chi tiết sách”; opens book on OPAC Book Detail | Yes | none |
| 8 | Chat input field | Text input | Visible label “Câu hỏi của bạn” above the field; placeholder “Nhập câu hỏi tìm sách…” | Yes | Non-blank question, at most 500 characters |
| 9 | Send inquiry button | Primary button | Primary button labeled “Gửi”; submits query to AI Service; enabled for an empty draft and disabled while sending | Yes | none |
| 10 | Typing / loading indicator | Chat bubble | Assistant bubble displaying “Đang tải…” (`MSG-05`) while querying AI service (up to 10s timeout) | Yes | none |
| 11 | No matching books reply | Chat bubble | Assistant bubble explaining that no catalogue titles matched and suggesting other subjects or keywords (`FR-03-16`); the AI service writes the text. Example in the mockup: “Không tìm thấy sách nào phù hợp với yêu cầu trên. Bạn hãy thử tìm với các chủ đề liên quan như Thủ công mỹ nghệ, Kỹ năng dã ngoại hoặc chọn từ khoá khác nhé.” | Conditional | none |
| 12 | AI service error banner | Banner | Banner alert with text: “Tìm kiếm bằng AI đang tạm ngưng.” (`FR-03-17`) | Yes | none |
| 13 | Format filter link | Text link | Static text: “Lọc theo hình thức” inside `#12`; opens `S-F03-01` | Yes | none |
| 14 | Network error banner | Banner | `MSG-20`: “Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.” (`FR-04-20`) | Conditional | none |
| 15 | Retry action | Secondary button | Static text: “Thử lại” inside `#14`; resends the last inquiry with the same send ID | Conditional | none |
| 16 | Empty question error | Inline error | «Bạn chưa nhập câu hỏi.» below the composer, with the “!” icon; the question field (#8) gets the 2px `colour/error-red` border | Conditional | none |

---

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | Clean conversational screen with screen header and message composer ready at the bottom. Previous session history loaded if authenticated. | Reader opens S-F03-06. |
| Empty (no data) | Identical to Default: empty chat thread with input placeholder “Nhập câu hỏi tìm sách…” and enabled “Gửi” button. | First-time visitor or reader with no previous conversation history (`FR-03-09`). |
| Error — empty question | The question field (#8) gets the 2px `colour/error-red` border and the Inline error (#16) appears directly below the composer; nothing is sent and no sign-in is asked. | Reader submits an empty or whitespace-only question (`AD-UC-08 d5 [Yes]`). |
| Loading | User's sent query bubble displayed on the right; assistant bubble below displays “Đang tải…” (`MSG-05`); message composer is disabled and the button reads «Đang gửi…». | Reader submits inquiry; AI Service query in progress (`FR-03-17`). |
| Success — results | Assistant response summarizing findings, followed by 4 rich book cards (#6) with format labels and “Xem chi tiết sách” links; composer is re-enabled. | AI Service returns matching books from the synced catalogue (`FR-03-09`, `FR-03-10`). |
| No match | Assistant reply bubble (#11) explaining no books matched the inquiry, suggesting broader topics or alternative search keywords. | AI Service finds zero catalogue titles matching the inquiry (`FR-03-16`). |
| Error — AI service unavailable | AI service error banner (#12) notifying that AI search is temporarily unavailable, with the text link «Lọc theo hình thức» (#13) to `S-F03-01`; the composer stays enabled with its normal placeholder. | The AI Service itself fails or does not answer within 10 s (`FR-03-17`). |
| Error — send failed (`MSG-20`) | Network error banner `MSG-20` (#14) with «Thử lại» (#15); the reader's question remains in the composer. | The network or server fails before the screen gets an answer: the question did not reach the Library Core System, or it did and the answer was lost on the way back (`FR-04-20`, `AD-UC-08 dN`, `d6`). |

---

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Back navigation (#1) | Tap `<` button | Exits chatbot screen; returns to main menu | Existing OPAC main menu (`exit`) |
| 2 | Chat input field (#8) | Type search query | Updates input value up to 500 characters | `stays` |
| 3 | Gửi button (#9) [signed in] | Tap “Gửi” (or press Enter) with active session | Posts reader bubble (#4); clears input; shows Loading state (#10); queries AI Service; transitions to Success — results, No match, Error — AI service unavailable or Error — send failed | `stays` (`AD-UC-08 r1`) |
| 4 | Gửi button (#9) [signed out] | Tap “Gửi” (or press Enter) without active session | Intercepts submission; opens sign-in prompt modal with `MSG-02`; preserves entered text. «Để sau» keeps the current screen and draft. The next valid send prompts again. After sign-in via `S-F00-01` → `S-F00-02`, returns to `S-F03-06` and sends inquiry | `M-F00-01` (variant `MSG-02`; see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 5 | Xem chi tiết sách (#7) | Tap link on any book result card | Navigates to Book Detail on current OPAC, allowing reader to view full details or shelf location (`UC-01`) | Existing OPAC Book Detail (`exit`, leading to `S-F01-01`) |
| 6 | Lọc theo hình thức (#13) | Tap fallback link in error banner | Navigates directly to Access-format filter screen | `S-F03-01` (`UC-03`) |
| 7 | Thử lại (#15) | Tap “Thử lại” in the network error banner | Resends the last inquiry with the same send ID; shows Loading (#10). A question the system already saved is not saved again; a reply it already saved is shown without asking the AI Service again; a question still being answered is waited for, not sent to the AI Service again | `stays` (`FR-04-20`, `FR-03-10`) |

---

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-F03-06-001 | Sign-in authentication is requested ONLY after submitting the first inquiry message (`FR-03-18`), never upon opening the screen. Unauthenticated visitors may freely read and type inquiries. Submitting without a session prompts modal `M-F00-01` with message `MSG-02` (“Bạn cần đăng nhập bằng thẻ thư viện để trò chuyện với trợ lý tìm sách.”). | `FR-03-18`, `AD-UC-08 d1, c1`, §10 Decisions, [ui-conventions.md](../../ui/ui-conventions.md) §4 |
| SR-F03-06-002 | The maximum AI Service response timeout is strictly 10 seconds. If no reply is received within 10s, the system shows Error — AI service unavailable (`FR-03-17`). A network or server failure shows Error — send failed (`MSG-20`) instead. | `FR-03-17`, `AD-UC-08` |
| SR-F03-06-003 | AI service interruption notices are transient session events and must NOT be saved into the reader's persistent conversation history. | `AD-UC-08` |
| SR-F03-06-004 | In release 1, readers cannot delete or clear their conversation history; inquiries and answers are permanently retained per reader account. | `AD-UC-08` |
| SR-F03-06-005 | Every reader inquiry and assistant answer is persisted in the Library Core System linked to the reader's library card. | `FR-03-10` |
| SR-F03-06-006 | When no books match, the assistant presents a conversational suggestion reply, never a system error banner. System error banners are strictly reserved for service/network failures. | `FR-03-16`, [ui-conventions.md](../../ui/ui-conventions.md) §4 |
| SR-F03-06-007 | Book result cards embedded in assistant replies must display access format labels with SVG icons and provide a text link to the OPAC Book Detail. | `FR-03-09`, [ui-conventions.md](../../ui/ui-conventions.md) §3 |
| SR-F03-06-008 | The message composer is fixed at the viewport bottom and contains exactly one Primary button labeled “Gửi” while idle. Validate before requesting sign-in or sending the question. | [ui-conventions.md](../../ui/ui-conventions.md) §1, §3 |
| SR-F03-06-009 | Out of scope per W0 Table 3: floating chatbot widgets across other pages, voice input, file/image attachments, thumbs up/down rating, and conversation management dashboards. | `W0 Table 3` |
| SR-F03-06-010 | Each new question carries a send ID; «Thử lại» (#15) resends the same ID. The Library Core System saves a question and its reply only once per send ID: a resend of a question already saved does not save it again, and a resend whose reply is already saved shows that reply without asking the AI Service again, and a resend that arrives while the first request is still being answered waits for that answer (up to 10 seconds) and shows it, or the AI-unavailable banner if the first request failed, without asking the AI Service a second time. | `FR-03-10`, `FR-04-20`, `AD-UC-08 d6, s10, s11, s12, d7` |
| SR-F03-06-011 | The blank-question check (#16) is a screen check under `FR-03-09`, with no FR of its own: it runs before sign-in is asked and before anything is sent. | `FR-03-09`, `AD-UC-08 d5, s9` |

---

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-03-09 | Provides a conversational natural-language chat interface for discovering library catalogue books; a blank question is stopped on the screen (#16). |
| FR-03-10 | Records reader inquiries and chatbot responses into persistent conversation history linked to the reader account, once per send ID. |
| FR-03-16 | Displays conversational explanation and alternative keyword suggestions when no catalogue books match the query. |
| FR-03-17 | Displays system error banner with direct fallback text link to `S-F03-01` when the AI service is unavailable or times out. |
| FR-03-18 | Requires reader library card authentication before processing chatbot inquiries. |
| FR-04-08 | Enforces active reader session verification upon message submission. |
| FR-04-20 | Displays the `MSG-20` banner (#14) with «Thử lại» (#15) when the network or server fails. |

---

## 8. Responsive and accessibility notes

- **Smallest supported width:** 360px (Reader mobile frame width; exported at 3x DPR = 1080px).
- **Collapses or stacks on narrow screen:** Conversation area scrolls independently with fixed bottom composer (`.message-composer`). Book cards inside bubbles stack title, author, format label, and action link vertically.
- **Information never carried by colour alone:**
  - Reader bubble uses background tint `colour/info-bg` plus right-alignment; assistant bubble uses `colour/surface` plus left-alignment.
  - Book format labels combine text ("Bản giấy", "Trực tuyến") with distinctive icons.
  - Error banner uses alert circle icon in addition to error color styling.
- **Text contrast and minimum size:**
  - Screen title: `font/heading` (Plus Jakarta Sans) 20px.
  - Chat text and body: `font/body` (Inter) 16px, line height 1.5; the welcome Hint text small 12px `colour/text-muted`.
  - Message input: font size 16px (prevents unwanted mobile browser auto-zoom).
  - Primary button "Gửi" and the question field: 48px high (`size/control`), every target at least 44×44px.
  - Every control shows the 2px `colour/focus` ring with 2px offset ([ui-conventions.md](../../ui/ui-conventions.md) §5).
  - Empty question: the 2px `colour/error-red` field border is never the only sign; the Inline error adds the “!” icon and the text.

---

## 9. Open questions

None.

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID ([s-f03-06.png](../img/s-f03-06/s-f03-06.png)).
- [x] The numbered mockups cover the element inventory (#1 to #16).
- [x] Every input element has a validation rule or an explicit "none".
- [x] All eight states are specified and illustrated.
- [x] Every navigation target is a Screen ID that exists in the Screen List (`M-F00-01`, `S-F03-01`, `stays`, OPAC Book Detail `exit`).
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List, and every action of this screen in an activity diagram is covered by an interaction row.
- [x] Modal trigger references `M-F00-01` with specific message variant (`MSG-02`).
- [x] Screen spec written in English with Vietnamese UI strings strictly preserved.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | When does the chatbot ask the reader to sign in? | After the reader sends the first message, as AD-UC-08 draws it, not when S-F03-06 opens. Confirmed by the group on 22/11/2026. | 08/11/2026 | [ad-uc-08.md](../../../activity/ad-uc-08.md) |
| DEC-02 | Link text on the book card? | «Xem chi tiết sách». Decided by the group. | 22/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 1; [s-f03-06-notes.md](../notes/s-f03-06-notes.md) |
| DEC-03 | Does a network failure show the general error Banner or the AI-unavailable banner? | A network or server failure shows the shared error Banner with «Thử lại» (FR-04-20; MSG-20 when the question could not be sent). The AI-unavailable banner (FR-03-17) shows only when the AI service itself fails or does not answer within 10 seconds. Decided by Chi. | 03/12/2026 | [ad-uc-08.md](../../../activity/ad-uc-08.md) |
