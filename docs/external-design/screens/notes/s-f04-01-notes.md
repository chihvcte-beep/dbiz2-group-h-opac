# Wireframe notes: S-F04-01 Staff page

Actor: On-site Staff · Frame: 1280px × DPR 1 · UI conventions: v0.16 · Author: Ha · Updated: 04/12/2026

Source: [s-f04-01.html](../src/s-f04-01.html). Specification: [S-F04-01](../specs/screen-spec-s-f04-01.md).

## Elements

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row). Match a number against the table for that same state. Repeated book rows reuse the first row’s component pattern; every distinct Row notice is numbered. The Password input includes its Hiện/Ẩn control, not a separate element.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Trang nhân viên | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Menu tile | Menu tile | In nhãn mã QRChọn sách bản giấy để in nhãn. | Yes | none |
| 5 | Menu tile | Menu tile | Đánh giá bị báo cáoXem và xử lý các đánh giá bị báo cáo. | Yes | none |

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Trang nhân viên | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Skeleton | Skeleton | Grey placeholders shaped like the page/list content being loaded; no text request indicator. | Yes | none |
| 5 | Skeleton | Skeleton | Grey placeholders shaped like the page/list content being loaded; no text request indicator. | Yes | none |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Trang nhân viên | Yes | none |
| 3 | Secondary button | Secondary button | Đăng xuất | Yes | none |
| 4 | Banner | Banner | Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.Thử lại | No | none |
| 5 | Secondary button | Secondary button | Thử lại | Yes | none |

</details>

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| default | Brand header, title, Đăng xuất; exactly two Menu tiles, each including its description. |
| loading | Skeletons shaped like the two Menu tiles; header stays. |
| error | Page-load failure uses MSG-04 and Thử lại; keep session. |
| Empty / success | Not applicable: two fixed task choices; successful navigation opens the selected task. Invalid session routes to S-F00-03 rather than a page error. |

| State | Image files |
| --- | --- |
| default | [s-f04-01.png](../img/s-f04-01/s-f04-01.png), [s-f04-01-numbered.png](../img/s-f04-01/s-f04-01-numbered.png) |
| loading | [s-f04-01-loading.png](../img/s-f04-01/s-f04-01-loading.png), [s-f04-01-loading-numbered.png](../img/s-f04-01/s-f04-01-loading-numbered.png) |
| error | [s-f04-01-error.png](../img/s-f04-01/s-f04-01-error.png), [s-f04-01-error-numbered.png](../img/s-f04-01/s-f04-01-error-numbered.png) |
| States overview | [s-f04-01-states.png](../img/s-f04-01/s-f04-01-states.png) |

## Actions and where they go

In nhãn mã QR → S-F02-03. Đánh giá bị báo cáo → S-F02-04 (Could). Đăng xuất → S-F00-03. No valid session routes to sign-in. Linh owns the matching staff spec; copy these state-local number tables into it.

These files are design mockups. They store no real credentials, authenticate no user and call no backend. Accepted service responses and saved-origin continuation are specified for the later implementation; local validation, password visibility, selection and page scrolling are demonstrable.

## Open questions

No new product decision is introduced. Shared v0.16 convention approval and the two staff-spec updates remain with Linh under [task assignment](../../../project/task-assignment-03-12.md).
