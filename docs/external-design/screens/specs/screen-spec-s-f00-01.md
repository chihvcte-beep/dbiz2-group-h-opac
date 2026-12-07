# Screen Spec: S-F00-01 Sign in: library card number

| Field | Value |
| --- | --- |
| Screen ID | S-F00-01 |
| Screen name | Sign in: library card number |
| Actor | Reader |
| Priority | Must |
| Feature | `F-04` (shared sign-in; screen IDs `S-F00-nn`) |
| Activity diagrams | [AD-UC-11](../../../activity/ad-uc-11.md) |
| Mockup image | [s-f00-01.png](../img/s-f00-01/s-f00-01.png) |
| Status | Reviewed |
| Frame width | 360px, export 3x = 1080px |
| Wireframe source | [s-f00-01.html](../src/s-f00-01.html) · modal M-F00-01: [m-f00-01.html](../src/m-f00-01.html) |
| Wireframe notes | [s-f00-01-notes.md](../notes/s-f00-01-notes.md), [m-f00-01-notes.md](../notes/m-f00-01-notes.md) (same element numbers as section 3) |
| Author | Hà |
| UI conventions | v1.5, 07/12/2026 |
| Sequence diagram | [SD-UC-11](../../../use-case/sd-uc-11.md) |
| Use case | UC-11, [use-case inventory](../../../use-case/use-case-diagram.md) |

## 1. Purpose

**Shown when:** A reader without a session requests a protected action or chooses Sign in on the existing OPAC main menu.

**The user leaves this screen when:** The card is found and S-F00-02 opens, or Cancel returns to the sign-in origin.

## 2. Mockup

![S-F00-01](../img/s-f00-01/s-f00-01.png)

![S-F00-01 numbered](../img/s-f00-01/s-f00-01-numbered.png)

| State | Image files |
| --- | --- |
| default | [s-f00-01.png](../img/s-f00-01/s-f00-01.png), [s-f00-01-numbered.png](../img/s-f00-01/s-f00-01-numbered.png) |
| loading | [s-f00-01-loading.png](../img/s-f00-01/s-f00-01-loading.png), [s-f00-01-loading-numbered.png](../img/s-f00-01/s-f00-01-loading-numbered.png) |
| error | [s-f00-01-error.png](../img/s-f00-01/s-f00-01-error.png), [s-f00-01-error-numbered.png](../img/s-f00-01/s-f00-01-error-numbered.png) |
| error-2 | [s-f00-01-error-2.png](../img/s-f00-01/s-f00-01-error-2.png), [s-f00-01-error-2-numbered.png](../img/s-f00-01/s-f00-01-error-2-numbered.png) |
| error-3 | [s-f00-01-error-3.png](../img/s-f00-01/s-f00-01-error-3.png), [s-f00-01-error-3-numbered.png](../img/s-f00-01/s-f00-01-error-3-numbered.png) |
| States overview | [s-f00-01-states.png](../img/s-f00-01/s-f00-01-states.png) |

### Modal images

![M-F00-01](../img/m-f00-01/m-f00-01.png)

| State | Image files |
| --- | --- |
| default | [m-f00-01.png](../img/m-f00-01/m-f00-01.png), [m-f00-01-numbered.png](../img/m-f00-01/m-f00-01-numbered.png) |
| chatbot | [m-f00-01-chatbot.png](../img/m-f00-01/m-f00-01-chatbot.png), [m-f00-01-chatbot-numbered.png](../img/m-f00-01/m-f00-01-chatbot-numbered.png) |
| recommendations | [m-f00-01-recommendations.png](../img/m-f00-01/m-f00-01-recommendations.png), [m-f00-01-recommendations-numbered.png](../img/m-f00-01/m-f00-01-recommendations-numbered.png) |
| States overview | [m-f00-01-states.png](../img/m-f00-01/m-f00-01-states.png) |

## 3. Element inventory

One number per element, the same on every state image of [s-f00-01.html](../src/s-f00-01.html) and in [s-f00-01-notes.md](../notes/s-f00-01-notes.md). #1–#5 show in every state; #6 in `error` and `error-3`, #7 in `error-3` only, #8 in `error-2` only. An element that appears only in some states keeps its number, so a higher number may sit above a lower one (#6 above #3).

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../../ui/assets/logo-nlv.png). | Yes | none |
| 2 | Title | Screen header | «Đăng nhập»; no Back button: «Huỷ» returns to the starting screen. | Yes | none |
| 3 | Library card number | Text input | Label «Số thẻ thư viện»; numeric keyboard; reader accounts › library card number. `loading`: sample 0012345 kept, disabled while sending. `error`: the rejected number stays in the field. `error-2`: sample 12345, 2px error border. `error-3`: the typed number is kept. | Yes | Exactly 7 digits; retain leading zero; no spaces. Checked on press. |
| 4 | Send code | Primary button | «Gửi mã»; enabled even when the field is blank. `loading`: «Đang gửi…», disabled while the card lookup is sent (busy button). | Yes | none |
| 5 | Cancel | Secondary button | «Huỷ» | Yes | none |
| 6 | Sign-in error | Banner | Error, above #3. `error`: MSG-17 «Không thể đăng nhập bằng số thẻ này. Bạn kiểm tra lại số thẻ hoặc hỏi quầy thông tin ở tầng trệt nhé.», one text for every rejection: card not found, expired, locked or without a declared email (FR-04-01, FR-04-22). `error-3`: MSG-20 «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» (FR-04-20). | No | none |
| 7 | Try again | Secondary button | «Thử lại» inside #6, in `error-3` only; repeats the same send. | No | none |
| 8 | Card format error | Inline error | «Số thẻ thư viện gồm 7 chữ số. Bạn kiểm tra lại nhé.» under #3, in `error-2` only. Shown on press when the field is blank or not seven digits. | No | none |

### 3.1 Modal M-F00-01

One number per element, the same on the three variant images; only the message (#2) changes.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Title | Modal | «Đăng nhập để tiếp tục?» | Yes | none |
| 2 | Message | Modal | `default`: MSG-01 «Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.» `chatbot`: MSG-02 «Bạn cần đăng nhập bằng thẻ thư viện để trò chuyện với trợ lý tìm sách.» `recommendations`: MSG-03 «Gợi ý riêng cho bạn cần tài khoản thẻ thư viện. Hãy đăng nhập để xem.» | Yes | none |
| 3 | Sign in | Primary button | «Đăng nhập» | Yes | none |
| 4 | Not now | Secondary button | «Để sau» | Yes | none |

Same title «Đăng nhập để tiếp tục?» and actions «Đăng nhập» / «Để sau» in all three variants; the same table is in [m-f00-01-notes.md](../notes/m-f00-01-notes.md). The modal is centred, 328px wide; Esc closes it like «Để sau». Exact bodies are in §4. Shared by S-F01-01, S-F02-01, S-F02-02, S-F03-02, S-F03-03, S-F03-06 and S-F03-07. Other specs may keep linking to this §3.1.

## 4. States

| State | What the user sees / trigger |
| --- | --- |
| default | Blank seven-digit card input; Gửi mã remains enabled. |
| loading | Submitted card retained; disabled Primary Đang gửi…; no Skeleton. |
| error | MSG-17 for every rejected card: not found (FR-04-01), or found but expired, locked or without a declared email (FR-04-22). No OTP is sent; never disclose account existence or rejection reason. |
| error-2 | Inline format error after submission of a blank or non-seven-digit value. Leading zeros are preserved. |
| error-3 | MSG-20 and Thử lại when the card lookup could not be sent (network or server error); submitted card remains in its field (FR-04-20). |
| Empty | Not applicable: an input form, not a data list. |
| Accepted | Open S-F00-02, or its email-delivery-error state, or its `error-7` state when 5 codes were already sent for the card within 60 minutes (FR-04-25); no separate success page. |

### Modal states

| State | What the user sees / trigger |
| --- | --- |
| default | MSG-01: Bạn cần đăng nhập bằng thẻ thư viện để làm việc này. |
| chatbot | MSG-02: Bạn cần đăng nhập bằng thẻ thư viện để trò chuyện với trợ lý tìm sách. |
| recommendations | MSG-03: Gợi ý riêng cho bạn cần tài khoản thẻ thư viện. Hãy đăng nhập để xem. |
| Empty / loading / error / success | Not applicable: the modal only offers Sign in or Not now. |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
| --- | --- | --- | --- | --- |
| 1 | S-F00-01 › Library card number | Enter or correct seven digits. | Keep the number as text, including its leading zero. | stays |
| 2 | S-F00-01 › Send code | Submit with Send code (AD-UC-11 r1). Card 0012345 illustrates the valid-lookup path to S-F00-02. Rejections stay here. | Validate seven digits, request card lookup. On match request OTP and open S-F00-02; when 5 codes were already generated for this card within 60 minutes, generate none and open S-F00-02 in `error-7` (FR-04-25). On rejection (card not found, expired, locked or without an email) send no OTP, show MSG-17 and stay (FR-04-22). Failed email delivery is shown on S-F00-02. | S-F00-02 / stays |
| 3 | S-F00-01 › Cancel | Return to the origin. | Return to the origin screen with the pending action kept waiting: nothing entered or shown on the origin is lost (e.g. a typed review). The action is not carried out without a session; when the reader repeats it, M-F00-01 asks again. | S-F01-01 / S-F02-01 / S-F02-02 / S-F03-02 / S-F03-03 / S-F03-06 / S-F03-07 / Existing OPAC entry page (exit) |
| 4 | S-F00-01 › Try again | Retry after a network failure. | Retry the failed request while retaining displayed data and entered values (FR-04-20). | stays |
| 5 | M-F00-01 › Sign in | Open reader sign-in. After OTP acceptance return to the origin and continue the requested action. | Save the origin Screen ID and the pending action, close the shared prompt and open the library-card form. No code is verified by this modal. When S-F00-02 accepts the code, the reader returns to the origin and the pending action continues automatically (FR-04-24). | S-F00-01 |
| 6 | M-F00-01 › Not now | Close and end the pending request. | Dismiss M-F00-01 and end the pending request, leaving the origin visible. | stays |

## 6. Screen-level rules

| Rule ID | Rule | Source |
| --- | --- | --- |
| SR-001 | A card number is a seven-digit string. Keep a leading zero. | ui-conventions §2; FR-04-01 |
| SR-002 | Use one generic rejection, MSG-17, for every unsuccessful card lookup: card not found, expired, locked or without a declared email. Never reveal card existence or the reason in the rejection text. | AD-UC-11 question 4; FR-04-01, FR-04-22 |
| SR-003 | A valid card lookup advances to S-F00-02. Success has no separate page. | AD-UC-11 d1; [screen-transition.md](../../screen-transition.md) |
| SR-004 | Keep the sign-in origin and the pending action through OTP and Cancel. After the OTP is accepted, return to the origin and continue the pending action automatically. On Cancel, return to the origin with the pending action still waiting and nothing on screen lost; it runs only after a valid sign-in, so repeating it re-opens M-F00-01. | FR-04-08, FR-04-24 |
| SR-005 | M-F00-01 uses MSG-01, MSG-02 or MSG-03 verbatim. Not now ends the request at the origin. | ui-conventions §4; FR-04-08, FR-03-18, FR-03-21 |
| SR-006 | Keep entered data on a failed request and offer retry. | FR-04-20 |
| SR-007 | Primary remains enabled with blank input; validate on press. During sending use disabled Đang gửi… and no Skeleton. Send failure uses MSG-20 with Thử lại and retained input. | FR-04-20 |

## 7. Linked requirements

| FR ID | What this screen does for it |
| --- | --- |
| FR-04-01 | Card lookup and OTP handoff. |
| FR-04-22 | Rejects a card that is expired, locked or without a declared email with MSG-17, the same message as a card that is not found. |
| FR-04-08 | Shared protected-action sign-in prompt. |
| FR-03-18 | MSG-02 chatbot sign-in wording. |
| FR-03-21 | MSG-03 recommendations sign-in wording. |
| FR-04-16 | Handoff to OTP email-delivery failure. |
| FR-04-20 | Retain data and retry after network failure. |
| FR-04-24 | Keeps the origin and the pending action through sign-in and «Huỷ». |
| FR-04-25 | A sixth code within 60 minutes is refused; S-F00-02 opens in `error-7`. |

Trace: [UC-11](../../../use-case/use-case-diagram.md) → [AD-UC-11](../../../activity/ad-uc-11.md) → [SD-UC-11](../../../use-case/sd-uc-11.md). Navigation follows [screen-transition](../../screen-transition.md) and [usage-flow](../../usage-flow.md). Component types and messages follow [UI conventions v1.5](../../ui/ui-conventions.md); FR definitions remain in [fr-list](../../../function-list/w1-function-list.md).

Shared modal entry traces: [AD-UC-04](../../../activity/ad-uc-04.md) / [SD-UC-04](../../../use-case/sd-uc-04.md), [AD-UC-07](../../../activity/ad-uc-07.md) / [SD-UC-07](../../../use-case/sd-uc-07.md), [AD-UC-08](../../../activity/ad-uc-08.md) / [SD-UC-08](../../../use-case/sd-uc-08.md), [AD-UC-09](../../../activity/ad-uc-09.md) / [SD-UC-09](../../../use-case/sd-uc-09.md), [AD-UC-12](../../../activity/ad-uc-12.md) / [SD-UC-12](../../../use-case/sd-uc-12.md), [AD-UC-14](../../../activity/ad-uc-14.md) / [SD-UC-14](../../../use-case/sd-uc-14.md).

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
| DEC-01 | How does a reader answer "Sign in now?", and where does the reader land afterwards? | One shared modal M-F00-01 «Đăng nhập để tiếp tục?» opens on the screen where the reader asked, on every entry screen. «Đăng nhập» opens S-F00-01; «Để sau» ends the request. After the code is accepted the reader returns to the starting screen and the pending action continues (BR-04). Confirmed by the group on 22/11/2026. | 08/11/2026 | [screen-spec-s-f00-02.md](screen-spec-s-f00-02.md); [m-f00-01-notes.md](../notes/m-f00-01-notes.md); [screen-transition.md](../../screen-transition.md); AD-UC-04, 07, 08, 09, 12, 14 `d1` |
