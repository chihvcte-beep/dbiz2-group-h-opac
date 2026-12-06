# Wireframe notes: S-F01-02 Interactive digital library map

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v0.16 (numbers, names and component types match the screen spec, 06/12/2026) · Author: Nhi

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back button | Screen header | Accessible name: “Quay lại”. Return destination depends on entry point: S-F01-01 when opened from a book; existing OPAC main menu when opened from the menu. | — |
| 2 | Screen title | Screen header | “Bản đồ thư viện”. | — |
| 3 | Floor selector | Segmented control | Available floors, e.g. “Tầng 1”, “Tầng 2”, “Tầng 3”. When opened from the OPAC menu, select the lowest floor number by default. When opened from a book, select the book’s floor. | FR-01-02 |
| 4 | Floor plan | Floor plan | Simple block plan for one floor, with one tile per room. Use synced floor and room data; do not draw a real library floor plan. Wireframe values (Tầng 1–3, R-201–R-204) are examples. | FR-01-02 |
| 5 | Room tile | Room tile | Interactive button (`<button type="button">`) with room code on each tile, keyboard-focusable with the visible 2px `colour/focus` ring of `ui-tokens.css`. Default: white with border. Selected room: brand-red fill, white text, check icon and “Đã chọn” label. Book’s room: highlight fill + 3px highlight border + “Sách của bạn ở đây” label. | FR-01-03, FR-01-11 |
| 6 | Shelf location details | Shelf location line | Shown only when opened from S-F01-01. Retain the book’s location above the floor selector: “Tầng <n> · Phòng <code> · Kệ <code>”. | FR-01-03, FR-01-10 |
| 7 | Map unavailable message | Banner | Warning Banner MSG-07: “Bản đồ tạm thời không hiển thị được. Thông tin vị trí kệ vẫn ở phía trên.” Shown when a floor plan cannot be read after entry from a book (D95); do not draw the floor plan. After entry from the OPAC menu show error Banner MSG-12 instead: “Bản đồ tạm thời không hiển thị được. Bạn thử lại sau nhé.” (D23). | FR-01-10 |
| 8 | Room not found message | Banner | Warning Banner MSG-08: “Không tìm thấy phòng này trên bản đồ. Thông tin vị trí kệ vẫn ở phía trên.” Shown when the book’s room code is not found on the retrieved floor plan (D95). | FR-01-09 |
| 9 | Selected-room details | Section title | “<room name> (<room code>), Tầng <n>” (format «Room on the map», ui-conventions §2). Example: “Phòng đọc A (R-204), Tầng 2”. Shown under the Floor plan in a white card container (not a Banner, per ui-conventions §3 Banner) after the reader selects a room. | FR-01-11 |
| 10 | Network/load error | Banner | Error Banner MSG-04: “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” Shown when floor/room data cannot be loaded. | FR-04-20 |
| 11 | Retry | Secondary button | “Thử lại” inside #10; retries loading floor/room data. | FR-04-20 |
| 12 | Loading placeholders | Skeleton | Grey blocks of room-tile size in the floor-plan grid while floor and room data are retrieved (`ui-conventions §3 Skeleton`); the plan area is white while loading so the grey blocks show. | FR-01-02 |

## States drawn

| State | Image | Numbered image | What the user sees | FR |
|---|---|---|---|---|
| Default — opened from OPAC menu | [s-f01-02.png](../img/s-f01-02/s-f01-02.png) | [s-f01-02-numbered.png](../img/s-f01-02/s-f01-02-numbered.png) | Opened from the OPAC menu. Lowest floor number is selected by default; floor selector and keyboard-accessible room tiles are shown; no room is highlighted and no shelf-location details are shown. | FR-01-02 |
| Empty | Not applicable | — | This is a map view, not a list. A missing or unreadable floor plan is a Warning or Error state, not an empty map. | — |
| Loading | [s-f01-02-loading.png](../img/s-f01-02/s-f01-02-loading.png) | [s-f01-02-loading-numbered.png](../img/s-f01-02/s-f01-02-loading-numbered.png) | Room-tile-shaped Skeleton placeholders (`#12`) while synced floor/room data are retrieved. | FR-01-02 |
| Warning — map unavailable, opened from a book (`MSG-07`) | [s-f01-02-warning.png](../img/s-f01-02/s-f01-02-warning.png) | [s-f01-02-warning-numbered.png](../img/s-f01-02/s-f01-02-warning-numbered.png) | Warning Banner MSG-07 (`#7`, D95) when opened from a book, keeping shelf-location details visible above and omitting the unreadable floor plan. | FR-01-10 |
| Error — map unavailable, opened from the OPAC menu (`MSG-12`, D23) | [s-f01-02-error-menu.png](../img/s-f01-02/s-f01-02-error-menu.png) | [s-f01-02-error-menu-numbered.png](../img/s-f01-02/s-f01-02-error-menu-numbered.png) | Error Banner MSG-12 (`#7`, D23) when opened from the OPAC menu, omitting the unreadable floor plan. | FR-01-10 |
| Warning — room cannot be identified (`MSG-08`) | [s-f01-02-warning-2.png](../img/s-f01-02/s-f01-02-warning-2.png) | [s-f01-02-warning-2-numbered.png](../img/s-f01-02/s-f01-02-warning-2-numbered.png) | Warning Banner MSG-08 (`#8`, D95) when room R-299 is not found on the plan. Show the plain map and keep shelf-location details visible. R-299 is the sample missing room code; R-204 remains the confirmed room sample. | FR-01-09 |
| Warning — selected floor unavailable (`MSG-07`) | [s-f01-02-warning-3.png](../img/s-f01-02/s-f01-02-warning-3.png) | [s-f01-02-warning-3-numbered.png](../img/s-f01-02/s-f01-02-warning-3-numbered.png) | Show warning Banner MSG-07 (`#7`, D95) when opened from a book (or MSG-12 when opened from the OPAC menu), keep shelf-location details visible, and omit the unreadable floor plan (`#4`). | FR-01-10 |
| Error — network/load failure (`MSG-04`) | [s-f01-02-error.png](../img/s-f01-02/s-f01-02-error.png) | [s-f01-02-error-numbered.png](../img/s-f01-02/s-f01-02-error-numbered.png) | Show error Banner MSG-04 (`#10`) and the “Thử lại” button (`#11`) when floor/room data fail to load. | FR-04-20 |
| Success — book room highlighted | [s-f01-02-success.png](../img/s-f01-02/s-f01-02-success.png) | [s-f01-02-success-numbered.png](../img/s-f01-02/s-f01-02-success-numbered.png) | Opened from S-F01-01: show the book’s floor, keep shelf details visible and highlight its room using fill, a 3px border and the text “Sách của bạn ở đây”. | FR-01-03 |
| Success — selected room | [s-f01-02-selected-room.png](../img/s-f01-02/s-f01-02-selected-room.png) | [s-f01-02-selected-room-numbered.png](../img/s-f01-02/s-f01-02-selected-room-numbered.png) | After selecting a room from the map, highlight the selected tile (brand-red fill, check icon, “Đã chọn”) and show its room name, room code and floor as a Section title in a card container (`#9`). Example: “Phòng đọc A (R-204), Tầng 2”. | FR-01-11 |

## Actions and where they go

| Element | User action / system event | Goes to |
|---|---|---|
| Back — opened from S-F01-01 | Tap | S-F01-01 |
| Back — opened from OPAC main menu | Tap | Existing OPAC main menu (exit) |
| Floor selector | Select another floor | Stays on S-F01-02; display that floor’s plan and rooms when available. |
| Floor selector — selected floor unavailable | System cannot read the selected floor plan | Stays on S-F01-02; show MSG-07 warning Banner (from a book) or MSG-12 (from the OPAC menu), keep shelf details visible, and hide the unreadable floor plan. |
| Room tile | Select a reading room (pointer or keyboard) | Stays on S-F01-02; highlight the selected room and show its name, room code and floor (`#9`) under the plan. |
| Retry | Tap “Thử lại” after MSG-04 | Stays on S-F01-02; retry loading floor/room data. |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f01-02).