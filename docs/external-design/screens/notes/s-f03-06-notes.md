# Wireframe notes: S-F03-06 AI Chatbot Book Search

Actor: Reader · Frame: 360px (export 3x = 1080px) · UI conventions: v1.6 (numbers, names and component types match the screen spec and the HTML, 06/12/2026) · Author: Triệu

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back navigation | Screen header | Returns to existing OPAC main menu | — |
| 2 | Screen title | Screen header | “Trợ lý tìm sách AI” | — |
| 3 | Welcome hint | Hint text | Small muted text: “Nhập câu hỏi bằng ngôn ngữ tự nhiên để tìm sách theo chủ đề, nội dung hoặc tác giả.” | FR-03-09 |
| 4 | Reader message bubble | Chat bubble | Natural-language inquiry entered by reader; styled with reader bubble background (`colour/info-bg`) | FR-03-09, FR-03-10 |
| 5 | Chatbot reply bubble | Chat bubble | Conversational assistant summary; styled with assistant bubble background (`colour/surface`) | FR-03-09, FR-03-10 |
| 6 | Book result card | Book card | Embedded in assistant reply: title, author, format label (“Bản giấy” / “Trực tuyến”) with icon, and action text link | FR-03-09 |
| 7 | Book detail action link | Text link | “Xem chi tiết sách”; opens book on OPAC Book Detail, leading to S-F01-01 (UC-01) | FR-01-01, FR-03-09 |
| 8 | Chat input field | Text input | Visible label “Câu hỏi của bạn”; placeholder “Nhập câu hỏi tìm sách…” | FR-03-09 |
| 9 | Send inquiry button | Primary button | Primary button labeled “Gửi”; submits query to AI Service; enabled for an empty draft and disabled while sending | FR-03-09 |
| 10 | Typing / loading indicator | Chat bubble | Assistant bubble displaying “Đang tải…” (MSG-05) during AI catalogue query (up to 10s timeout) | FR-03-17, MSG-05 |
| 11 | No matching books reply | Chat bubble | Assistant bubble explaining that no catalogue titles matched and suggesting other subjects or keywords; text written by the AI service. Example: “Không tìm thấy sách nào phù hợp với yêu cầu trên. Bạn hãy thử tìm với các chủ đề liên quan như Thủ công mỹ nghệ, Kỹ năng dã ngoại hoặc chọn từ khoá khác nhé.” | FR-03-16 |
| 12 | AI service error banner | Banner | “Tìm kiếm bằng AI đang tạm ngưng.” | FR-03-17 |
| 13 | Format filter link | Text link | “Lọc theo hình thức”, leads to S-F03-01 | FR-03-17 |
| 14 | Network error banner | Banner | MSG-20 “Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.” | FR-04-20 |
| 15 | Retry action | Secondary button | “Thử lại”, resends the last inquiry | FR-04-20 |
| 16 | Empty question error | Inline error | «Bạn chưa nhập câu hỏi.» below the composer, with the “!” icon; the question field (#8) gets the 2px `colour/error-red` border | FR-03-09 |

## States drawn

| State | Image | Numbered image | What the user sees | FR |
|---|---|---|---|---|
| Default | [s-f03-06.png](../img/s-f03-06/s-f03-06.png) | [s-f03-06-numbered.png](../img/s-f03-06/s-f03-06-numbered.png) | Fresh conversational search screen with ready message composer at bottom. | FR-03-09, FR-03-18 |
| Empty | [s-f03-06-empty.png](../img/s-f03-06/s-f03-06-empty.png) | [s-f03-06-empty-numbered.png](../img/s-f03-06/s-f03-06-empty-numbered.png) | Empty chat with the same welcome hint and active composer as Default. | FR-03-09 |
| Loading | [s-f03-06-loading.png](../img/s-f03-06/s-f03-06-loading.png) | [s-f03-06-loading-numbered.png](../img/s-f03-06/s-f03-06-loading-numbered.png) | User's sent query bubble displayed; assistant bubble below displays “Đang tải…”; composer disabled, the button reads «Đang gửi…». | FR-03-17, MSG-05 |
| Success — results | [s-f03-06-success.png](../img/s-f03-06/s-f03-06-success.png) | [s-f03-06-success-numbered.png](../img/s-f03-06/s-f03-06-success-numbered.png) | Assistant reply containing 4 rich book cards with format labels and “Xem chi tiết sách” links. | FR-03-09, FR-03-10 |
| No match | [s-f03-06-no-match.png](../img/s-f03-06/s-f03-06-no-match.png) | [s-f03-06-no-match-numbered.png](../img/s-f03-06/s-f03-06-no-match-numbered.png) | Assistant conversational message explaining that no titles matched, suggesting alternative search angles. | FR-03-16 |
| Error — AI service unavailable | [s-f03-06-error.png](../img/s-f03-06/s-f03-06-error.png) | [s-f03-06-error-numbered.png](../img/s-f03-06/s-f03-06-error-numbered.png) | Banner error notifying AI service interruption, providing direct fallback text link to S-F03-01. | FR-03-17 |
| Error — send failed (`MSG-20`) | [s-f03-06-error-2.png](../img/s-f03-06/s-f03-06-error-2.png) | [s-f03-06-error-2-numbered.png](../img/s-f03-06/s-f03-06-error-2-numbered.png) | MSG-20 network banner with «Thử lại»; the question stays in the composer. | FR-04-20 |
| Error — empty question | [s-f03-06-error-3.png](../img/s-f03-06/s-f03-06-error-3.png) | [s-f03-06-error-3-numbered.png](../img/s-f03-06/s-f03-06-error-3-numbered.png) | The question field gets the red 2px border and the Inline error «Bạn chưa nhập câu hỏi.» appears below the composer. | FR-03-09 |

## Actions and where they go

| Element / event | User action / system event | Result / destination |
|---|---|---|
| Back navigation | Tap `<` button | Existing OPAC main menu (exit) |
| Send message (signed in) | Submit query with active reader session | stays; displays reader bubble, transitions to Loading, then Success — results / No match / Error — AI service unavailable / Error — send failed on S-F03-06 |
| Send message (signed out) | Submit query without active session | M-F00-01 (Sign-in prompt modal with MSG-02: “Bạn cần đăng nhập bằng thẻ thư viện để trò chuyện với trợ lý tìm sách.”); after sign-in through S-F00-01 / S-F00-02, returns to S-F03-06 and sends query (FR-03-18) |
| Xem chi tiết sách | Tap link on book card | OPAC Book Detail › leads to S-F01-01 (UC-01) |
| Lọc theo hình thức | Tap link in error banner | S-F03-01 (Access-format filter screen, UC-03) |
| Message composer input | Type inquiry text | stays; accepts up to 500 characters |
| Send message (empty question) | Submit an empty or whitespace-only question | stays; red field border and Inline error «Bạn chưa nhập câu hỏi.» (#16); nothing is sent |
| Thử lại (on MSG-20) | Tap «Thử lại» in the network error banner | stays; resends the last inquiry with the same send ID and shows Loading; a question already saved is not saved again, a reply already saved is shown without asking the AI Service again, and a question still being answered is waited for, not sent to the AI Service again (FR-04-20, FR-03-10) |

## Submission rules

- The idle «Gửi» button stays enabled. An empty or whitespace-only submission shows «Bạn chưa nhập câu hỏi.» below the field. The question is limited to 500 characters.
- «Để sau» keeps the chat and the question. The next valid send opens the sign-in prompt again.
- A failed send keeps the question in the composer. «Thử lại» resends it with the same send ID, so the conversation history never holds the same question twice.
- The empty-question check runs before sign-in is asked and before anything is sent; it has no FR of its own (FR-03-09).

## Open questions

None.
