# Screen Spec: S-F00-02 Verify email OTP

| Field | Value |
| --- | --- |
| Screen ID | S-F00-02 |
| Screen name | Verify email OTP |
| Actor | Reader |
| Priority | Must |
| Feature | `F-04` (shared sign-in; screen IDs `S-F00-nn`) |
| Activity diagrams | [AD-UC-11](../../../activity/ad-uc-11.md) |
| Mockup image | [s-f00-02.png](../img/s-f00-02/s-f00-02.png) |
| Status | Reviewed |
| Frame width | 360px, export 3x = 1080px |
| Wireframe source | [s-f00-02.html](../src/s-f00-02.html) |
| Wireframe notes | [s-f00-02-notes.md](../notes/s-f00-02-notes.md) (same element numbers as section 3) |
| Author | Hà |
| UI conventions | v1.0, 07/12/2026 |
| Sequence diagram | [SD-UC-11](../../../use-case/sd-uc-11.md) |
| Use case | UC-11, [use-case inventory](../../../use-case/use-case-diagram.md) |

## 1. Purpose

**Shown when:** The card lookup succeeded and the reader must verify the emailed code, or recover from failed delivery.

**The user leaves this screen when:** A correct, unexpired, unused code signs the reader in, returns to the origin and the pending action continues automatically. Back returns to S-F00-01; Cancel returns to the origin with the pending action still waiting.

## 2. Mockup

![S-F00-02](../img/s-f00-02/s-f00-02.png)

![S-F00-02 numbered](../img/s-f00-02/s-f00-02-numbered.png)

| State | Image files |
| --- | --- |
| default | [s-f00-02.png](../img/s-f00-02/s-f00-02.png), [s-f00-02-numbered.png](../img/s-f00-02/s-f00-02-numbered.png) |
| loading | [s-f00-02-loading.png](../img/s-f00-02/s-f00-02-loading.png), [s-f00-02-loading-numbered.png](../img/s-f00-02/s-f00-02-loading-numbered.png) |
| error | [s-f00-02-error.png](../img/s-f00-02/s-f00-02-error.png), [s-f00-02-error-numbered.png](../img/s-f00-02/s-f00-02-error-numbered.png) |
| error-2 | [s-f00-02-error-2.png](../img/s-f00-02/s-f00-02-error-2.png), [s-f00-02-error-2-numbered.png](../img/s-f00-02/s-f00-02-error-2-numbered.png) |
| error-3 | [s-f00-02-error-3.png](../img/s-f00-02/s-f00-02-error-3.png), [s-f00-02-error-3-numbered.png](../img/s-f00-02/s-f00-02-error-3-numbered.png) |
| error-4 | [s-f00-02-error-4.png](../img/s-f00-02/s-f00-02-error-4.png), [s-f00-02-error-4-numbered.png](../img/s-f00-02/s-f00-02-error-4-numbered.png) |
| error-5 | [s-f00-02-error-5.png](../img/s-f00-02/s-f00-02-error-5.png), [s-f00-02-error-5-numbered.png](../img/s-f00-02/s-f00-02-error-5-numbered.png) |
| success | [s-f00-02-success.png](../img/s-f00-02/s-f00-02-success.png), [s-f00-02-success-numbered.png](../img/s-f00-02/s-f00-02-success-numbered.png) |
| error-6 | [s-f00-02-error-6.png](../img/s-f00-02/s-f00-02-error-6.png), [s-f00-02-error-6-numbered.png](../img/s-f00-02/s-f00-02-error-6-numbered.png) |
| States overview | [s-f00-02-states.png](../img/s-f00-02/s-f00-02-states.png) |

## 3. Element inventory

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row). Match a number against the table for that same state; the same tables are in [s-f00-02-notes.md](../notes/s-f00-02-notes.md) and the circles in [s-f00-02.html](../src/s-f00-02.html).

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | Yes | none |
| 7 | Send a new code | Secondary button | «Gửi mã mới» | Yes | none |
| 8 | Cancel | Secondary button | «Huỷ» | Yes | none |

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; sample 482913 kept, disabled while sending. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Sign in | Primary button | «Đang gửi…», disabled while the code is checked (busy button, no Skeleton). | Yes | none |
| 7 | Send a new code | Secondary button | «Gửi mã mới» | Yes | none |
| 8 | Cancel | Secondary button | «Huỷ» | Yes | none |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; sample 111111, 2px error border. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Incorrect code | Inline error | «Mã chưa đúng. Bạn còn 3 lần thử.» The number of attempts left (4 to 1) follows the attempts made. | No | none |
| 7 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | Yes | none |
| 8 | Send a new code | Secondary button | «Gửi mã mới» | Yes | none |
| 9 | Cancel | Secondary button | «Huỷ» | Yes | none |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Recovery message | Banner | Error: «Bạn đã nhập sai 5 lần. Mã này không còn dùng được, hãy bấm Gửi mã mới.» | No | none |
| 4 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard, disabled. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Sign in | Secondary button | «Đăng nhập», disabled: this code can no longer work. | Yes | none |
| 7 | Send a new code | Primary button | «Gửi mã mới» becomes the one Primary button because sign-in cannot work. | Yes | none |
| 8 | Cancel | Secondary button | «Huỷ» | Yes | none |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Recovery message | Banner | Error: «Mã đã hết hạn hoặc đã được sử dụng. Hãy bấm Gửi mã mới.» | No | none |
| 4 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard, disabled. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Sign in | Secondary button | «Đăng nhập», disabled: this code can no longer work. | Yes | none |
| 7 | Send a new code | Primary button | «Gửi mã mới» becomes the one Primary button because sign-in cannot work. | Yes | none |
| 8 | Cancel | Secondary button | «Huỷ» | Yes | none |

</details>

<details>
<summary>error-4 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Recovery message | Banner | Error: «Không gửi được mã. Hãy bấm Gửi mã mới để thử lại.» No email line and no validity line: no code was sent. | No | none |
| 4 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard, disabled. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 5 | Sign in | Secondary button | «Đăng nhập», disabled: this code can no longer work. | Yes | none |
| 6 | Send a new code | Primary button | «Gửi mã mới» becomes the one Primary button because sign-in cannot work. | Yes | none |
| 7 | Cancel | Secondary button | «Huỷ» | Yes | none |

</details>

<details>
<summary>error-5 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Sending failed | Banner | Error, MSG-20: «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.». | No | none |
| 4 | Try again | Secondary button | «Thử lại» inside the Banner; repeats the same send. | Yes | none |
| 5 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 6 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | Yes | none |
| 7 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; the typed code 482913 is kept. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 8 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | Yes | none |
| 9 | Send a new code | Secondary button | «Gửi mã mới» | Yes | none |
| 10 | Cancel | Secondary button | «Huỷ» | Yes | none |

</details>

<details>
<summary>success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; blank, ready for the new code. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | Yes | none |
| 7 | Send a new code | Secondary button | «Gửi mã mới» | Yes | none |
| 8 | Cancel | Secondary button | «Huỷ» | Yes | none |
| 9 | New code sent | Toast | Success: «Đã gửi mã mới.» The old code no longer works. | No | none |

</details>

<details>
<summary>error-6 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới bandoc@example.com.» Reader accounts › registered email in full, not masked. | Yes | none |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard; sample 4829, 2px error border. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows the Inline error and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Code format error | Inline error | «Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé.» Checked on the screen; no attempt is used. | No | none |
| 7 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. | Yes | none |
| 8 | Send a new code | Secondary button | «Gửi mã mới» | Yes | none |
| 9 | Cancel | Secondary button | «Huỷ» | Yes | none |

</details>

## 4. States

| State | What the user sees / trigger |
| --- | --- |
| default | Full registered email, five-minute validity, six-digit input; Đăng nhập is enabled even when blank. |
| loading | Entered code retained; disabled Primary Đang gửi…; no Skeleton. Applies to verification; resending also uses a busy send button, never a Skeleton. |
| error | Wrong code with fewer than five failed attempts; sample shows three attempts left (FR-04-19). |
| error-2 | Fifth wrong attempt: invalidate the code; disabled sign-in, Primary Gửi mã mới. |
| error-3 | Expired after five minutes or already used; Primary Gửi mã mới. Checked before the code itself: any code submitted for an expired or used OTP, wrong or right, shows this state and uses no incorrect-code attempt. |
| error-4 | Email delivery failed; no delivery/expiry hint is claimed; Primary Gửi mã mới (FR-04-16). |
| error-5 | MSG-20 and Thử lại when the code could not be sent for checking (network or server error); the entered code and current challenge are retained (FR-04-20). |
| error-6 | Blank or malformed code submitted: Inline error; sign-in stays the enabled Primary. Local validation does not consume a server verification attempt. |
| success | Replacement code sent: Toast Đã gửi mã mới.; stay here and invalidate the old code. |
| Empty | Not applicable: an input form, not a data list. |
| Accepted | Start reader session and audit entry, return to the saved origin and automatically continue the pending action; no separate success page. |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
| --- | --- | --- | --- | --- |
| 1 | S-F00-02 › Back | Return to card entry. | Return to the linked preceding screen. | S-F00-01 |
| 2 | S-F00-02 › Email code | Enter the six-digit code received by email. | Accept numeric entry; do not verify before explicit submission. | stays |
| 3 | S-F00-02 › Sign in | Submit the code (AD-UC-11 r2). Return on acceptance. On rejection stay and show the matching branch. | Validate exactly six digits locally first; blank or malformed input shows an Inline error without consuming an incorrect-code attempt. Then verify the submitted OTP: an expired or already used OTP is rejected first (error-3) and uses no incorrect-code attempt; only an OTP that is still active is compared with the code. A correct code for an active OTP starts a reader session, writes actor/action/time to the audit log, returns to the origin and continues the pending action automatically. Otherwise show the applicable error state. | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| 4 | S-F00-02 › Send a new code | Request a new email code (AD-UC-11 d5, r3). The old one is invalidated. | Invalidate the old code and generate/email a new six-digit, five-minute, single-use code. Confirm success or show delivery failure. | stays |
| 5 | S-F00-02 › Cancel | Return to the sign-in origin. | Return to the origin screen with the pending action kept waiting: nothing entered or shown on the origin is lost. The action is not carried out without a session; when the reader repeats it, M-F00-01 asks again. | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| 6 | S-F00-02 › Try again | Retry after MSG-20. | Retry the failed request while retaining displayed data and entered values (FR-04-20). | stays |

## 6. Screen-level rules

| Rule ID | Rule | Source |
| --- | --- | --- |
| SR-001 | Verify a six-digit code with a five-minute expiry and single use. Check expiry and single use first: a code for an expired or used OTP is rejected with error-3 and is not counted as an incorrect attempt. | FR-04-01, FR-04-04 |
| SR-002 | Allow retry while fewer than five incorrect attempts have occurred. Show remaining attempts 4 to 1. | FR-04-17, FR-04-19 |
| SR-003 | The fifth incorrect attempt invalidates the code. Use Send a new code for recovery. | FR-04-17 |
| SR-004 | A new code invalidates the previous one. Keep the reader here after a successful resend. | FR-04-04 |
| SR-005 | A correct, unused, unexpired code starts a session, records actor/action/time, returns to the origin and continues the pending action automatically; no new success page. | FR-04-01, FR-04-12 |
| SR-006 | Show the email address the code was sent to exactly as registered, not masked. Back goes to S-F00-01; Cancel returns to the origin with the pending action still waiting (re-asked by M-F00-01 when repeated). | BR-04; §10 Decisions |
| SR-007 | For email delivery failure and network failure, offer the appropriate recovery while retaining input. | FR-04-16, FR-04-20 |
| SR-008 | Primary remains enabled with blank input; validate on press. During sending use disabled Đang gửi… and no Skeleton. Send failure uses MSG-20 with Thử lại and retained input. | FR-04-20 |

## 7. Linked requirements

| FR ID | What this screen does for it |
| --- | --- |
| FR-04-01 | Reader sign-in or rejection. |
| FR-04-04 | Six digits, five minutes, one use and resend invalidation. |
| FR-04-16 | Email delivery failure and recovery. |
| FR-04-17 | Incorrect-code retry and invalidation on attempt five. |
| FR-04-19 | Remaining attempts. |
| FR-04-20 | MSG-20, retained code and «Thử lại» after a failed send. |
| FR-04-12 | Sign-in audit entry. |

Trace: [UC-11](../../../use-case/use-case-diagram.md) → [AD-UC-11](../../../activity/ad-uc-11.md) → [SD-UC-11](../../../use-case/sd-uc-11.md). Navigation follows [screen-transition](../../screen-transition.md) and [usage-flow](../../usage-flow.md). Component types and messages follow [UI conventions v1.0](../../ui/ui-conventions.md); FR definitions remain in [fr-list](../../../function-list/w1-function-list.md).

## 8. Responsive and accessibility notes

- Smallest product width is 360px. Use one 360px column with full-width primary controls and vertically stacked secondary actions.
- Use the shared token fonts, 16px input text, body 16px and small text at least 12px. Reader targets are at least 44 × 44px. Text contrast must meet ui-conventions §5.
- Error feedback has a message, icon and error styling. Use visible labels, keyboard focus rings and DOM order matching the inventory. Loading disables duplicate submissions.
- Modal focus enters the dialog, remains within it while open, and returns to its trigger on dismissal. Print is a browser-controlled exit. An accepted sign-in returns focus to the origin action.

## 9. Open questions

None.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Show the number of attempts left? | Yes: after each wrong code the screen shows the attempts left, 4 down to 1 (FR-04-19), in the format of ui-conventions section 2. Decided by Chi. | 14/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 2 |
| DEC-02 | Mask the email on the OTP screen? | No. The registered email is shown in full. Decided by the group. | 22/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 4 MSG-10 |
| DEC-03 | In Error-4 the code could not be sent, but the email line MSG-10 says it was sent. | MSG-10 (#13) is hidden in Error-4 only; every other state of S-F00-02 keeps the full email line. Decided by Chi. | 23/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 4 MSG-10; [s-f00-02-notes.md](../notes/s-f00-02-notes.md) |
