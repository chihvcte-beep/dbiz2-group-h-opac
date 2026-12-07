# Wireframe notes: S-F04-01 Staff page

Actor: On-site Staff · Frame: 1280px (exported at 1x) · UI conventions: v0.16 (numbers match the [screen spec](../specs/screen-spec-s-f04-01.md), 06/12/2026) · Author: Hà

## Elements

One number per element, the same on every state image of [s-f04-01.html](../src/s-f04-01.html) and in the
[screen spec](../specs/screen-spec-s-f04-01.md) §3. #1–#3 show in every state; #4–#5 only in Default; #6 only in
Loading; #7–#8 only in Error.

| # | Element | Component | Content / data source | FR |
| --- | --- | --- | --- | --- |
| 1 | Client logo | Brand header | National Library of Vietnam logo, left of the title; alt «Thư viện Quốc gia Việt Nam» (D67). | — |
| 2 | Title | Screen header | «Trang nhân viên» | FR-04-07 |
| 3 | Sign out | Secondary button | «Đăng xuất», right side of the Screen header → S-F00-03 (D7). | FR-04-21 |
| 4 | Print QR labels | Menu tile | «In nhãn mã QR» — «Chọn sách bản giấy để in nhãn.» | FR-02-08 |
| 5 | Reported reviews | Menu tile | «Đánh giá bị báo cáo» — «Xem và xử lý các đánh giá bị báo cáo.» Could: the tile appears only when UC-13 is built (D109); without it the page shows #4 alone. | FR-02-14 |
| 6 | Staff page loading | Skeleton | MSG-05: tile-shaped blocks, no text. | FR-04-08 |
| 7 | Load error | Banner | Error, MSG-04: «Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.» | FR-04-20, FR-04-23 |
| 8 | Try again | Secondary button | «Thử lại» inside #7. | FR-04-20 |

## States drawn

| State | Image | What the user sees | FR |
| --- | --- | --- | --- |
| Default | [s-f04-01.png](../img/s-f04-01/s-f04-01.png), [s-f04-01-numbered.png](../img/s-f04-01/s-f04-01-numbered.png) | Staff task tiles: «In nhãn mã QR», and «Đánh giá bị báo cáo» when UC-13 is built (D109). The mockup shows both. | FR-04-07, FR-02-08, FR-02-14 |
| Empty | Not applicable: the menu has fixed options. | — | — |
| Loading | [s-f04-01-loading.png](../img/s-f04-01/s-f04-01-loading.png), [s-f04-01-loading-numbered.png](../img/s-f04-01/s-f04-01-loading-numbered.png) | Skeleton while the staff page opens and the staff role is checked. | FR-04-08 |
| Error | [s-f04-01-error.png](../img/s-f04-01/s-f04-01-error.png), [s-f04-01-error-numbered.png](../img/s-f04-01/s-f04-01-error-numbered.png) | MSG-04 with «Thử lại» when the page cannot load or the Library Internal System does not answer the staff-role check; the session is kept (D84). | FR-04-20, FR-04-23 |
| No session / role withdrawn | S-F00-03 | Without a valid staff session, or when the account or staff role has been withdrawn, the session ends and S-F00-03 opens; no staff content is shown (D84). | FR-04-08, FR-04-23 |
| Success | Not applicable: opening the menu uses its default state. | — | — |

## Actions and where they go

| Element | User action | Goes to |
| --- | --- | --- |
| Staff page address | Open with a valid staff session and staff role, or route to staff sign-in. | S-F04-01 / S-F00-03 |
| Print QR labels | Open QR label printing; the staff role is checked again first (FR-04-23). | S-F02-03 |
| Reported reviews | Open the reported reviews list (tile shown only when UC-13 is built, D109); the staff role is checked again first. | S-F02-04 |
| Try again | Retry loading the page and the staff-role check after MSG-04. | stays / S-F00-03 if the role has been withdrawn |
| Sign out | End the staff session (FR-04-21). | S-F00-03 |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f04-01).
