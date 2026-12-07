# Screen Spec: S-F01-02 Interactive digital library map

| Field | Value |
|---|---|
| Screen ID | `S-F01-02` |
| Screen name | Interactive digital library map |
| Actor | Reader |
| Priority | Must |
| Feature | `F-01` |
| Activity diagrams | `AD-UC-01`, `AD-UC-02` |
| Mockup image | [s-f01-02.png](../img/s-f01-02/s-f01-02.png) |
| Status | Reviewed |
| Frame width | 360px (export at 3x = 1080px) |
| Wireframe source | [s-f01-02.html](../src/s-f01-02.html) (updated 04/12/2026; 06/12/2026: focus ring from `ui-tokens.css`, room-tile-shaped Skeleton, selected-room details as Section title) |
| Wireframe notes | [s-f01-02-notes.md](../notes/s-f01-02-notes.md) (same element numbers as section 3) |
| Wireframe author | Nhi |
| Screen spec author | Nhi |
| UI conventions | v1.5 |

## 1. Purpose

**Shown when:** A Reader opens **Library map** from the existing OPAC main menu, or selects **Xem trên bản đồ** on `S-F01-01` to see the room containing a book. These are two distinct entry paths and must produce different initial map states.

- **From the OPAC main menu (`UC-02`):** show the lowest floor number by default, with no room highlighted and no shelf-location details.
- **From `S-F01-01` (`UC-01`):** show the book's floor, retain its shelf-location details above the map and highlight its room if the room code exists on the retrieved floor plan.

**The user leaves this screen when:** They select Back. Back returns to `S-F01-01` when the map was opened from a book, or to the existing OPAC main menu when opened from the menu. Floor switching and room selection stay on this screen; they do not create additional screens.

## 2. Mockup

The Default image of S-F01-02 (one screen, cropped), the numbered wireframe and one image per state.

![S-F01-02](../img/s-f01-02/s-f01-02.png)

**Numbered wireframe**

![S-F01-02 — numbered wireframe](../img/s-f01-02/s-f01-02-numbered.png)

[Open original numbered image](../img/s-f01-02/s-f01-02-numbered.png)

**State → Image**

| State | Image | Numbered image |
|---|---|---|
| Default — opened from OPAC menu | [s-f01-02.png](../img/s-f01-02/s-f01-02.png) | [s-f01-02-numbered.png](../img/s-f01-02/s-f01-02-numbered.png) |
| Default — opened from a book | No separate image drawn; the from-book view with the room highlighted is [s-f01-02-success.png](../img/s-f01-02/s-f01-02-success.png). | — |
| Empty | Not applicable: map view, not a list. | — |
| Loading | [s-f01-02-loading.png](../img/s-f01-02/s-f01-02-loading.png) | [s-f01-02-loading-numbered.png](../img/s-f01-02/s-f01-02-loading-numbered.png) |
| Warning — map unavailable, opened from a book (`MSG-07`) | [s-f01-02-warning.png](../img/s-f01-02/s-f01-02-warning.png) | [s-f01-02-warning-numbered.png](../img/s-f01-02/s-f01-02-warning-numbered.png) |
| Error — map unavailable, opened from the OPAC menu (`MSG-12`) | [s-f01-02-error-menu.png](../img/s-f01-02/s-f01-02-error-menu.png) | [s-f01-02-error-menu-numbered.png](../img/s-f01-02/s-f01-02-error-menu-numbered.png) |
| Warning — room cannot be identified (`MSG-08`) | [s-f01-02-warning-2.png](../img/s-f01-02/s-f01-02-warning-2.png) | [s-f01-02-warning-2-numbered.png](../img/s-f01-02/s-f01-02-warning-2-numbered.png) |
| Warning — selected floor unavailable (`MSG-07`) | [s-f01-02-warning-3.png](../img/s-f01-02/s-f01-02-warning-3.png) | [s-f01-02-warning-3-numbered.png](../img/s-f01-02/s-f01-02-warning-3-numbered.png) |
| Error — network/load failure (`MSG-04`) | [s-f01-02-error.png](../img/s-f01-02/s-f01-02-error.png) | [s-f01-02-error-numbered.png](../img/s-f01-02/s-f01-02-error-numbered.png) |
| Success — book room highlighted | [s-f01-02-success.png](../img/s-f01-02/s-f01-02-success.png) | [s-f01-02-success-numbered.png](../img/s-f01-02/s-f01-02-success-numbered.png) |
| Success — selected room | [s-f01-02-selected-room.png](../img/s-f01-02/s-f01-02-selected-room.png) | [s-f01-02-selected-room-numbered.png](../img/s-f01-02/s-f01-02-selected-room-numbered.png) |

Overview sheet of all states (reference only, not the main image): [s-f01-02-states.png](../img/s-f01-02/s-f01-02-states.png).

Use UI Conventions v1.5 for components, labels, messages and design tokens. Reader frame: 360px, target export at 3x (1080px).
**All images (exported from the HTML source, [ui-conventions.md](../../ui/ui-conventions.md) §8):** [s-f01-02-warning-2-numbered](../img/s-f01-02/s-f01-02-warning-2-numbered.png) · [s-f01-02-warning-2](../img/s-f01-02/s-f01-02-warning-2.png) · [s-f01-02-warning-3-numbered](../img/s-f01-02/s-f01-02-warning-3-numbered.png) · [s-f01-02-warning-3](../img/s-f01-02/s-f01-02-warning-3.png) · [s-f01-02-error-numbered](../img/s-f01-02/s-f01-02-error-numbered.png) · [s-f01-02-error](../img/s-f01-02/s-f01-02-error.png) · [s-f01-02-error-menu-numbered](../img/s-f01-02/s-f01-02-error-menu-numbered.png) · [s-f01-02-error-menu](../img/s-f01-02/s-f01-02-error-menu.png) · [s-f01-02-warning-numbered](../img/s-f01-02/s-f01-02-warning-numbered.png) · [s-f01-02-warning](../img/s-f01-02/s-f01-02-warning.png) · [s-f01-02-loading-numbered](../img/s-f01-02/s-f01-02-loading-numbered.png) · [s-f01-02-loading](../img/s-f01-02/s-f01-02-loading.png) · [s-f01-02-numbered](../img/s-f01-02/s-f01-02-numbered.png) · [s-f01-02-selected-room-numbered](../img/s-f01-02/s-f01-02-selected-room-numbered.png) · [s-f01-02-selected-room](../img/s-f01-02/s-f01-02-selected-room.png) · [s-f01-02-states](../img/s-f01-02/s-f01-02-states.png) · [s-f01-02-success-numbered](../img/s-f01-02/s-f01-02-success-numbered.png) · [s-f01-02-success](../img/s-f01-02/s-f01-02-success.png) · [s-f01-02](../img/s-f01-02/s-f01-02.png)

## 3. Element inventory

Numbering follows Nhi's wireframe notes and [s-f01-02-numbered.png](../img/s-f01-02/s-f01-02-numbered.png) (marker 1 = Back button, marker 2 = screen title).

| # | Element | Type | Content / data source | Required | Validation / visibility |
|---|---|---|---|---|---|
| 1 | Back button | Screen header | Back accessible name: `Quay lại`. | Yes | Back destination depends on the entry point: `S-F01-01` when opened from a book; existing OPAC main menu when opened from the menu. |
| 2 | Screen title | Screen header | `Bản đồ thư viện` | Yes | Always shown. |
| 3 | Floor selector | Segmented control | Available floors, e.g. `Tầng 1`, `Tầng 2`, `Tầng 3`. | Yes | When opened from the OPAC menu, select the lowest floor number by default. When opened from a book, select the book's floor. |
| 4 | Floor plan | Floor plan | Simple block plan for one floor, with one tile per room. Data comes from synced floor and room data. | Yes | Do not draw or imply a verified real-library floor plan when geometry is not supplied. |
| 5 | Room tile | Room tile | Interactive button (`<button type="button">`) with room code on each tile. Default: white with border. Selected: brand-red fill, white text, check icon and `Đã chọn` label. Book room: highlight fill, 3px highlight border and `Sách của bạn ở đây` label. | Yes | Keyboard-focusable button with the visible 2px `colour/focus` ring of `ui-tokens.css`; room state must not be communicated by colour alone. |
| 6 | Shelf location details | Shelf location line | `Tầng <n> · Phòng <code> · Kệ <code>` | Conditional | Shown only when opened from `S-F01-01`; retain the book's shelf details above the map. |
| 7 | Map unavailable message | Banner | Opened from a book: warning Banner `MSG-07`: `Bản đồ tạm thời không hiển thị được. Thông tin vị trí kệ vẫn ở phía trên.` Opened from the OPAC menu: error Banner `MSG-12`: `Bản đồ tạm thời không hiển thị được. Bạn thử lại sau nhé.`. | Conditional | Show when the required floor plan cannot be read. Do not render the floor plan; if opened from a book, show `MSG-07` (warning) and keep shelf details visible; if opened from the OPAC menu, show `MSG-12`. |
| 8 | Room not found message | Banner | Warning Banner `MSG-08`: `Không tìm thấy phòng này trên bản đồ. Thông tin vị trí kệ vẫn ở phía trên.` | Conditional | Show as a warning Banner when the book's room code is not found on the retrieved floor plan. |
| 9 | Selected-room details | Section title | `<room name> (<room code>), Tầng <n>` (format «Room on the map», ui-conventions §2). Example: `Phòng đọc A (R-204), Tầng 2`. | Conditional | Show under the Floor plan, in a white card container (not a Banner, per ui-conventions §3 Banner), after the Reader selects a room tile. |
| 10 | Network/load error | Banner | `MSG-04`: `Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.` | Conditional | Show when loading floor/room data fails due to a network/load error (`FR-04-20`). |
| 11 | Retry | Secondary button | `Thử lại` inside `#10` | Conditional | Retries the failed data load request (`FR-04-20`). |
| 12 | Loading placeholders | Skeleton | Grey blocks of room-tile size in the floor-plan grid (`ui-conventions §3 Skeleton`); the plan area is white while loading so the grey blocks show. | Conditional | Shown while floor and room data are being retrieved; matches the shape of room tiles rather than plain text lines. |

## 4. States

| State | What the user sees | Trigger / outcome |
|---|---|---|
| Default — opened from OPAC menu | `Bản đồ thư viện`, floor selector and interactive room-tile buttons. The lowest floor number (e.g. `Tầng 1`) is selected; no room is highlighted and no shelf-location details are shown. | Reader chooses `Library map` from the existing OPAC main menu (`UC-02`). |
| Default — opened from a book | The book's floor is selected, the book's shelf-location details remain visible above the map, and its room is highlighted if its room code exists on the plan. | Reader selects `Xem trên bản đồ` on `S-F01-01` (`UC-01`). |
| Empty | Not applicable: this is a map view, not a list. A missing or unreadable floor plan is a Warning or Error state, never an empty map. | — |
| Loading | Room-tile-shaped Skeleton placeholders (`#12`) in the floor-plan grid while synced floor/room data are retrieved. | Reader opens the map or switches floors and the required data is being retrieved. |
| Warning / Error — map unavailable | Opened from a book: show warning Banner `MSG-07` (`#7`) and keep shelf-location details visible; do not render the floor plan. Opened from the OPAC menu: show `MSG-12` and do not render the floor plan. | The requested floor plan is missing or cannot be read (`FR-01-10`). |
| Warning — room cannot be identified (`MSG-08`) | Show warning Banner `MSG-08` (`#8`), then display the plain map with available floors and rooms. Keep shelf-location details visible. Example missing room code: `R-299`. | The book's room code is not found on the retrieved floor plan (`FR-01-09`). |
| Warning — selected floor unavailable (`MSG-07`) | Show warning Banner `MSG-07` (`#7`) when opened from a book (or `MSG-12` when opened from the OPAC menu), keep shelf-location details visible, and omit the unreadable floor plan (`#4`). The floor selector keeps the new floor selected; the previous floor's map is not kept, so no room tile can be selected. The Reader can choose another floor or go Back. | Reader switches to a floor whose plan cannot be read (`FR-01-10`). |
| Error — network/load failure (`MSG-04`) | Shared error Banner `MSG-04` (`#10`): `Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.` with `Thử lại` (`#11`). Retain any data already loaded. | A network/load request fails (`FR-04-20`). |
| Success — book room highlighted | Display the book's floor plan with its room highlighted. Keep shelf-location details visible. Use highlight fill, a 3px border and `Sách của bạn ở đây` label. | Map opened from `S-F01-01` and the room code exists on the plan (`FR-01-03`). |
| Success — selected room | Highlight the selected room tile (brand-red fill, check icon, `Đã chọn` label) and display its room name, room code and floor as a Section title in a card container (`#9`), e.g. `Phòng đọc A (R-204), Tầng 2`. | Reader selects a room tile (`FR-01-11`). |

## 5. Interactions and navigation

| # | Element | User action / system event | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Entry from OPAC main menu | Reader chooses `Library map`. | Open the map and select the lowest floor number by default; do not highlight a room. | `S-F01-02` |
| 2 | Entry from `S-F01-01` | Reader chooses `Xem trên bản đồ`. | Open the book's floor, retain shelf details and highlight its room if the room code exists on the plan. | `S-F01-02` |
| 3 | Floor selector | Reader chooses another floor. | Retrieve and display that floor's plan and reading rooms if available. | Stays on `S-F01-02` |
| 4 | Floor selector — selected floor unavailable | System cannot read the selected floor's plan. | Show `MSG-07` warning Banner (from a book) or `MSG-12` (from the OPAC menu), keep shelf details visible, and hide the unreadable floor plan; no room tile is shown, so only the Floor selector (`#3`) and Back (`#1`) can be used. | Stays on `S-F01-02` |
| 5 | Room tile | Reader selects a reading room button (via pointer or keyboard). | Highlight the selected room and show its name, room code and floor (`#9`) under the plan. | Stays on `S-F01-02` |
| 6 | Retry | Reader selects `Thử lại` after `MSG-04`. | Retry loading the floor/room data and retain any data already shown. | Stays on `S-F01-02` |
| 7 | Back — opened from a book | Reader selects Back. | Return to the shelf-location screen. | `S-F01-01` |
| 8 | Back — opened from OPAC menu | Reader selects Back. | Return to the existing OPAC main menu. | Existing OPAC main menu (exit) |
| 9 | Finish | Reader has explored the desired floor or room. | End the activity; no selection is saved. | Activity ends |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | The map is read-only; floors and rooms come from synced data. There is no screen for editing floor plans or room data. | `FR-01-02`; `AD-UC-02`; Nhi wireframe notes |
| SR-002 | When opened from the OPAC menu, select the lowest floor number by default and do not highlight a room. | `AD-UC-02`; Nhi wireframe notes |
| SR-003 | When opened from `S-F01-01`, select the book's floor, keep shelf-location details visible and highlight the book's room if its room code exists on the plan. | `FR-01-03`; `AD-UC-01` |
| SR-004 | Floor switching and room selection remain on `S-F01-02`; they do not open another screen. | `AD-UC-02` |
| SR-013 | A room can be selected only while a floor plan is shown. When the selected floor's plan cannot be read, the previous floor's map is not kept: no room tile is shown and the Reader can only choose another floor or go Back. | `FR-01-10`; `AD-UC-02` `d6` |
| SR-005 | If the room code is not found, show exact `MSG-08` as a warning Banner and retain shelf-location details. | `FR-01-09`; UI Conventions v1.5 |
| SR-006 | If a floor plan cannot be read, show exact `MSG-07` as a warning Banner when opened from a book (retaining shelf-location details), or exact `MSG-12` when opened from the OPAC menu; do not render the unreadable floor plan. | `FR-01-10`; UI Conventions §4 |
| SR-007 | Each room tile is an interactive keyboard-accessible button with a visible 2px focus ring; selected tiles display fill, a check icon and `Đã chọn`. | UI Conventions §5 |
| SR-008 | The book's room highlight uses fill, a 3px border and the text label `Sách của bạn ở đây`; do not rely on colour alone. | `FR-01-03`; Nhi wireframe notes |
| SR-009 | Selected-room details (room name, room code and floor) are displayed as a Section title in a card container (`#9`), not a Banner. | `FR-01-11`; UI Conventions §3 Banner |
| SR-010 | A network/load failure uses shared `MSG-04` and `Thử lại`. | `FR-04-20`; UI Conventions v1.5 |
| SR-011 | Do not invent a real floor-plan geometry, complete floor inventory or complete room-code inventory when these data are not supplied. | Nhi wireframe notes |
| SR-012 | Do not add a list of books in a room or staff controls for editing floor plans. | W0 scope; Nhi wireframe notes |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| `FR-01-02` | Displays the interactive floor selector and floor plan with keyboard-accessible room tiles. |
| `FR-01-03` | Highlights the book's room when the map is opened from `S-F01-01`, retaining shelf details. |
| `FR-01-09` | Displays `MSG-08` (warning Banner) when the book's room code cannot be identified on the map. |
| `FR-01-10` | Displays `MSG-07` (warning Banner, opened from a book) or `MSG-12` (opened from the OPAC menu) when a floor plan is unavailable, omitting the unreadable floor plan while retaining shelf details. |
| `FR-01-11` | Displays the selected room's name, room code and floor under the plan (`#9`). |
| `FR-04-20` | Handles network/load errors with `MSG-04` and `Thử lại`. |

## 8. Responsive and accessibility notes

- Reader frame: 360px; export at 3x (1080px). Smallest supported width: 360px.
- Use UI Conventions v1.5 design tokens and typography.
- Room tiles (`<button type="button">`) and all interactive targets must be at least 44×44px.
- Provide the visible 2px focus ring (`colour/focus`, 2px offset, from `ui-tokens.css`; never a screen-specific colour) on interactive controls including floor buttons and room tiles.
- Room states must be distinguishable by more than colour: use borders, labels (`Sách của bạn ở đây`, `Đã chọn`), check icons and selected-state indicators.
- Text contrast: at least 4.5:1; meaningful control boundaries: at least 3:1.
- The selected floor and selected room must be programmatically (`aria-pressed`) and visually identifiable.
- Use a simple block plan with one tile per room (UI Conventions §3 Floor plan: no real library drawing). Floors, rooms and room codes come from the synced floor and room data (`FR-01-02`); the values in the wireframe (`Tầng 1`–`Tầng 3`, `R-201`–`R-204`) are examples.

## 9. Open questions

None.

---

## Completion checklist

- [x] All 12 numbered elements are documented and match the numbered images.
- [x] The two entry paths and their different initial states are separated.
- [x] Empty is marked not applicable with a reason.
- [x] Loading (with room-tile Skeletons), all four warning and error outcomes (`MSG-07`, `MSG-08` warnings; `MSG-12`, `MSG-04` errors) and both success outcomes are described.
- [x] Back destinations follow the entry path.
- [x] Floor switching and room selection remain on this screen.
- [x] Linked requirements (including `FR-04-20`) are listed.
- [x] Floors, rooms and room codes come from synced data; the floor plan is a block plan (no real library drawing).
- [x] Default, state and numbered exports are separate 1080px-wide images.