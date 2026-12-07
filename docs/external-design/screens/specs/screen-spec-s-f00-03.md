# Screen Spec: S-F00-03 Staff sign in

| Field | Value |
|---|---|
| Screen ID | `S-F00-03` |
| Screen name | Staff sign in |
| Actor | On-site Staff |
| Priority | Must |
| Feature | `F-04` (shared sign-in; screen IDs `S-F00-nn`, see [screen-list.md](../../screen-list.md)) |
| Activity diagrams | [AD-UC-10](../../../activity/ad-uc-10.md), [AD-UC-13](../../../activity/ad-uc-13.md) |
| Mockup image | [s-f00-03.png](../img/s-f00-03/s-f00-03.png) |
| Status | Reviewed |
| Frame width | 1280px |
| Wireframe source | [s-f00-03.html](../src/s-f00-03.html) (centred Sign-in card; replaces the S-F00-03 page of the draw.io wireframe, removed 03/12/2026) |
| Wireframe notes | [s-f00-03-notes.md](../notes/s-f00-03-notes.md) (same element numbers as section 3) |
| Wireframe author | Ha |
| Screen spec author | Linh |
| UI conventions | v1.6 |

## 1. Purpose

**Shown when:** On-site Staff open the staff-page address without a valid staff session and need to sign in with their internal library account, or after they choose `Đăng xuất` on a staff screen (`S-F04-01`, `S-F02-03`, `S-F02-04`; FR-04-21), or when a staff screen finds that the account or its staff role has been withdrawn: the session has ended and this screen opens in its Default state (FR-04-23).

**The user leaves this screen when:** The internal library account is accepted and the staff role is verified; a valid staff session starts and `S-F04-01` opens. If credentials are rejected or the request fails, the staff member remains on this screen and can retry.

## 2. Mockup

![S-F00-03](../img/s-f00-03/s-f00-03.png)

![S-F00-03 numbered](../img/s-f00-03/s-f00-03-numbered.png)

| State | Image |
|---|---|
| Default | [s-f00-03.png](../img/s-f00-03/s-f00-03.png); [s-f00-03-numbered.png](../img/s-f00-03/s-f00-03-numbered.png) |
| Empty | Not applicable: this is a credential-entry form. |
| Loading | [s-f00-03-loading.png](../img/s-f00-03/s-f00-03-loading.png); [s-f00-03-loading-numbered.png](../img/s-f00-03/s-f00-03-loading-numbered.png) |
| Error — rejected credentials / missing staff role | [s-f00-03-error.png](../img/s-f00-03/s-f00-03-error.png); [s-f00-03-error-numbered.png](../img/s-f00-03/s-f00-03-error-numbered.png) |
| Error-2 — sending failed (MSG-20) | [s-f00-03-error-2.png](../img/s-f00-03/s-f00-03-error-2.png); [s-f00-03-error-2-numbered.png](../img/s-f00-03/s-f00-03-error-2-numbered.png) |
| Success | `S-F04-01` (navigation outcome; no separate success screen) |

Use [ui-conventions.md](../../ui/ui-conventions.md) v1.6 §§3–6 for components, labels, messages, and design tokens. Staff frame: 1280px, exported at 1x.

**All images (exported from the HTML source on 03/12/2026, [ui-conventions.md](../../ui/ui-conventions.md) §8):** [s-f00-03-error-2-numbered](../img/s-f00-03/s-f00-03-error-2-numbered.png) · [s-f00-03-error-2](../img/s-f00-03/s-f00-03-error-2.png) · [s-f00-03-error-numbered](../img/s-f00-03/s-f00-03-error-numbered.png) · [s-f00-03-error](../img/s-f00-03/s-f00-03-error.png) · [s-f00-03-loading-numbered](../img/s-f00-03/s-f00-03-loading-numbered.png) · [s-f00-03-loading](../img/s-f00-03/s-f00-03-loading.png) · [s-f00-03-numbered](../img/s-f00-03/s-f00-03-numbered.png) · [s-f00-03-states](../img/s-f00-03/s-f00-03-states.png) · [s-f00-03](../img/s-f00-03/s-f00-03.png)

## 3. Element inventory

One number per element, the same on every state image of [s-f00-03.html](../src/s-f00-03.html) and in [s-f00-03-notes.md](../notes/s-f00-03-notes.md); #7 and #8 appear only in the error states. The Password input (#4) and its `Hiện` / `Ẩn` Text button (#5) are numbered separately.

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Client logo | Brand header | Logo of the National Library of Vietnam ([logo-nlv.png](../../ui/assets/logo-nlv.png)), 32px high, at the top of the Sign-in card, centred; alt text «Thư viện Quốc gia Việt Nam» | Yes | none |
| 2 | Title | Sign-in card | `Đăng nhập nhân viên` | Yes | Static text, centred at the top of the Sign-in card; no Screen header bar on this screen. |
| 3 | Staff account | Text input | `Staff accounts` › staff account name; sample account shown in the wireframe: `staff.lan`. | Yes | Required. Authenticate against the internal library staff accounts; no additional client-side format rule is specified. |
| 4 | Password | Password input | Internal library account password (masked). | Yes | Required. Verify against the internal library account; no additional client-side format rule is specified. |
| 5 | Show password | Text button | `Hiện` / `Ẩn` inside the Password input (#4). | No | Toggles password visibility only; must not alter the entered value. |
| 6 | Sign in | Primary button | `Đăng nhập`. | Yes | Submits credentials; remains enabled when fields are blank and validates on press. While sending, displays `Đang gửi…` and is disabled. |
| 7 | Sign-in error | Banner | Error. State `error` (rejected credentials or missing staff role): `Không thể đăng nhập. Bạn kiểm tra thông tin tài khoản rồi thử lại.` State `error-2` (sending failed): `MSG-20` — `Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.` | No | Show the generic rejection for both invalid credentials and missing staff role. Show `MSG-20` for a failed submission. |
| 8 | Try again | Secondary button | `Thử lại` inside #7, in state `error-2` only. | No | Repeats the same send; retain the entered account and password. |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | One Sign-in card centred horizontally and vertically in the frame: logo, `Đăng nhập nhân viên`, the staff-account field, masked password field, `Hiện` / `Ẩn` password visibility control, and `Đăng nhập`. | Staff open the staff-page address without a valid staff session, choose `Đăng xuất` (FR-04-21), or a staff screen finds the staff role withdrawn (FR-04-23). |
| Empty (no data) | Not applicable: this is a credential-entry form, not a data list. Blank fields belong to the Default state. | — |
| Loading | The Primary button reads `Đang gửi…` and is disabled while credentials and staff role are checked; no Skeleton. | Staff submit `Đăng nhập`. |
| Error | Rejected credentials or missing staff role use the same generic message: `Không thể đăng nhập. Bạn kiểm tra thông tin tài khoản rồi thử lại.` The account name stays; the staff can try again. | Credential/role verification is rejected (FR-04-18). |
| Error-2 | `MSG-20` and `Thử lại`; the entered account and password are retained. | The submission could not be sent (network or server error; FR-04-20). |
| Success / confirmation | No success toast or separate success screen. A valid staff session starts and `S-F04-01` opens. | Internal account is valid and has the staff role. |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Staff account and Password | Enter internal library credentials. | Store the values for the sign-in attempt; keep the password masked unless the visibility toggle is enabled. | stays |
| 2 | Show password | Toggle `Hiện` / `Ẩn`. | Show or mask the password without changing its value. | stays |
| 3 | Sign in | Submit or retry with `Đăng nhập` (AD-UC-10 `a3`; AD-UC-13 `a2`, `d1`). | Check the internal account and staff role. If accepted, start a valid staff session and write an audit entry (actor, action, time); otherwise show the generic rejection message and write no audit entry. | `S-F04-01` on success; stays on rejection |
| 4 | Try again | Select `Thử lại` after `MSG-20`. | Retry the failed request and retain the entered account and password. | stays |

The wireframe uses `staff.lan` and a non-empty sample password as synthetic preview data; this is not a production credential.

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | Staff sign-in uses the internal library account, not the reader library-card sign-in flow. | FR-04-07; AD-UC-10 `a3`; AD-UC-13 `a2` |
| SR-002 | A staff session is created only after the internal account is accepted and the staff role is verified. | FR-04-07; FR-04-08 |
| SR-003 | A wrong account and an account without the staff role must produce the same user-facing rejection message; do not disclose which condition failed. | FR-04-18; AD-UC-10 `d1`; AD-UC-13 `d1` |
| SR-004 | The user may retry after rejection. | FR-04-18; AD-UC-10 `d1`; AD-UC-13 `d1` |
| SR-005 | A failed submission uses the shared `MSG-20` wording and `Thử lại` action; retain the entered account and password. | FR-04-20; [ui-conventions.md](../../ui/ui-conventions.md) §4; S-F00-03 wireframe notes |
| SR-006 | While credentials and role are being checked, show `Đang gửi…` on the disabled Primary button; do not show a Skeleton. | FR-04-07; [ui-conventions.md](../../ui/ui-conventions.md) §4 |
| SR-007 | Do not add Forgot password, Remember me, registration, or other unrequested controls. | FR-04-07; W0 Table 3 (online accounts cut) |
| SR-008 | After sign-in the staff session does not time out: staff stay signed in until they choose `Đăng xuất` on a staff screen, which ends the session and opens this screen. This screen also opens when a later role check finds that the staff role has been withdrawn; the session has then ended. | FR-04-21; FR-04-23 |
| SR-009 | A successful staff sign-in writes an audit entry with actor, action and time, right after the staff session starts. This has no user interface. A rejected sign-in writes no audit entry. | FR-04-12; AD-UC-10 `s15`; AD-UC-13 `s12` |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-04-07 | Accepts and verifies an internal library staff account; successful verification starts a staff session and opens `S-F04-01`. |
| FR-04-08 | Supports the staff-session access gate: staff without a valid session are sent to this screen. |
| FR-04-12 | A successful staff sign-in writes an audit entry. |
| FR-04-18 | Rejects invalid credentials or a missing staff role with one generic message and allows retry. |
| FR-04-20 | Handles a failed submission with `MSG-20` and the `Thử lại` action. |
| FR-04-21 | Destination of `Đăng xuất` on staff screens; the staff session started here stays valid until then. |
| FR-04-23 | Destination when a staff screen finds the account or its staff role withdrawn: the session has ended and this screen opens. |

## 8. Responsive and accessibility notes

- Design/export frame: 1280px for Staff (1x). Staff screens are supported from 1280px, the design frame; narrower widths, tablets and phones are not supported ([ui-conventions.md](../../ui/ui-conventions.md), Responsive section).
- Staff frame: 1280px, exported at 1x. The Sign-in card (max 400px) stays centred horizontally and vertically at every supported width.
- Keep visible labels above both input fields; placeholder text must not replace a label.
- Password visibility must be communicated through the `Hiện` / `Ẩn` text control, not colour alone. The control is named «Hiện mật khẩu» / «Ẩn mật khẩu» for screen readers and has no pressed state ([ui-conventions.md](../../ui/ui-conventions.md) §3 Password input).
- Provide a visible 2px focus ring on every interactive element; staff must be able to use the keyboard.
- Text contrast: at least 4.5:1; input/control borders: at least 3:1.
- Staff input and control height: 40px; labels and button text: 14px; title: 24px, per [ui-conventions.md](../../ui/ui-conventions.md) v1.6 §6. Primary button uses solid `colour/brand-red` (#8B0000) with white text; error Banner uses `colour/error-red` (#C62828) with light error background and icon. Do not use unlisted Draw.io colours.

## 9. Open questions

None.

---

## Completion checklist

- [x] The mockup paths follow the Screen ID naming convention.
- [x] All mockup exports have been corrected to v1.0 tokens and verified at 1280px width. (re-exported from the HTML with ui-tokens.css at 1280px and checked, 03/12/2026)
- [x] Default, Loading, rejection Error and network Error state images have been verified. (re-exported from the HTML with ui-tokens.css at 1280px and checked, 03/12/2026)
- [x] Every element in Ha's notes appears in the element inventory with the same `#`, name and component type as the circles in the HTML (realigned 06/12/2026).
- [x] Every input element has a validation rule.
- [x] All five states are filled in or marked not applicable with a reason.
- [x] Every navigation target is a Screen ID that exists in the Screen List, or `stays`.
- [x] Every element that displays data names its data source.
- [x] Every linked FR exists in the Screen List / Function List references, and each screen action in the notes and activity diagrams is covered by an interaction row.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Do a wrong account and an account without the staff role show different messages? | No: one generic rejection message for both (FR-04-18). Decided by Chi. | 08/11/2026 | [w1-function-list.md](../../../function-list/w1-function-list.md) FR-04-18; [s-f00-03-notes.md](../notes/s-f00-03-notes.md) |
