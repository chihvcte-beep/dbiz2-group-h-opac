# Wireframe notes: S-F00-01 Sign in: library card number

Actor: Reader · Frame: 360px × DPR 3 = 1080px export · UI conventions: v0.16 · Author: Ha · Updated: 04/12/2026

Source: [s-f00-01.html](../src/s-f00-01.html). Specification: [S-F00-01](../specs/screen-spec-s-f00-01.md).

## Elements

Numbers restart at 1 on each state image and follow visual reading order (top to bottom, left to right within a row). Match a number against the table for that same state. Repeated book rows reuse the first row’s component pattern; every distinct Row notice is numbered. The Password input includes its Hiện/Ẩn control, not a separate element.

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Đăng nhập | Yes | none |
| 3 | Library card number | Text input | Số thẻ thư viện | Yes | Exactly 7 digits; retain leading zero; no spaces. |
| 4 | Primary button | Primary button | Gửi mã | Yes | none |
| 5 | Secondary button | Secondary button | Huỷ | Yes | none |

<details>
<summary>loading — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Đăng nhập | Yes | none |
| 3 | Library card number | Text input | Số thẻ thư viện | Yes | Exactly 7 digits; retain leading zero; no spaces. |
| 4 | Primary button | Primary button | Đang gửi… | Yes | none |
| 5 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Đăng nhập | Yes | none |
| 3 | Banner | Banner | Không thể đăng nhập bằng số thẻ này. Bạn kiểm tra lại số thẻ hoặc hỏi quầy thông tin ở tầng trệt nhé. | No | none |
| 4 | Library card number | Text input | Số thẻ thư viện | Yes | Exactly 7 digits; retain leading zero; no spaces. |
| 5 | Primary button | Primary button | Gửi mã | Yes | none |
| 6 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error-2 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Đăng nhập | Yes | none |
| 3 | Library card number | Text input | Số thẻ thư viện !Số thẻ thư viện gồm 7 chữ số. Bạn kiểm tra lại nhé. | Yes | Exactly 7 digits; retain leading zero; no spaces. |
| 4 | Inline error | Inline error | !Số thẻ thư viện gồm 7 chữ số. Bạn kiểm tra lại nhé. | No | none |
| 5 | Primary button | Primary button | Gửi mã | Yes | none |
| 6 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

<details>
<summary>error-3 — numbers on this state image</summary>

| # | Element | Type | Content / data source | Required | Validation |
| --- | --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo; alt «Thư viện Quốc gia Việt Nam»; [logo-nlv.png](../img/brand/logo-nlv.png). | Yes | none |
| 2 | Screen header | Screen header | Đăng nhập | Yes | none |
| 3 | Banner | Banner | Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.Thử lại | No | none |
| 4 | Secondary button | Secondary button | Thử lại | Yes | none |
| 5 | Library card number | Text input | Số thẻ thư viện | Yes | Exactly 7 digits; retain leading zero; no spaces. |
| 6 | Primary button | Primary button | Gửi mã | Yes | none |
| 7 | Secondary button | Secondary button | Huỷ | Yes | none |

</details>

## States drawn

| State | What the user sees / trigger |
| --- | --- |
| default | Blank seven-digit card input; Gửi mã remains enabled. |
| loading | Submitted card retained; disabled Primary Đang gửi…; no Skeleton. |
| error | MSG-17 for every rejected card; never disclose account existence or rejection reason. |
| error-2 | Inline format error after submission of a blank or non-seven-digit value. Leading zeros are preserved. |
| error-3 | MSG-20 and Thử lại; submitted card remains in its field. |
| Empty | Not applicable: an input form, not a data list. |
| Accepted | Open S-F00-02, or its email-delivery-error state; no separate success page. |

| State | Image files |
| --- | --- |
| default | [s-f00-01.png](../img/s-f00-01/s-f00-01.png), [s-f00-01-numbered.png](../img/s-f00-01/s-f00-01-numbered.png) |
| loading | [s-f00-01-loading.png](../img/s-f00-01/s-f00-01-loading.png), [s-f00-01-loading-numbered.png](../img/s-f00-01/s-f00-01-loading-numbered.png) |
| error | [s-f00-01-error.png](../img/s-f00-01/s-f00-01-error.png), [s-f00-01-error-numbered.png](../img/s-f00-01/s-f00-01-error-numbered.png) |
| error-2 | [s-f00-01-error-2.png](../img/s-f00-01/s-f00-01-error-2.png), [s-f00-01-error-2-numbered.png](../img/s-f00-01/s-f00-01-error-2-numbered.png) |
| error-3 | [s-f00-01-error-3.png](../img/s-f00-01/s-f00-01-error-3.png), [s-f00-01-error-3-numbered.png](../img/s-f00-01/s-f00-01-error-3-numbered.png) |
| States overview | [s-f00-01-states.png](../img/s-f00-01/s-f00-01-states.png) |

## Actions and where they go

Gửi mã validates seven digits, then requests lookup and OTP → S-F00-02 (or its delivery error). Huỷ returns to the saved origin with its pending action kept. Thử lại repeats the failed submission with input retained. All rejections share MSG-17.

These files are design mockups. They store no real credentials, authenticate no user and call no backend. Accepted service responses and saved-origin continuation are specified for the later implementation; local validation, password visibility, selection and page scrolling are demonstrable.

## Open questions

No new product decision is introduced. Shared v0.16 convention approval and the two staff-spec updates remain with Linh under [task assignment](../../../project/task-assignment-03-12.md).
