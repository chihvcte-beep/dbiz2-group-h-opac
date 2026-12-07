# Wireframe notes: S-F00-01 Sign in: library card number

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v0.16 (numbers match the [screen spec](../specs/screen-spec-s-f00-01.md), 06/12/2026) · Author: Hà

## Elements

Numbers restart at 1 on each state image, in reading order, as in [s-f00-01.html](../src/s-f00-01.html) and the
[screen spec](../specs/screen-spec-s-f00-01.md) §3. Default state:

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo, alt «Thư viện Quốc gia Việt Nam». | — |
| 2 | Title | Screen header | «Đăng nhập»; no Back button: «Huỷ» returns to the starting screen (D1). | FR-04-01 |
| 3 | Library card number | Text input | «Số thẻ thư viện»; reader accounts › library card number (seven digits, leading zero kept). | FR-04-01 |
| 4 | Send code | Primary button | «Gửi mã»; enabled even when the field is blank, checked on press (D93). | FR-04-01 |
| 5 | Cancel | Secondary button | «Huỷ» | L8-01 |

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | As default. | — |
| 2 | Title | Screen header | «Đăng nhập» | FR-04-01 |
| 3 | Library card number | Text input | Sample 0012345 kept, disabled while sending. | FR-04-01 |
| 4 | Send code | Primary button | «Đang gửi…», disabled (busy button, no Skeleton; D92, D93). | FR-04-01 |
| 5 | Cancel | Secondary button | «Huỷ» | L8-01 |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | As default. | — |
| 2 | Title | Screen header | «Đăng nhập» | FR-04-01 |
| 3 | Card rejection | Banner | Error, MSG-17: «Không thể đăng nhập bằng số thẻ này. Bạn kiểm tra lại số thẻ hoặc hỏi quầy thông tin ở tầng trệt nhé.» | FR-04-01, FR-04-22 |
| 4 | Library card number | Text input | The rejected number stays in the field. | FR-04-01 |
| 5 | Send code | Primary button | «Gửi mã» | FR-04-01 |
| 6 | Cancel | Secondary button | «Huỷ» | L8-01 |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | As default. | — |
| 2 | Title | Screen header | «Đăng nhập» | FR-04-01 |
| 3 | Library card number | Text input | Sample 12345, 2px error border. | FR-04-01 |
| 4 | Card format error | Inline error | «Số thẻ thư viện gồm 7 chữ số. Bạn kiểm tra lại nhé.» | FR-04-01 |
| 5 | Send code | Primary button | «Gửi mã» | FR-04-01 |
| 6 | Cancel | Secondary button | «Huỷ» | L8-01 |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | As default. | — |
| 2 | Title | Screen header | «Đăng nhập» | FR-04-01 |
| 3 | Sending failed | Banner | Error, MSG-20: «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» | FR-04-20 |
| 4 | Try again | Secondary button | «Thử lại» inside #3; repeats the same send. | FR-04-20 |
| 5 | Library card number | Text input | The typed number is kept. | FR-04-01 |
| 6 | Send code | Primary button | «Gửi mã» | FR-04-01 |
| 7 | Cancel | Secondary button | «Huỷ» | L8-01 |

</details>

## States drawn

| State | Image | What the user sees | FR |
| --- | --- | --- | --- |
| Default | [s-f00-01.png](../img/s-f00-01/s-f00-01.png), [s-f00-01-numbered.png](../img/s-f00-01/s-f00-01-numbered.png) | Card input, «Gửi mã» and «Huỷ». | FR-04-01 |
| Empty | Not applicable: this is a form. | — | — |
| Loading | [s-f00-01-loading.png](../img/s-f00-01/s-f00-01-loading.png), [s-f00-01-loading-numbered.png](../img/s-f00-01/s-f00-01-loading-numbered.png) | The card number stays; the Primary button reads «Đang gửi…» and is disabled; no Skeleton (D92, D93). | FR-04-01 |
| Error | [s-f00-01-error.png](../img/s-f00-01/s-f00-01-error.png), [s-f00-01-error-numbered.png](../img/s-f00-01/s-f00-01-error-numbered.png) | MSG-17. The same text is used for every card rejection: not found, expired, locked or no declared email; no OTP is sent (D79, D82). | FR-04-01, FR-04-22 |
| Error — format | [s-f00-01-error-2.png](../img/s-f00-01/s-f00-01-error-2.png), [s-f00-01-error-2-numbered.png](../img/s-f00-01/s-f00-01-error-2-numbered.png) | Inline error «Số thẻ thư viện gồm 7 chữ số. Bạn kiểm tra lại nhé.» after pressing «Gửi mã» with a blank or non-seven-digit value. | FR-04-01 |
| Error — sending failed | [s-f00-01-error-3.png](../img/s-f00-01/s-f00-01-error-3.png), [s-f00-01-error-3-numbered.png](../img/s-f00-01/s-f00-01-error-3-numbered.png) | MSG-20 with «Thử lại»; the card number is kept (D92). | FR-04-20 |
| Success | S-F00-02 | Card found. Open the code screen, or its send-error state if delivery failed. | FR-04-01, FR-04-16 |

## Actions and where they go

| Element | User action | Goes to |
| --- | --- | --- |
| Library card number | Enter or correct seven digits. | stays |
| Send code | Submit with «Gửi mã» (AD-UC-11 r1). Card 0012345 illustrates the valid-lookup path to S-F00-02. Rejections stay here. | S-F00-02 / stays |
| Cancel | Return to the origin with the pending action still waiting (L8-01, D1). | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC main menu (exit) |
| Try again | Repeat the send after MSG-20. | stays |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f00-01).
