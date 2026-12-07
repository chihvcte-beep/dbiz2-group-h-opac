# Wireframe notes: S-F00-02 Verify email OTP

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v1.5 (numbers match the [screen spec](../specs/screen-spec-s-f00-02.md), 06/12/2026) · Author: Hà

## Elements

One number per element, the same on every state image of [s-f00-02.html](../src/s-f00-02.html) and in the
[screen spec](../specs/screen-spec-s-f00-02.md) §3, which says in which states each number shows.

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | [screen-transition.md](../../screen-transition.md) |
| 2 | Title | Screen header | «Nhập mã xác thực» | FR-04-01 |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới b•••c@example.com.» Reader accounts › registered email, masked (BR-01). Not shown in Error-4. | FR-04-04 |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» Not shown in Error-2, Error-3, Error-4 and Error-7. | FR-04-04 |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard. Disabled while sending and in Error-2, Error-3 and Error-4. | FR-04-04 |
| 6 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. «Đang gửi…» while sending; a disabled Secondary button in Error-2, Error-3 and Error-4. | FR-04-01 |
| 7 | Send a new code | Secondary button | «Gửi mã mới»; the one Primary button in Error-2, Error-3 and Error-4; a disabled Secondary in Error-7, enabled again at the time named in MSG-21. | FR-04-04, FR-04-16, FR-04-25 |
| 8 | Cancel | Secondary button | «Huỷ» | FR-04-24 |
| 9 | Code error | Inline error | «Mã chưa đúng. Bạn còn 3 lần thử.» (Error) or «Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé.» (Error-6). | FR-04-17, FR-04-19, FR-04-04 |
| 10 | Code message | Banner | Error: the Error-2, Error-3, Error-4 recovery texts or MSG-20 (Error-5) or MSG-21 (Error-7), as listed in the spec. | FR-04-17, FR-04-01, FR-04-16, FR-04-20, FR-04-25 |
| 11 | Try again | Secondary button | «Thử lại» inside #10 after MSG-20; repeats the same send. | FR-04-20 |
| 12 | New code sent | Toast | Success: «Đã gửi mã mới.» The old code no longer works. | FR-04-04 |

## States drawn

| State | Image | What the user sees | FR |
| --- | --- | --- | --- |
| Default | [s-f00-02.png](../img/s-f00-02/s-f00-02.png), [s-f00-02-numbered.png](../img/s-f00-02/s-f00-02-numbered.png) | MSG-10 with the registered email masked, MSG-09 and a six-digit input; «Đăng nhập» is enabled even when blank. | FR-04-04 |
| Empty | Not applicable: this is a form. | — | — |
| Loading | [s-f00-02-loading.png](../img/s-f00-02/s-f00-02-loading.png), [s-f00-02-loading-numbered.png](../img/s-f00-02/s-f00-02-loading-numbered.png) | The code stays; the Primary button reads «Đang gửi…» and is disabled; no Skeleton. | FR-04-04 |
| Error — incorrect code | [s-f00-02-error.png](../img/s-f00-02/s-f00-02-error.png), [s-f00-02-error-numbered.png](../img/s-f00-02/s-f00-02-error-numbered.png) | Inline error «Mã chưa đúng. Bạn còn 3 lần thử.» | FR-04-17, FR-04-19 |
| Error-2 — fifth incorrect code | [s-f00-02-error-2.png](../img/s-f00-02/s-f00-02-error-2.png), [s-f00-02-error-2-numbered.png](../img/s-f00-02/s-f00-02-error-2-numbered.png) | «Bạn đã nhập sai 5 lần. Mã này không còn dùng được, hãy bấm Gửi mã mới.» «Đăng nhập» is a disabled Secondary; «Gửi mã mới» is the Primary. | FR-04-17 |
| Error-3 — expired or used | [s-f00-02-error-3.png](../img/s-f00-02/s-f00-02-error-3.png), [s-f00-02-error-3-numbered.png](../img/s-f00-02/s-f00-02-error-3-numbered.png) | «Mã đã hết hạn hoặc đã được sử dụng. Hãy bấm Gửi mã mới.» Buttons as Error-2. Checked before the code: a wrong code on an expired or used OTP shows this state, not Error, and uses no attempt. | FR-04-01, FR-04-04 |
| Error-4 — code not sent | [s-f00-02-error-4.png](../img/s-f00-02/s-f00-02-error-4.png), [s-f00-02-error-4-numbered.png](../img/s-f00-02/s-f00-02-error-4-numbered.png) | «Không gửi được mã. Hãy bấm Gửi mã mới để thử lại.» No email line and no validity line. Buttons as Error-2. | FR-04-16 |
| Error-5 — sending failed | [s-f00-02-error-5.png](../img/s-f00-02/s-f00-02-error-5.png), [s-f00-02-error-5-numbered.png](../img/s-f00-02/s-f00-02-error-5-numbered.png) | MSG-20 with «Thử lại»; the entered code is kept. | FR-04-20 |
| Error-6 — code format | [s-f00-02-error-6.png](../img/s-f00-02/s-f00-02-error-6.png), [s-f00-02-error-6-numbered.png](../img/s-f00-02/s-f00-02-error-6-numbered.png) | Inline error «Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé.» after pressing «Đăng nhập» with a blank or malformed code; no attempt is used. | FR-04-04 |
| Error-7 — too many codes | [s-f00-02-error-7.png](../img/s-f00-02/s-f00-02-error-7.png), [s-f00-02-error-7-numbered.png](../img/s-f00-02/s-f00-02-error-7-numbered.png) | MSG-21 with the time from which a new code can be requested (sample 10:00); no new code is sent; «Gửi mã mới» is a disabled Secondary until that time; the code field and «Đăng nhập» stay usable for the last code. The same state shows when the last code no longer works: «Đăng nhập» then leads to Error-3 or Error-2, and «Gửi mã mới» there back to this state. | FR-04-25 |
| Success — new code | [s-f00-02-success.png](../img/s-f00-02/s-f00-02-success.png), [s-f00-02-success-numbered.png](../img/s-f00-02/s-f00-02-success-numbered.png) | Toast «Đã gửi mã mới.» A fresh code replaces the old one. | FR-04-04 |
| Success — accepted | Return transition | Resume the requested action at its origin. | FR-04-01, FR-04-24 |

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
