# Screen Spec: S-F00-02 Verify email OTP

| Field | Value |
| --- | --- |
| Screen ID | S-F00-02 |
| Screen name | Verify email OTP |
| Actor | Reader |
| Priority | Must |
| Feature | F-04 shared sign-in (S-F00 screen grouping) |
| Activity diagrams | [AD-UC-11](../../../activity/ad-uc-11.md) |
| Mockup image | [s-f00-02.png](../img/s-f00-02/s-f00-02.png) |
| Status | Draft |
| Frame width | 360px, export 3x = 1080px |
| Wireframe source | [s-f00-02.html](../src/s-f00-02.html) |
| Author | Ha |
| UI conventions | v0.16, 04/12/2026 |
| Sequence diagram | [SD-UC-11](../../../use-case/sd-uc-11.md) |
| Use case | UC-11, [use-case inventory](../../../use-case/use-case-diagram.md) |

## 1. Purpose

**Shown when:** The card lookup succeeded and the reader must verify the emailed code, or recover from failed delivery.

**The user leaves this screen when:** A correct, unexpired, unused code signs the reader in, returns to the origin and the pending action continues automatically. Back returns to S-F00-01; Cancel returns to the origin with the pending action still waiting (D1).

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

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row). Match a number against the table for that same state. Repeated book rows reuse the first row’s component pattern; every distinct Row notice is numbered. The Password input includes its Hiện/Ẩn control, not a separate element.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 4 | Hint text | Hint text | Mã có hiệu lực trong 5 phút. | Yes | none |
| 5 | Email code | Code input | Mã xác thực | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 6 | Primary button | Primary button | Đăng nhập | Yes | none |
| 7 | Secondary button | Secondary button | Gửi mã mới | Yes | none |
| 8 | Secondary button | Secondary button | Huỷ | Yes | none |

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 4 | Hint text | Hint text | Mã có hiệu lực trong 5 phút. | Yes | none |
| 5 | Email code | Code input | Mã xác thực | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 6 | Primary button | Primary button | Đang gửi… | Yes | none |
| 7 | Secondary button | Secondary button | Gửi mã mới | Yes | none |
| 8 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 4 | Hint text | Hint text | Mã có hiệu lực trong 5 phút. | Yes | none |
| 5 | Email code | Code input | Mã xác thực !Mã chưa đúng. Bạn còn 3 lần thử. | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 6 | Inline error | Inline error | !Mã chưa đúng. Bạn còn 3 lần thử. | No | none |
| 7 | Primary button | Primary button | Đăng nhập | Yes | none |
| 8 | Secondary button | Secondary button | Gửi mã mới | Yes | none |
| 9 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Banner | Banner | Bạn đã nhập sai 5 lần. Mã này không còn dùng được, hãy bấm Gửi mã mới. | No | none |
| 4 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 5 | Email code | Code input | Mã xác thực | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 6 | Secondary button | Secondary button | Đăng nhập | Yes | none |
| 7 | Primary button | Primary button | Gửi mã mới | Yes | none |
| 8 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Banner | Banner | Mã đã hết hạn hoặc đã được sử dụng. Hãy bấm Gửi mã mới. | No | none |
| 4 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 5 | Email code | Code input | Mã xác thực | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 6 | Secondary button | Secondary button | Đăng nhập | Yes | none |
| 7 | Primary button | Primary button | Gửi mã mới | Yes | none |
| 8 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error-4 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Banner | Banner | Không gửi được mã. Hãy bấm Gửi mã mới để thử lại. | No | none |
| 4 | Email code | Code input | Mã xác thực | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 5 | Secondary button | Secondary button | Đăng nhập | Yes | none |
| 6 | Primary button | Primary button | Gửi mã mới | Yes | none |
| 7 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error-5 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Banner | Banner | Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.Thử lại | No | none |
| 4 | Secondary button | Secondary button | Thử lại | Yes | none |
| 5 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 6 | Hint text | Hint text | Mã có hiệu lực trong 5 phút. | Yes | none |
| 7 | Email code | Code input | Mã xác thực | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 8 | Primary button | Primary button | Đăng nhập | Yes | none |
| 9 | Secondary button | Secondary button | Gửi mã mới | Yes | none |
| 10 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>success — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 4 | Hint text | Hint text | Mã có hiệu lực trong 5 phút. | Yes | none |
| 5 | Email code | Code input | Mã xác thực | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 6 | Primary button | Primary button | Đăng nhập | Yes | none |
| 7 | Secondary button | Secondary button | Gửi mã mới | Yes | none |
| 8 | Secondary button | Secondary button | Huỷ | Yes | none |
| 9 | Toast | Toast | Đã gửi mã mới. | No | none |

</details>

<details>
<summary>error-6 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Screen header | Screen header | Quay lại | Yes | none |
| 2 | Screen header | Screen header | Nhập mã xác thực | Yes | none |
| 3 | Hint text | Hint text | Mã đã được gửi tới bandoc@example.com. | Yes | none |
| 4 | Hint text | Hint text | Mã có hiệu lực trong 5 phút. | Yes | none |
| 5 | Email code | Code input | Mã xác thực !Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé. | Yes | Exactly 6 digits on press; blank/format error inline. Server: 5 minutes, single use, invalidate after 5 wrong codes. |
| 6 | Inline error | Inline error | !Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé. | No | none |
| 7 | Primary button | Primary button | Đăng nhập | Yes | none |
| 8 | Secondary button | Secondary button | Gửi mã mới | Yes | none |
| 9 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

## 4. States

| State | What the user sees / trigger |
| --- | --- |
| default | Full registered email, five-minute validity, six-digit input; Đăng nhập is enabled even when blank. |
| loading | Entered code retained; disabled Primary Đang gửi…; no Skeleton. Applies to verification; resending also uses a busy send button, never a Skeleton. |
| error | Wrong code with fewer than five failed attempts; sample shows three attempts left (FR-04-19). |
| error-2 | Fifth wrong attempt: invalidate the code; disabled sign-in, Primary Gửi mã mới. |
| error-3 | Expired after five minutes or already used; Primary Gửi mã mới. |
| error-4 | Email delivery failed; no delivery/expiry hint is claimed; Primary Gửi mã mới (FR-04-16). |
| error-5 | MSG-20 and Thử lại; the entered code and current challenge are retained. |
| error-6 | Blank or malformed code submitted: Inline error; sign-in stays the enabled Primary. Local validation does not consume a server verification attempt. |
| success | Replacement code sent: Toast Đã gửi mã mới.; stay here and invalidate the old code. |
| Empty | Not applicable: an input form, not a data list. |
| Accepted | Start reader session and audit entry, return to the saved origin and automatically continue the pending action; no separate success page. |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
| --- | --- | --- | --- | --- |
| 1 | S-F00-02 › Back | Return to card entry. | Return to the linked preceding screen. | S-F00-01 |
| 2 | S-F00-02 › Email code | Enter the six-digit code received by email. | Accept numeric entry; do not verify before explicit submission. | stays |
| 3 | S-F00-02 › Sign in | Submit the code (AD-UC-11 r2). Return on acceptance. On rejection stay and show the matching branch. | Validate exactly six digits locally first; blank or malformed input shows an Inline error without consuming an incorrect-code attempt. Then verify the submitted OTP. Correct, unexpired, unused code starts a reader session, writes actor/action/time to the audit log, returns to the origin and continues the pending action automatically (D1). Otherwise show the applicable error state. | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| 4 | S-F00-02 › Send a new code | Request a new email code (AD-UC-11 d5, r3). The old one is invalidated. | Invalidate the old code and generate/email a new six-digit, five-minute, single-use code. Confirm success or show delivery failure. | stays |
| 5 | S-F00-02 › Cancel | Return to the sign-in origin (L8-01). | Return to the origin screen with the pending action kept waiting: nothing entered or shown on the origin is lost. The action is not carried out without a session; when the reader repeats it, M-F00-01 asks again (D1). | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| 6 | S-F00-02 › Try again | Retry after a network failure. | Retry the failed request while retaining displayed data and entered values (FR-04-20). | stays |

## 6. Screen-level rules

| Rule ID | Rule | Source |
| --- | --- | --- |
| SR-001 | Verify a six-digit code with a five-minute expiry and single use. | FR-04-01, FR-04-04 |
| SR-002 | Allow retry while fewer than five incorrect attempts have occurred. Show remaining attempts 4 to 1. | FR-04-17, FR-04-19 |
| SR-003 | The fifth incorrect attempt invalidates the code. Use Send a new code for recovery. | FR-04-17 |
| SR-004 | A new code invalidates the previous one. Keep the reader here after a successful resend. | FR-04-04 |
| SR-005 | A correct, unused, unexpired code starts a session, records actor/action/time, returns to the origin and continues the pending action automatically; no new success page. | FR-04-01, FR-04-12; L8-01; D1 |
| SR-006 | Show the email address the code was sent to exactly as registered, not masked. Back goes to S-F00-01; Cancel returns to the origin with the pending action still waiting (re-asked by M-F00-01 when repeated). | L8-01; D1, D2 |
| SR-007 | For email delivery failure and network failure, offer the appropriate recovery while retaining input. | FR-04-16, FR-04-20 |
| SR-008 | Primary remains enabled with blank input; validate on press. During sending use disabled Đang gửi… and no Skeleton. Send failure uses MSG-20 with Thử lại and retained input. | D92, D93; FR-04-20 |

## 7. Linked requirements

| FR ID | What this screen does for it |
| --- | --- |
| FR-04-01 | Reader sign-in or rejection. |
| FR-04-04 | Six digits, five minutes, one use and resend invalidation. |
| FR-04-16 | Email delivery failure and recovery. |
| FR-04-17 | Incorrect-code retry and invalidation on attempt five. |
| FR-04-19 | Remaining attempts. |
| FR-04-20 | Network failure and retry. |
| FR-04-12 | Sign-in audit entry. |

Trace: [UC-11](../../../use-case/use-case-diagram.md) → [AD-UC-11](../../../activity/ad-uc-11.md) → [SD-UC-11](../../../use-case/sd-uc-11.md). Navigation follows [screen-transition](../../screen-transition.md) and [usage-flow](../../usage-flow.md). Component types and messages follow [UI conventions v0.16](../../ui-conventions.md); FR definitions remain in [fr-list](../../../function-list/w1-function-list.md).

## 8. Responsive and accessibility notes

- Smallest product width is 360px. Use one 360px column with full-width primary controls and vertically stacked secondary actions.
- Use the shared token fonts, 16px input text, body 16px and small text at least 12px. Reader targets are at least 44 × 44px. Text contrast must meet ui-conventions §5.
- Error feedback has a message, icon and error styling. Use visible labels, keyboard focus rings and DOM order matching the inventory. Loading disables duplicate submissions.
- Modal focus enters the dialog, remains within it while open, and returns to its trigger on dismissal. Print is a browser-controlled exit. An accepted sign-in returns focus to the origin action.

## 9. Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f00-02).
