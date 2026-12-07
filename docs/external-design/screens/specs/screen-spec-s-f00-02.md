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
| UI conventions | v1.6, 07/12/2026 |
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
| error-7 | [s-f00-02-error-7.png](../img/s-f00-02/s-f00-02-error-7.png), [s-f00-02-error-7-numbered.png](../img/s-f00-02/s-f00-02-error-7-numbered.png) |
| States overview | [s-f00-02-states.png](../img/s-f00-02/s-f00-02-states.png) |

## 3. Element inventory

One number per element, the same on every state image of [s-f00-02.html](../src/s-f00-02.html) and in [s-f00-02-notes.md](../notes/s-f00-02-notes.md). #1, #2 and #5–#8 show in every state; #3 in every state except `error-4`, #4 in every state except `error-2`, `error-3`, `error-4` and `error-7`; #9 in `error` and `error-6`; #10 in `error-2` to `error-5` and `error-7`; #11 in `error-5`; #12 in `success`. An element that appears only in some states keeps its number, so a higher number may sit above a lower one (#10 above #3).

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Back | Screen header | Chevron icon, accessible name «Quay lại». | Yes | none |
| 2 | Title | Screen header | «Nhập mã xác thực» | Yes | none |
| 3 | Email line | Hint text | MSG-10: «Mã đã được gửi tới b•••c@example.com.» Reader accounts › registered email, masked (BR-01): first and last character before «@», «•••» between them, domain in full; the sample is bandoc@example.com. Hidden in `error-4`: no code was sent. | Yes | none |
| 4 | Validity | Hint text | MSG-09: «Mã có hiệu lực trong 5 phút.» Hidden in `error-2`, `error-3`, `error-4` and `error-7`. | Yes | none |
| 5 | Email code | Code input | Label «Mã xác thực»; one field, six digits, numeric keyboard. `loading`: sample 482913 kept, disabled while sending. `error`: sample 111111, 2px error border. `error-2`, `error-3`, `error-4`: disabled. `error-5`: the typed code 482913 is kept. `success`: blank, ready for the new code. `error-6`: sample 4829, 2px error border. `error-7`: blank and enabled, for the last code sent. | Yes | Exactly 6 digits, checked on press; blank or malformed input shows #9 and uses no attempt. Server: 5 minutes, single use, invalidated after 5 wrong codes. |
| 6 | Sign in | Primary button | «Đăng nhập»; enabled even when the field is blank. `loading`: «Đang gửi…», disabled while the code is checked (busy button, no Skeleton). `error-2`, `error-3`, `error-4`: a disabled Secondary button, because this code can no longer work. | Yes | none |
| 7 | Send a new code | Secondary button | «Gửi mã mới». `error-2`, `error-3`, `error-4`: the one Primary button, because sign-in cannot work. `error-7`: a disabled Secondary button, because no new code can be sent now; it is enabled again, without reloading, at the time named in MSG-21 (FR-04-25). | Yes | none |
| 8 | Cancel | Secondary button | «Huỷ» | Yes | none |
| 9 | Code error | Inline error | Under #5. `error`: «Mã chưa đúng. Bạn còn 3 lần thử.»; the number of attempts left (4 to 1) follows the attempts made. `error-6`: «Mã xác thực gồm 6 chữ số. Bạn kiểm tra lại nhé.»; checked on the screen, no attempt is used. | No | none |
| 10 | Code message | Banner | Error, above #3. `error-2`: «Bạn đã nhập sai 5 lần. Mã này không còn dùng được, hãy bấm Gửi mã mới.» `error-3`: «Mã đã hết hạn hoặc đã được sử dụng. Hãy bấm Gửi mã mới.» `error-4`: «Không gửi được mã. Hãy bấm Gửi mã mới để thử lại.» `error-5`: MSG-20 «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» `error-7`: MSG-21 «Bạn đã yêu cầu quá nhiều mã. Nếu mã gần nhất còn hạn, bạn vẫn dùng được mã đó; mã mới yêu cầu được từ 10:00.», with the time from which a new code can be requested (sample 10:00). | No | none |
| 11 | Try again | Secondary button | «Thử lại» inside #10, in `error-5` only; repeats the same send. | No | none |
| 12 | New code sent | Toast | Success: «Đã gửi mã mới.» The old code no longer works. | No | none |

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
| error-7 | A sixth code was asked for the same card within 60 minutes, from S-F00-01 or with «Gửi mã mới»: no code is generated or sent; MSG-21 in the Banner; «Gửi mã mới» is a disabled Secondary; the code field and «Đăng nhập» stay usable, because the last code sent still works until it expires or is used (FR-04-25). At the time named in MSG-21, «Gửi mã mới» is enabled again as a Secondary and the Banner stays until the next action. The same `error-7` shows whether or not the last code still works: «Đăng nhập» checks only the code and «Gửi mã mới» checks only the limit. A code that has expired or been used meanwhile shows `error-3`, and a code cancelled after 5 wrong attempts shows `error-2`; in both, «Gửi mã mới» stays the enabled Primary and leads back to `error-7`, with the same time, until that time. |
| success | Replacement code sent: Toast Đã gửi mã mới.; stay here and invalidate the old code. |
| Empty | Not applicable: an input form, not a data list. |
| Accepted | Start reader session and audit entry, return to the saved origin and automatically continue the pending action; no separate success page. |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
| --- | --- | --- | --- | --- |
| 1 | S-F00-02 › Back | Return to card entry. | Return to the linked preceding screen. | S-F00-01 |
| 2 | S-F00-02 › Email code | Enter the six-digit code received by email. | Accept numeric entry; do not verify before explicit submission. | stays |
| 3 | S-F00-02 › Sign in | Submit the code (AD-UC-11 r2). Return on acceptance. On rejection stay and show the matching branch. | Validate exactly six digits locally first; blank or malformed input shows an Inline error without consuming an incorrect-code attempt. Then verify the submitted OTP: an expired or already used OTP is rejected first (error-3) and uses no incorrect-code attempt; only an OTP that is still active is compared with the code. A correct code for an active OTP starts a reader session, writes actor/action/time to the audit log, returns to the origin and continues the pending action automatically (FR-04-24). Otherwise show the applicable error state. | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| 4 | S-F00-02 › Send a new code | Request a new email code (AD-UC-11 d5, r3). The old one is invalidated. | If 5 codes were already generated for this card within 60 minutes, generate none and show `error-7` with the time from which a new code can be requested (FR-04-25); this also holds when the button is pressed from `error-2` or `error-3`. Otherwise invalidate the old code and generate/email a new six-digit, five-minute, single-use code. Confirm success or show delivery failure. | stays |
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
| SR-006 | Show the email address the code was sent to masked: first and last character before «@», «•••» between them, domain in full. Back goes to S-F00-01; Cancel returns to the origin with the pending action still waiting (re-asked by M-F00-01 when repeated). | BR-01, BR-04; FR-04-24; §10 Decisions |
| SR-007 | For email delivery failure and network failure, offer the appropriate recovery while retaining input. | FR-04-16, FR-04-20 |
| SR-008 | Primary remains enabled with blank input; validate on press. During sending use disabled Đang gửi… and no Skeleton. Send failure uses MSG-20 with Thử lại and retained input. | FR-04-20 |
| SR-009 | At most 5 codes per card within 60 minutes. A sixth request, from S-F00-01 or with «Gửi mã mới», generates no code and shows `error-7`; the last code sent stays valid until it expires or is used. MSG-21 names the time the oldest of the 5 codes leaves the 60-minute window; «Gửi mã mới» is enabled again at that time. The limit is checked only when a code is requested, never when a code is submitted. | FR-04-25; BR-02 |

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
| FR-04-24 | Return to the origin and continue the pending action after sign-in; «Huỷ» keeps it waiting. |
| FR-04-25 | `error-7`: no sixth code within 60 minutes; MSG-21. |

Trace: [UC-11](../../../use-case/use-case-diagram.md) → [AD-UC-11](../../../activity/ad-uc-11.md) → [SD-UC-11](../../../use-case/sd-uc-11.md). Navigation follows [screen-transition](../../screen-transition.md) and [usage-flow](../../usage-flow.md). Component types and messages follow [UI conventions v1.6](../../ui/ui-conventions.md); FR definitions remain in [fr-list](../../../function-list/w1-function-list.md).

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
| DEC-02 | Mask the email on the OTP screen? | No. The registered email is shown in full. Decided by the group. Superseded by DEC-05. | 22/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 4 MSG-10 |
| DEC-03 | In Error-4 the code could not be sent, but the email line MSG-10 says it was sent. | MSG-10 (#13) is hidden in Error-4 only; every other state of S-F00-02 keeps the full email line. Decided by Chi. Superseded by DEC-04. | 23/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 4 MSG-10; [s-f00-02-notes.md](../notes/s-f00-02-notes.md) |
| DEC-04 | DEC-03 names the email line MSG-10 as #13, a number from an earlier numbering; it is now #3. | MSG-10 (#3) is hidden in Error-4 only; every other state of S-F00-02 keeps the full email line. Same decision as DEC-03, restated with the current element number. Decided by Chi. | 07/12/2026 | Section 3 of this spec; [s-f00-02-notes.md](../notes/s-f00-02-notes.md) |
| DEC-05 | A full email on this screen tells anyone who types a valid card number the email of its owner, and new codes could be asked for without limit. | The email is shown masked (BR-01). A sixth code for the same card within 60 minutes is refused: state `error-7` with MSG-21; the last code still works (FR-04-25). Decided by Chi. | 07/12/2026 | Sections 2–7 of this spec; [s-f00-02-notes.md](../notes/s-f00-02-notes.md); [s-f00-02.html](../src/s-f00-02.html); [ui-conventions.md](../../ui/ui-conventions.md) MSG-10, MSG-21 |
| DEC-06 | In `error-7` nothing said when «Gửi mã mới» works again, MSG-21 said «sau 1 giờ» although the limit counts the last 60 minutes, and a reader whose last code expired while waiting was told by `error-3` to press a disabled button. | MSG-21 names the time the oldest of the 5 codes leaves the 60-minute window; «Gửi mã mới» is enabled again at that time without reloading. Until then, «Gửi mã mới» pressed from `error-2` or `error-3` shows `error-7` with that time. Decided by Chi. | 07/12/2026 | #7, #10, state `error-7`, interaction 4, SR-009; [s-f00-02-notes.md](../notes/s-f00-02-notes.md); [s-f00-02.html](../src/s-f00-02.html); [ui-conventions.md](../../ui/ui-conventions.md) MSG-21 (DEC-38) |
| DEC-07 | The limit is reached and the last code no longer works (expired, used, or cancelled after 5 wrong attempts): `error-3` and `error-2` show «Gửi mã mới» as the enabled Primary, `error-7` shows it disabled, and MSG-21 told the reader to use the last code. Which state and buttons show? | No new state. «Đăng nhập» checks only the code: `error-3` or `error-2`, with «Gửi mã mới» as the enabled Primary. «Gửi mã mới» checks the limit: during the limit it shows `error-7`, with «Gửi mã mới» a disabled Secondary until the time in MSG-21. In `error-7` the code field and «Đăng nhập» stay usable. MSG-21 is reworded so it holds whether or not the last code still works. Decided by Chi. | 07/12/2026 | #10, states `error-2`, `error-3`, `error-7`, SR-009; [s-f00-02-notes.md](../notes/s-f00-02-notes.md); [s-f00-02.html](../src/s-f00-02.html); [ad-uc-11.md](../../../activity/ad-uc-11.md) section 3; [ui-conventions.md](../../ui/ui-conventions.md) MSG-21 (DEC-40) |
