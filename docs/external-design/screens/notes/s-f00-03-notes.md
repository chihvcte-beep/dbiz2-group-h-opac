# Wireframe notes: S-F00-03 Staff sign in

Actor: On-site Staff · Frame: 1280px × DPR 1 · UI conventions: v0.16 · Author: Ha · Updated: 04/12/2026

Source: [s-f00-03.html](../src/s-f00-03.html). Specification: [S-F00-03](../specs/screen-spec-s-f00-03.md).

## Elements

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row). Match a number against the table for that same state. Repeated book rows reuse the first row’s component pattern; every distinct Row notice is numbered. The Password input includes its Hiện/Ẩn control, not a separate element.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Sign-in card | Sign-in card | Đăng nhập nhân viên | Yes | none |
| 3 | Library account | Text input | Tài khoản thư viện | Yes | Required on press. |
| 4 | Password and visibility toggle | Password input | Mật khẩu Hiện | Yes | Required on press; Hiện/Ẩn toggles visibility without altering the value. |
| 5 | Primary button | Primary button | Đăng nhập | Yes | none |

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Sign-in card | Sign-in card | Đăng nhập nhân viên | Yes | none |
| 3 | Library account | Text input | Tài khoản thư viện | Yes | Required on press. |
| 4 | Password and visibility toggle | Password input | Mật khẩu Hiện | Yes | Required on press; Hiện/Ẩn toggles visibility without altering the value. |
| 5 | Primary button | Primary button | Đang gửi… | Yes | none |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Sign-in card | Sign-in card | Đăng nhập nhân viên | Yes | none |
| 3 | Banner | Banner | Không thể đăng nhập. Bạn kiểm tra thông tin tài khoản rồi thử lại. | No | none |
| 4 | Library account | Text input | Tài khoản thư viện | Yes | Required on press. |
| 5 | Password and visibility toggle | Password input | Mật khẩu Hiện | Yes | Required on press; Hiện/Ẩn toggles visibility without altering the value. |
| 6 | Primary button | Primary button | Đăng nhập | Yes | none |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Sign-in card | Sign-in card | Đăng nhập nhân viên | Yes | none |
| 3 | Banner | Banner | Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ. Thử lại | No | none |
| 4 | Secondary button | Secondary button | Thử lại | Yes | none |
| 5 | Library account | Text input | Tài khoản thư viện | Yes | Required on press. |
| 6 | Password and visibility toggle | Password input | Mật khẩu Hiện | Yes | Required on press; Hiện/Ẩn toggles visibility without altering the value. |
| 7 | Primary button | Primary button | Đăng nhập | Yes | none |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Sign-in card | Sign-in card | Đăng nhập nhân viên | Yes | none |
| 3 | Library account | Text input | Tài khoản thư viện !Bạn chưa nhập tài khoản thư viện. | Yes | Required on press. |
| 4 | Inline error | Inline error | !Bạn chưa nhập tài khoản thư viện. | No | none |
| 5 | Password and visibility toggle | Password input | Mật khẩu Hiện !Bạn chưa nhập mật khẩu. | Yes | Required on press; Hiện/Ẩn toggles visibility without altering the value. |
| 6 | Inline error | Inline error | !Bạn chưa nhập mật khẩu. | No | none |
| 7 | Primary button | Primary button | Đăng nhập | Yes | none |

</details>

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| default | Brand header, internal account, Password input including Hiện/Ẩn, enabled Đăng nhập. |
| loading | Busy Đang gửi…; submitted account retained and masked password; no Skeleton. |
| error | One generic account/role rejection; allow retry. |
| error-2 | MSG-20 plus Thử lại, submitted account retained; password not exposed. |
| error-3 | Empty internal account/password validated on press with Inline errors. |
| Empty | Not applicable: an input form, not a data list. |
| Accepted | Open S-F04-01 after the staff role is accepted; no separate success page. |

| State | Image files |
| --- | --- |
| default | [s-f00-03.png](../img/s-f00-03/s-f00-03.png), [s-f00-03-numbered.png](../img/s-f00-03/s-f00-03-numbered.png) |
| loading | [s-f00-03-loading.png](../img/s-f00-03/s-f00-03-loading.png), [s-f00-03-loading-numbered.png](../img/s-f00-03/s-f00-03-loading-numbered.png) |
| error | [s-f00-03-error.png](../img/s-f00-03/s-f00-03-error.png), [s-f00-03-error-numbered.png](../img/s-f00-03/s-f00-03-error-numbered.png) |
| error-2 | [s-f00-03-error-2.png](../img/s-f00-03/s-f00-03-error-2.png), [s-f00-03-error-2-numbered.png](../img/s-f00-03/s-f00-03-error-2-numbered.png) |
| error-3 | [s-f00-03-error-3.png](../img/s-f00-03/s-f00-03-error-3.png), [s-f00-03-error-3-numbered.png](../img/s-f00-03/s-f00-03-error-3-numbered.png) |
| States overview | [s-f00-03-states.png](../img/s-f00-03/s-f00-03-states.png) |

## Actions and where they go

Đăng nhập checks the internal account and staff role → S-F04-01 on acceptance. Hiện/Ẩn belongs to Password input. Generic rejection permits retry. No registration, remember-me or forgot-password actions are added. Linh owns the matching staff spec; copy these state-local number tables into it.

These files are design mockups. They store no real credentials, authenticate no user and call no backend. Accepted service responses and saved-origin continuation are specified for the later implementation; local validation, password visibility, selection and page scrolling are demonstrable.

## Open questions

No new product decision is introduced. Shared v0.16 convention approval and the two staff-spec updates remain with Linh under [task assignment](../../../project/task-assignment-03-12.md).
