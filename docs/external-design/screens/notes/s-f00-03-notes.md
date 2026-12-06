# Wireframe notes: S-F00-03 Staff sign in

Actor: On-site Staff · Frame: 1280px (exported at 1x) · UI conventions: v0.16 (numbers match the [screen spec](../specs/screen-spec-s-f00-03.md), 06/12/2026) · Author: Ha · Source: [s-f00-03.html](../src/s-f00-03.html) (centred Sign-in card, D29)

## Elements

One number per element, the same on every state image of [s-f00-03.html](../src/s-f00-03.html) and in the
[screen spec](../specs/screen-spec-s-f00-03.md) §3; #7 and #8 appear only in the error states.

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo at the top of the card, centred; alt «Thư viện Quốc gia Việt Nam» (D67). | — |
| 2 | Title | Sign-in card | «Đăng nhập nhân viên», centred at the top of the card; no Screen header bar (D29). | FR-04-07 |
| 3 | Staff account | Text input | «Tài khoản thư viện»; staff accounts › staff account name. | FR-04-07 |
| 4 | Password | Password input | «Mật khẩu»; internal library account password, masked. | FR-04-07 |
| 5 | Show password | Text button | «Hiện» / «Ẩn» inside #4. | FR-04-07 |
| 6 | Sign in | Primary button | «Đăng nhập»; «Đang gửi…» and disabled while sending (D92, D93). | FR-04-07 |
| 7 | Sign-in error | Banner | Error. State error: «Không thể đăng nhập. Bạn kiểm tra thông tin tài khoản rồi thử lại.» State error-2: MSG-20 «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» | FR-04-18, FR-04-20 |
| 8 | Try again | Secondary button | «Thử lại» inside #7 (error-2 only); repeats the same send. | FR-04-20 |

## States drawn

| State | Image | What the user sees | FR |
| --- | --- | --- | --- |
| Default | [s-f00-03.png](../img/s-f00-03/s-f00-03.png), [s-f00-03-numbered.png](../img/s-f00-03/s-f00-03-numbered.png) | Sign-in card centred in the frame: logo, title, account and password fields, full-width «Đăng nhập». Also what staff see after «Đăng xuất» (FR-04-21) or when a staff screen finds the staff role withdrawn (FR-04-23, D84). | FR-04-07, FR-04-21, FR-04-23 |
| Empty | Not applicable: this is a form. | — | — |
| Loading | [s-f00-03-loading.png](../img/s-f00-03/s-f00-03-loading.png), [s-f00-03-loading-numbered.png](../img/s-f00-03/s-f00-03-loading-numbered.png) | Credential and role check: the fields are disabled and the Primary button reads «Đang gửi…», disabled; no Skeleton (D92, D93). | FR-04-07 |
| Error | [s-f00-03-error.png](../img/s-f00-03/s-f00-03-error.png), [s-f00-03-error-numbered.png](../img/s-f00-03/s-f00-03-error-numbered.png) | «Không thể đăng nhập. Bạn kiểm tra thông tin tài khoản rồi thử lại.» The same text covers invalid credentials and a missing staff role. | FR-04-18 |
| Error-2 — sending failed | [s-f00-03-error-2.png](../img/s-f00-03/s-f00-03-error-2.png), [s-f00-03-error-2-numbered.png](../img/s-f00-03/s-f00-03-error-2-numbered.png) | MSG-20 with «Thử lại»; account name and password are kept (D92). | FR-04-20 |
| Success | S-F04-01 | Valid staff session starts and the staff page opens. | FR-04-07 |

## Actions and where they go

| Element | User action | Goes to |
| --- | --- | --- |
| Staff account and Password | Enter internal library credentials. | stays |
| Show password | Toggle password visibility. | stays |
| Sign in | Submit or retry with Sign in, element 6 (AD-UC-10 a3, AD-UC-13 a2, d1). The preview uses staff.lan and a non-empty sample password; lib.reader demonstrates rejection. | S-F04-01 / stays |
| Try again | Repeat the send after MSG-20. | stays |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f00-03).
