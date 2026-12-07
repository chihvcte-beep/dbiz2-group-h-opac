# Screen Spec: S-F01-01 Shelf location (with Save to my list)

| Field | Value |
|---|---|
| Screen ID | `S-F01-01` |
| Screen name | Shelf location (with Save to my list) |
| Actor | Reader |
| Priority | Must |
| Feature | `F-01` |
| Activity diagrams | `AD-UC-01`, `AD-UC-12` (Save action) |
| Mockup image | [s-f01-01.png](../img/s-f01-01/s-f01-01.png) |
| Status | Reviewed |
| Frame width | 360px (export at 3x = 1080px) |
| Wireframe source | [s-f01-01.html](../src/s-f01-01.html) (rebuilt 23/11/2026 from the exported images; updated 04/12/2026 for UI Conventions v0.16; 06/12/2026: MSG-06 as a warning Banner, Skeleton in the shape of the content; 07/12/2026: state `warning-2`, one copy without a shelf location) |
| Wireframe notes | [s-f01-01-notes.md](../notes/s-f01-01-notes.md) (same element numbers as section 3) |
| Wireframe author | Nhi |
| Screen spec author | Nhi |
| UI conventions | v1.2 |

## 1. Purpose

**Shown when:** A Reader selects **Shelf location** on the existing OPAC Book Detail page to see the floor, room and shelf code for a book. The screen may also be reopened from `S-F01-02` using Back. This screen does not require Reader sign-in for viewing shelf information.

**The user leaves this screen when:** They select Back to return to the existing OPAC Book Detail page, or select **Xem trên bản đồ** to open `S-F01-02`. Selecting **Lưu vào danh sách** keeps the Reader on this screen after a successful save. If the Reader is not signed in, the shared modal `M-F00-01` is shown; choosing Sign in continues through `S-F00-01` and returns to the requested action.

## 2. Mockup

The Default image of S-F01-01 (one screen, cropped), the numbered wireframe and one image per state.

![S-F01-01](../img/s-f01-01/s-f01-01.png)

**Numbered wireframe**

![S-F01-01 — numbered wireframe](../img/s-f01-01/s-f01-01-numbered.png)

[Open original numbered image](../img/s-f01-01/s-f01-01-numbered.png)

**State → Image**

| State | Image | Numbered image |
|---|---|---|
| Default | [s-f01-01.png](../img/s-f01-01/s-f01-01.png) | [s-f01-01-numbered.png](../img/s-f01-01/s-f01-01-numbered.png) |
| Empty | Not applicable: single-book location view, not a list. | — |
| Loading | [s-f01-01-loading.png](../img/s-f01-01/s-f01-01-loading.png) | [s-f01-01-loading-numbered.png](../img/s-f01-01/s-f01-01-loading-numbered.png) |
| Warning — shelf location unavailable | [s-f01-01-warning.png](../img/s-f01-01/s-f01-01-warning.png) | [s-f01-01-warning-numbered.png](../img/s-f01-01/s-f01-01-warning-numbered.png) |
| Warning-2 — one copy without a shelf location | [s-f01-01-warning-2.png](../img/s-f01-01/s-f01-01-warning-2.png) | [s-f01-01-warning-2-numbered.png](../img/s-f01-01/s-f01-01-warning-2-numbered.png) |
| Error — network/load failure | [s-f01-01-error.png](../img/s-f01-01/s-f01-01-error.png) | [s-f01-01-error-numbered.png](../img/s-f01-01/s-f01-01-error-numbered.png) |
| Error-2 — save could not be sent (`MSG-20`) | [s-f01-01-error-2.png](../img/s-f01-01/s-f01-01-error-2.png) | [s-f01-01-error-2-numbered.png](../img/s-f01-01/s-f01-01-error-2-numbered.png) |
| Success — saved | [s-f01-01-success.png](../img/s-f01-01/s-f01-01-success.png) | [s-f01-01-success-numbered.png](../img/s-f01-01/s-f01-01-success-numbered.png) |
| Success — already saved | [s-f01-01-success-2.png](../img/s-f01-01/s-f01-01-success-2.png) | [s-f01-01-success-2-numbered.png](../img/s-f01-01/s-f01-01-success-2-numbered.png) |
| Information — online only | [s-f01-01-online-only.png](../img/s-f01-01/s-f01-01-online-only.png) | [s-f01-01-online-only-numbered.png](../img/s-f01-01/s-f01-01-online-only-numbered.png) |

Overview sheet of all states (reference only, not the main image): [s-f01-01-states.png](../img/s-f01-01/s-f01-01-states.png).

Use UI Conventions v1.2 for components, labels, messages and design tokens. Reader frame: 360px, target export at 3x (1080px).
**All images (exported from the HTML source, [ui-conventions.md](../../ui/ui-conventions.md) §8):** [s-f01-01-error-numbered](../img/s-f01-01/s-f01-01-error-numbered.png) · [s-f01-01-error](../img/s-f01-01/s-f01-01-error.png) · [s-f01-01-error-2-numbered](../img/s-f01-01/s-f01-01-error-2-numbered.png) · [s-f01-01-error-2](../img/s-f01-01/s-f01-01-error-2.png) · [s-f01-01-loading-numbered](../img/s-f01-01/s-f01-01-loading-numbered.png) · [s-f01-01-loading](../img/s-f01-01/s-f01-01-loading.png) · [s-f01-01-numbered](../img/s-f01-01/s-f01-01-numbered.png) · [s-f01-01-online-only-numbered](../img/s-f01-01/s-f01-01-online-only-numbered.png) · [s-f01-01-online-only](../img/s-f01-01/s-f01-01-online-only.png) · [s-f01-01-states](../img/s-f01-01/s-f01-01-states.png) · [s-f01-01-success-2-numbered](../img/s-f01-01/s-f01-01-success-2-numbered.png) · [s-f01-01-success-2](../img/s-f01-01/s-f01-01-success-2.png) · [s-f01-01-success-numbered](../img/s-f01-01/s-f01-01-success-numbered.png) · [s-f01-01-success](../img/s-f01-01/s-f01-01-success.png) · [s-f01-01-warning-2-numbered](../img/s-f01-01/s-f01-01-warning-2-numbered.png) · [s-f01-01-warning-2](../img/s-f01-01/s-f01-01-warning-2.png) · [s-f01-01-warning-numbered](../img/s-f01-01/s-f01-01-warning-numbered.png) · [s-f01-01-warning](../img/s-f01-01/s-f01-01-warning.png) · [s-f01-01](../img/s-f01-01/s-f01-01.png)

## 3. Element inventory

Numbering follows `S-F01-01` wireframe notes. State-only retry behaviour is listed separately and is not a permanent Default control.

| # | Element | Type | Content / data source | Required | Validation / visibility |
|---|---|---|---|---|---|
| 1 | Back button and screen title | Screen header | `Vị trí kệ sách` | Yes | Back returns to the existing OPAC Book Detail page. |
| 2 | Book title and author | Section title | Book catalogue: title and author. Illustrative sample: `Principles of Economics` — `N. Gregory Mankiw`. | Yes | Display the selected book's catalogue data. |
| 3 | Shelf location line | Shelf location line | Book placement and library layout: floor, room code and shelf code. Example: `Tầng 2 · Phòng R-204 · Kệ S-12`. | Conditional | Show one line for each physical copy whose floor, room and shelf codes are complete and consistent, the primary shelf location returned by the sync first; include the map-pin icon. A copy without a complete location gets `#13` in place of its line. Do not imply stock/borrowing availability. |
| 4 | Unavailable shelf location | Banner | `MSG-06` (warning Banner, warning-triangle icon; never an error): `Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé.` | Conditional | Show when no physical copy has a complete and consistent shelf location; it replaces all shelf details. Keep the book title and `Lưu vào danh sách` visible; hide `Xem trên bản đồ`. |
| 5 | Online-only information | Banner | Info Banner: `Sách này chỉ có bản trực tuyến, không có vị trí trên kệ.` | Conditional | Show for an online-only book. Do not show shelf location, Save or View on map actions. |
| 6 | Save to my list | Primary button | `Lưu vào danh sách` | Conditional | Show for physical books, including when shelf location is unavailable. One Primary button is visible at a time. Requires a valid Reader session; otherwise open `M-F00-01`. |
| 7 | View on map | Secondary button | `Xem trên bản đồ` | Conditional | Show only when at least one physical copy has a complete shelf location; omit when no copy has one. Opens `S-F01-02` at the primary shelf location, or at the first copy with a complete location when the primary one is incomplete. This is a Could-scope action (`FR-01-03`). |
| 8 | Save confirmation | Toast | `Đã lưu sách vào danh sách của bạn.` | Conditional | Show after a successful save. |
| 9 | Error message | Banner | Error Banner at the top of the content: `MSG-04` when the page cannot load (`Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.`); `MSG-20` when saving the book could not be sent (`Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.`). | Conditional | Show after a network/load failure or a failed save; retain the book title, author and shelf location already shown (`FR-04-20`). |
| 10 | Retry | Secondary button | `Thử lại` inside `#9` | Conditional | After `MSG-04` loads the page again; after `MSG-20` repeats the same save (`FR-04-20`). |
| 11 | Already-saved feedback | Toast | Informational Toast (info icon): `Sách này đã có trong danh sách của bạn.` | Conditional | Show when the book is already saved; do not add a duplicate entry (`FR-03-24`). |
| 12 | Loading placeholders | Skeleton | Grey blocks in the shape of the content: a title line and a shorter author line, a card with two shelf-location lines (pin-sized block + line), and two button-sized blocks. | Conditional | Show while book and shelf-location data are being retrieved; omit any loading text. |
| 13 | Unavailable copy location | Row notice | Warning Row notice `MSG-06`: `Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé.`; one line in place of that copy's Shelf location line: 20px warning-triangle icon + small `colour/warning-text` text, no border, no background. | Conditional | Show inside the shelf-location card, after the complete lines, for each physical copy whose codes are missing or inconsistent while another copy has a complete location (`FR-01-07`). The complete lines, `Lưu vào danh sách` and `Xem trên bản đồ` stay. |

## 4. States

| State | What the user sees | Trigger / outcome |
|---|---|---|
| Default | `Vị trí kệ sách`, book title and author, one shelf-location line per physical copy (the primary shelf location from the sync first), and applicable Save / View on map actions. | Reader opens Shelf location from the existing OPAC Book Detail page. |
| Empty | Not applicable: this is a single-book location view, not a list. | — |
| Loading | Skeleton in the shape of the content: title and author lines, a card with two shelf-location lines, two button-sized blocks; no loading text. | System retrieves the book and shelf-location data. |
| Warning — shelf location unavailable | `MSG-06` appears as a warning Banner in place of shelf-location details while the book title remains visible. Keep **«Lưu vào danh sách»** visible and hide **«Xem trên bản đồ»** because there is no usable room location. | No physical copy has a complete and consistent shelf location (`FR-01-07`). |
| Warning-2 — one copy without a shelf location | The complete Shelf location lines (`#3`) stay, the primary one first; each copy without a complete location shows the warning Row notice `MSG-06` (`#13`) in place of its line, after the complete lines. **«Lưu vào danh sách»** and **«Xem trên bản đồ»** stay; the map uses the first complete line. | At least one physical copy has a complete shelf location and another copy does not (`FR-01-01`, `FR-01-07`). |
| Error — network/load failure | Shared `MSG-04`: `Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.` with `Thử lại`. Keep data already shown. | A network/load request fails (`FR-04-20`). |
| Error-2 — save could not be sent | `#9` shows shared `MSG-20`: `Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.` with `#10` `Thử lại` at the top of the content. The book title and author, the shelf-location lines and both actions stay as they were; nothing is added to the saved list. `Thử lại` repeats the same save. | Sending `Lưu vào danh sách` fails because of a network or server error (`FR-04-20`). |
| Success — saved | Keep the Default layout and show `Đã lưu sách vào danh sách của bạn.` as a Toast. | The physical book is added to the Reader's saved list (`FR-03-06`). |
| Success — already saved | Keep the Default layout and show `Sách này đã có trong danh sách của bạn.` as an informational Toast. No duplicate is added. | The book already exists in the Reader's saved list (`FR-03-24`). |
| Information — online only | Show `Sách này chỉ có bản trực tuyến, không có vị trí trên kệ.` Do not show shelf location, Save or View on map. | The selected book has no physical copy (`FR-01-06`). |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Entry | Select `Shelf location` on the existing OPAC Book Detail page. | Retrieve and display the selected book's shelf-location information. | `S-F01-01` |
| 2 | Back | Select Back. | Return to the OPAC Book Detail page from which the Reader opened this screen. | Existing OPAC Book Detail (exit) |
| 3 | View on map | Select `Xem trên bản đồ`. | Open the library map at the floor of the primary shelf location, or of the first copy with a complete location when the primary one is incomplete, and highlight that room when its room code exists on the map. | `S-F01-02` |
| 4 | Save to my list — signed in | Select `Lưu vào danh sách`. | Check for an existing saved entry. If new, add the physical book and show the save Toast. | Stays on `S-F01-01` |
| 5 | Save to my list — not signed in | Select `Lưu vào danh sách`. | Ask the Reader to sign in through the shared sign-in modal. | `M-F00-01`; Sign in continues to `S-F00-01` |
| 6 | Save to my list — already saved | Select `Lưu vào danh sách` when the book is already saved. | Do not add a duplicate; show the already-saved informational Toast. | Stays on `S-F01-01` |
| 7 | Retry | Select `Thử lại` after `MSG-04` or `MSG-20`. | After `MSG-04`, load the page again; after `MSG-20`, repeat the same save. Retain the data already shown. | Stays on `S-F01-01` |

`M-F00-01` is a shared modal and is specified in the shared screen documentation; do not duplicate its content here.

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | Display the selected book's title and author and its shelf location, with one location line per physical copy whose codes are complete and consistent. The primary shelf location returned by the sync is listed first; it is the location used on the QR label and for the S-F02-03 order. | `FR-01-01`; `AD-UC-01`; Nhi wireframe notes |
| SR-002 | If the book is online-only, show the online-only information and do not show shelf location, Save or View on map. | `FR-01-06`; `AD-UC-01` |
| SR-003 | If no physical copy of the book has a complete shelf location (missing or inconsistent codes), show the exact `MSG-06` wording as a Banner (`#4`), keep the book title and **«Lưu vào danh sách»** visible, and do not show **«Xem trên bản đồ»**. | `FR-01-07`; `AD-UC-01` v1.3; UI Conventions v1.2 |
| SR-004 | Save (`Lưu vào danh sách`) is available for all physical books, even when shelf location is not yet available. | `FR-03-06`; `AD-UC-12`; Nhi wireframe notes |
| SR-005 | A Reader without a valid session must use `M-F00-01` before the signed-in Save action can continue. | `FR-04-08`; `AD-UC-12`; Screen List |
| SR-006 | Check for an existing saved entry before adding a book; do not create a duplicate. | `FR-03-24`; `AD-UC-12` |
| SR-007 | `Xem trên bản đồ` is a Could-scope action and is shown only when at least one physical copy has a complete shelf location; it is hidden when no copy has one. It opens the map at the primary shelf location, or at the first copy with a complete location when the primary one is incomplete. | `FR-01-03`; `AD-UC-01` v1.3; Screen List; Nhi wireframe notes |
| SR-008 | Do not add a link from this screen to the saved-books list. | Nhi wireframe notes |
| SR-009 | A network/load failure uses shared `MSG-04` and `Thử lại`. A save that cannot be sent uses shared `MSG-20` and `Thử lại`, which repeats the same save; the book information and shelf location stay on the screen. | `FR-04-20`; UI Conventions v1.2 |
| SR-010 | Do not display copy availability, borrowing status or a list of copies available to borrow. | W0 scope; Nhi wireframe notes |
| SR-011 | When some copies have a complete shelf location and others do not, show the complete lines and, for each other copy, the exact `MSG-06` wording as a warning Row notice (`#13`) in place of its line; never hide the complete lines. | `FR-01-01`; `FR-01-07`; `AD-UC-01` v1.4 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| `FR-01-01` | Displays the floor, room and shelf code for each physical copy of the selected book whose codes are complete and consistent. |
| `FR-01-06` | Displays the online-only information when the book has no physical copy. |
| `FR-01-07` | Displays `MSG-06` as a Banner when no copy has a complete shelf location (Save kept, View on map hidden), or as a Row notice on each copy without one when another copy has one. |
| `FR-01-03` | Provides the conditional `Xem trên bản đồ` entry to `S-F01-02` (Could scope) when a usable room location exists. |
| `FR-03-06` | Provides the Save action for physical books (including books without a shelf location yet). |
| `FR-03-24` | Displays already-saved feedback and prevents duplicate entries. |
| `FR-04-20` | Handles network/load errors with `MSG-04` and a save that could not be sent with `MSG-20`, each with `Thử lại`, keeping the book information and shelf location shown. |
| `FR-04-08` | Requires a valid Reader session for the Save action; sign-in is handled through `M-F00-01`. |

## 8. Responsive and accessibility notes

- Reader frame: 360px; export at 3x (1080px). Smallest supported width: 360px.
- Use UI Conventions v1.2 design tokens and typography; do not introduce arbitrary colours.
- Shelf-location lines include a map-pin icon and readable floor, room and shelf codes.
- Keep the full shelf code on one line where possible; do not rely on colour alone to communicate location or state.
- Interactive targets must be at least 44×44px, with a visible 2px focus ring.
- Text contrast: at least 4.5:1; meaningful control boundaries: at least 3:1.
- Toast feedback must remain readable and must not obscure the book title or essential location information.
- Book title, author and shelf codes are synced catalogue data; the values in the wireframe are examples.

## 9. Open questions

None.

---

## Completion checklist

- [x] All numbered elements in Nhi's notes (including `#12` Skeleton and `#13` Row notice) are accounted for.
- [x] Empty is marked not applicable with a reason.
- [x] Loading (with numbered export), location-unavailable warning, one-copy-without-location warning (`warning-2`), network-error, save-not-sent (`MSG-20`), saved, already-saved and online-only states are described.
- [x] Navigation targets use existing Screen IDs or existing OPAC destinations.
- [x] The shared sign-in modal is referenced, not redefined.
- [x] Success Toast wording and already-saved feedback follow UI Conventions §4.
- [x] Default, state and numbered exports are separate 1080px-wide images.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | A book with several physical copies: one line per copy, and which comes first? | One Shelf location line per physical copy; the primary shelf location returned by the sync is listed first. That primary location is the one used on the QR labels and for the order of S-F02-03. Decided by the group. | 22/11/2026 | [ad-uc-01.md](../../../activity/ad-uc-01.md) `s4`; [ui-conventions.md](../../ui/ui-conventions.md) section 2 Shelf location; [screen-spec-s-f02-03.md](screen-spec-s-f02-03.md) |
| DEC-02 | Wording of the success Toast for saving a book (FR-03-06)? | «Đã lưu sách vào danh sách của bạn.», following the Success pattern "what is done" of ui-conventions section 4. Decided by Chi. | 22/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 4; [s-f01-01-notes.md](../notes/s-f01-01-notes.md) |
| DEC-03 | Which component shows the book title? | Section title (ui-conventions section 3); there is no separate "Book title" component. Decided by Chi. | 22/11/2026 | [s-f01-01-notes.md](../notes/s-f01-01-notes.md) #2 |
