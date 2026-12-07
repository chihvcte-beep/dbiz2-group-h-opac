# Wireframe notes: S-F00-02 Verify email OTP

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v0.16 (numbers match the [screen spec](../specs/screen-spec-s-f00-02.md), 06/12/2026) · Author: Hà

## Elements

Numbers restart at 1 on each state image, in reading order, as in [s-f00-02.html](../src/s-f00-02.html) and the
[screen spec](../specs/screen-spec-s-f00-02.md) §3. Default state:

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard. | FR-04-04 |
| 6 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | FR-04-01 |
| 7 | Send a new code | Secondary button | «Gửi mã mới» | FR-04-04 |
| 8 | Cancel | Secondary button | «Huỷ» | BR-04 |

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; sample 482913 kept, disabled while sending. | FR-04-04 |
| 6 | Sign in | Primary button | «Đang gửi…», disabled while the code is checked (busy button, no Skeleton). | FR-04-01 |
| 7 | Send a new code | Secondary button | «Gửi mã mới» | FR-04-04 |
| 8 | Cancel | Secondary button | «Huỷ» | BR-04 |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; sample 111111, 2px error border. | FR-04-04 |
| 6 | Incorrect code | Inline error | «Mã chưa đúng. Bạn còn 3 lần thử.» The number of attempts left (4 to 1) follows the attempts made. | FR-04-17, FR-04-19 |
| 7 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | FR-04-01 |
| 8 | Send a new code | Secondary button | «Gửi mã mới» | FR-04-04 |
| 9 | Cancel | Secondary button | «Huỷ» | BR-04 |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Recovery message | Banner | Error: «Bạn đã nhập sai 5 lần. Mã này không còn dùng được, hãy bấm Gửi mã mới.» | FR-04-17 |
| 4 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard, disabled. | FR-04-04 |
| 6 | Sign in | Secondary button | «Đăng nhập», disabled: this code can no longer work. | FR-04-01 |
| 7 | Send a new code | Primary button | «Gửi mã mới» becomes the one Primary button because sign-in cannot work. | FR-04-04, FR-04-16 |
| 8 | Cancel | Secondary button | «Huỷ» | BR-04 |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Recovery message | Banner | Error: «Mã đã hết hạn hoặc đã được sử dụng. Hãy bấm Gửi mã mới.» | FR-04-01, FR-04-04 |
| 4 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard, disabled. | FR-04-04 |
| 6 | Sign in | Secondary button | «Đăng nhập», disabled: this code can no longer work. | FR-04-01 |
| 7 | Send a new code | Primary button | «Gửi mã mới» becomes the one Primary button because sign-in cannot work. | FR-04-04, FR-04-16 |
| 8 | Cancel | Secondary button | «Huỷ» | BR-04 |

</details>

<details>
<summary>error-4 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Recovery message | Banner | Error: «Không gửi được mã. Hãy bấm Gửi mã mới để thử lại.» No email line and no validity line: no code was sent. | FR-04-16 |
| 4 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard, disabled. | FR-04-04 |
| 5 | Sign in | Secondary button | «Đăng nhập», disabled: this code can no longer work. | FR-04-01 |
| 6 | Send a new code | Primary button | «Gửi mã mới» becomes the one Primary button because sign-in cannot work. | FR-04-04, FR-04-16 |
| 7 | Cancel | Secondary button | «Huỷ» | BR-04 |

</details>

<details>
<summary>error-5 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Sending failed | Banner | Error, MSG-20: «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.». | FR-04-20 |
| 4 | Try again | Secondary button | «Thử lại» inside the Banner; repeats the same send. | FR-04-20 |
| 5 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 6 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | FR-04-04 |
| 7 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; the typed code 482913 is kept. | FR-04-04 |
| 8 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | FR-04-01 |
| 9 | Send a new code | Secondary button | «Gửi mã mới» | FR-04-04 |
| 10 | Cancel | Secondary button | «Huỷ» | BR-04 |

</details>

<details>
<summary>success — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; blank, ready for the new code. | FR-04-04 |
| 6 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | FR-04-01 |
| 7 | Send a new code | Secondary button | «Gửi mã mới» | FR-04-04 |
| 8 | Cancel | Secondary button | «Huỷ» | BR-04 |
| 9 | New code sent | Toast | Success: «Đã gửi mã mới.» The old code no longer works. | FR-04-04 |

</details>

<details>
<summary>error-6 — numbers on this state image</summary>

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | FR-04-04 |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; sample 4829, 2px error border. | FR-04-04 |
| 6 | Code format error | Inline error | «Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé.» Checked on the screen; no attempt is used. | FR-04-04 |
| 7 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | FR-04-01 |
| 8 | Send a new code | Secondary button | «Gửi mã mới» | FR-04-04 |
| 9 | Cancel | Secondary button | «Huỷ» | BR-04 |

</details>

## States drawn

| State | Image | What the user sees | FR |
| --- | --- | --- | --- |
| Default | [s-f00-02.png](../img/s-f00-02/s-f00-02.png), [s-f00-02-numbered.png](../img/s-f00-02/s-f00-02-numbered.png) | MSG-10 with the registered email in full, MSG-09 and a six-digit input; «Đăng nhập» is enabled even when blank. | FR-04-04 |
| Empty | Not applicable: this is a form. | — | — |
| Loading | [s-f00-02-loading.png](../img/s-f00-02/s-f00-02-loading.png), [s-f00-02-loading-numbered.png](../img/s-f00-02/s-f00-02-loading-numbered.png) | The code stays; the Primary button reads «Đang gửi…» and is disabled; no Skeleton. | FR-04-04 |
| Error — incorrect code | [s-f00-02-error.png](../img/s-f00-02/s-f00-02-error.png), [s-f00-02-error-numbered.png](../img/s-f00-02/s-f00-02-error-numbered.png) | Inline error «Mã chưa đúng. Bạn còn 3 lần thử.» | FR-04-17, FR-04-19 |
| Error-2 — fifth incorrect code | [s-f00-02-error-2.png](../img/s-f00-02/s-f00-02-error-2.png), [s-f00-02-error-2-numbered.png](../img/s-f00-02/s-f00-02-error-2-numbered.png) | «Bạn đã nhập sai 5 lần. Mã này không còn dùng được, hãy bấm Gửi mã mới.» «Đăng nhập» is a disabled Secondary; «Gửi mã mới» is the Primary. | FR-04-17 |
| Error-3 — expired or used | [s-f00-02-error-3.png](../img/s-f00-02/s-f00-02-error-3.png), [s-f00-02-error-3-numbered.png](../img/s-f00-02/s-f00-02-error-3-numbered.png) | «Mã đã hết hạn hoặc đã được sử dụng. Hãy bấm Gửi mã mới.» Buttons as Error-2. Checked before the code: a wrong code on an expired or used OTP shows this state, not Error, and uses no attempt. | FR-04-01, FR-04-04 |
| Error-4 — code not sent | [s-f00-02-error-4.png](../img/s-f00-02/s-f00-02-error-4.png), [s-f00-02-error-4-numbered.png](../img/s-f00-02/s-f00-02-error-4-numbered.png) | «Không gửi được mã. Hãy bấm Gửi mã mới để thử lại.» No email line and no validity line. Buttons as Error-2. | FR-04-16 |
| Error-5 — sending failed | [s-f00-02-error-5.png](../img/s-f00-02/s-f00-02-error-5.png), [s-f00-02-error-5-numbered.png](../img/s-f00-02/s-f00-02-error-5-numbered.png) | MSG-20 with «Thử lại»; the entered code is kept. | FR-04-20 |
| Error-6 — code format | [s-f00-02-error-6.png](../img/s-f00-02/s-f00-02-error-6.png), [s-f00-02-error-6-numbered.png](../img/s-f00-02/s-f00-02-error-6-numbered.png) | Inline error «Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé.» after pressing «Đăng nhập» with a blank or malformed code; no attempt is used. | FR-04-04 |
| Success — new code | [s-f00-02-success.png](../img/s-f00-02/s-f00-02-success.png), [s-f00-02-success-numbered.png](../img/s-f00-02/s-f00-02-success-numbered.png) | Toast «Đã gửi mã mới.» A fresh code replaces the old one. | FR-04-04 |
| Success — accepted | Return transition | Resume the requested action at its origin. | FR-04-01 |

## Actions and where they go

| Element | User action | Goes to |
| --- | --- | --- |
| Back | Return to card entry. | S-F00-01 |
| Email code | Enter the six-digit code received by email. | stays |
| Sign in | Submit the code (AD-UC-11 r2). Return on acceptance. On rejection stay and show the matching branch. | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| Send a new code | Request a new email code (AD-UC-11 d5, r3). The old one is invalidated. | stays |
| Cancel | Return to the sign-in origin with the pending action still waiting. | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| Try again | Repeat the send after MSG-20. | stays |

## Open questions

None.
