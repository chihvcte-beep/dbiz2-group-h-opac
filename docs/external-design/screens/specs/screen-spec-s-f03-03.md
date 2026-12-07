# Screen Spec: S-F03-03 Saved Books List

| Field | Value |
|---|---|
| Screen ID | `S-F03-03` |
| Screen name | Saved Books List |
| Actor | Reader |
| Priority | Should |
| Feature | `F-03` Discovery, Reading History & Recommendation |
| Activity diagrams | `AD-UC-12` |
| Mockup image | [s-f03-03.png](../img/s-f03-03/s-f03-03.png) |
| Status | Reviewed |
| Frame width | 360px (export at 3x = 1080px) |
| Wireframe source | [s-f03-03.html](../src/s-f03-03.html) (updated 04/12/2026; 06/12/2026: numbers in reading order, Load more button, states `warning` and `not-in-catalogue`) |
| Wireframe notes | [s-f03-03-notes.md](../notes/s-f03-03-notes.md) (same element numbers as section 3) |
| Wireframe author | Nhi |
| Screen spec author | Nhi |
| UI conventions | v1.6 |

## 1. Purpose

**Shown when:** A signed-in Reader opens **Saved books** from the existing OPAC personal area. If the Reader does not have a valid session, the shared sign-in modal `M-F00-01` is shown; choosing Sign in continues through `S-F00-01`, after which the saved-books request is resumed and the session is checked again.

**The user leaves this screen when:** They select Back to return to the existing OPAC personal area. Selecting **Bỏ khỏi danh sách** removes the selected saved book immediately and refreshes this same screen with a confirmation Toast. If no books remain, the Empty state is shown. Saving a physical book is performed from the existing OPAC book display / `S-F01-01` flow, not from this screen.

A missing shelf location (`MSG-06`) or a book no longer in the library catalogue (`MSG-18`) is a row-level notice on the affected book card, not a screen-level Error state. Other saved books remain visible and usable.

## 2. Mockup

The Default image of S-F03-03 (one screen, cropped), the numbered wireframe and one image per state.

![S-F03-03](../img/s-f03-03/s-f03-03.png)

**Numbered wireframe**

![S-F03-03 — numbered wireframe](../img/s-f03-03/s-f03-03-numbered.png)

[Open original numbered image](../img/s-f03-03/s-f03-03-numbered.png)

**State → Image**

| State | Image | Numbered image |
|---|---|---|
| Default | [s-f03-03.png](../img/s-f03-03/s-f03-03.png) | [s-f03-03-numbered.png](../img/s-f03-03/s-f03-03-numbered.png) |
| Empty | [s-f03-03-empty.png](../img/s-f03-03/s-f03-03-empty.png) | [s-f03-03-empty-numbered.png](../img/s-f03-03/s-f03-03-empty-numbered.png) |
| Loading | [s-f03-03-loading.png](../img/s-f03-03/s-f03-03-loading.png) | [s-f03-03-loading-numbered.png](../img/s-f03-03/s-f03-03-loading-numbered.png) |
| Error | [s-f03-03-error.png](../img/s-f03-03/s-f03-03-error.png) | [s-f03-03-error-numbered.png](../img/s-f03-03/s-f03-03-error-numbered.png) |
| Error-2 — removal could not be sent (`MSG-20`) | [s-f03-03-error-2.png](../img/s-f03-03/s-f03-03-error-2.png) | [s-f03-03-error-2-numbered.png](../img/s-f03-03/s-f03-03-error-2-numbered.png) |
| Success — removed | [s-f03-03-success.png](../img/s-f03-03/s-f03-03-success.png) | [s-f03-03-success-numbered.png](../img/s-f03-03/s-f03-03-success-numbered.png) |
| Sign-in required | [s-f03-03-sign-in-required.png](../img/s-f03-03/s-f03-03-sign-in-required.png) | [s-f03-03-sign-in-required-numbered.png](../img/s-f03-03/s-f03-03-sign-in-required-numbered.png) |
| Warning — shelf location unavailable (`MSG-06`) | [s-f03-03-warning.png](../img/s-f03-03/s-f03-03-warning.png) | [s-f03-03-warning-numbered.png](../img/s-f03-03/s-f03-03-warning-numbered.png) |
| Not in catalogue — book no longer in the library catalogue (`MSG-18`) | [s-f03-03-not-in-catalogue.png](../img/s-f03-03/s-f03-03-not-in-catalogue.png) | [s-f03-03-not-in-catalogue-numbered.png](../img/s-f03-03/s-f03-03-not-in-catalogue-numbered.png) |

Overview sheet of all states (reference only, not the main image): [s-f03-03-states.png](../img/s-f03-03/s-f03-03-states.png).

Use UI Conventions v1.6 for components, labels, messages and design tokens. Reader frame: 360px, target export at 3x (1080px).
**All images (exported from the HTML source, [ui-conventions.md](../../ui/ui-conventions.md) §8):** [s-f03-03-empty-numbered](../img/s-f03-03/s-f03-03-empty-numbered.png) · [s-f03-03-empty](../img/s-f03-03/s-f03-03-empty.png) · [s-f03-03-warning-numbered](../img/s-f03-03/s-f03-03-warning-numbered.png) · [s-f03-03-warning](../img/s-f03-03/s-f03-03-warning.png) · [s-f03-03-error-numbered](../img/s-f03-03/s-f03-03-error-numbered.png) · [s-f03-03-error](../img/s-f03-03/s-f03-03-error.png) · [s-f03-03-error-2-numbered](../img/s-f03-03/s-f03-03-error-2-numbered.png) · [s-f03-03-error-2](../img/s-f03-03/s-f03-03-error-2.png) · [s-f03-03-loading-numbered](../img/s-f03-03/s-f03-03-loading-numbered.png) · [s-f03-03-loading](../img/s-f03-03/s-f03-03-loading.png) · [s-f03-03-numbered](../img/s-f03-03/s-f03-03-numbered.png) · [s-f03-03-sign-in-required-numbered](../img/s-f03-03/s-f03-03-sign-in-required-numbered.png) · [s-f03-03-sign-in-required](../img/s-f03-03/s-f03-03-sign-in-required.png) · [s-f03-03-states](../img/s-f03-03/s-f03-03-states.png) · [s-f03-03-success-numbered](../img/s-f03-03/s-f03-03-success-numbered.png) · [s-f03-03-success](../img/s-f03-03/s-f03-03-success.png) · [s-f03-03-not-in-catalogue-numbered](../img/s-f03-03/s-f03-03-not-in-catalogue-numbered.png) · [s-f03-03-not-in-catalogue](../img/s-f03-03/s-f03-03-not-in-catalogue.png) · [s-f03-03](../img/s-f03-03/s-f03-03.png)

## 3. Element inventory

Numbering follows Nhi's wireframe notes and [s-f03-03-numbered.png](../img/s-f03-03/s-f03-03-numbered.png). Row notices (`#6`, `#7`) replace the shelf-location line inside the affected book card without borders or background fill.

| # | Element | Type | Content / data source | Required | Validation / visibility |
|---|---|---|---|---|---|
| 1 | Screen title and back navigation | Screen header | `Sách đã lưu` | Yes | Back returns to the existing OPAC personal area. |
| 2 | Screen subtitle | Hint text | `Danh sách sách bản giấy bạn đã lưu` under the title. | Yes | Shown below the screen header. |
| 3 | Saved book entry | Book row | Book cover image, title and author for each saved physical book. Data source: Reader's saved-books list, sorted newest-saved first. | Conditional | Show up to 20 rows initially, sorted by most recently saved first. |
| 4 | Access-format label | Format label | `Bản giấy` with an icon. | Conditional | UC-12 saves physical books only. Do not rely on colour alone. Hidden when the book is no longer in the library catalogue (`#7`). |
| 5 | Shelf location | Shelf location line | Synced location in the format `Tầng n · Phòng code · Kệ code`, with a location-pin icon. | Conditional | Show when shelf location is available: the primary shelf location, or the first copy with a complete location when the primary one is incomplete (`FR-01-01`); keep the full shelf code on one line where possible. Replaced by `#6` or `#7` when the shelf location is unavailable or the book is no longer in the library catalogue. |
| 6 | Unavailable shelf location | Row notice | Warning Row notice (`MSG-06`): `Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé.`; one line in place of the Shelf location line: 20px warning-triangle icon + small `colour/warning-text` text, no border, no background. | Conditional | Replaces `#5` on the affected book card only (`FR-01-07`). Other saved books remain visible. |
| 7 | Book no longer in the catalogue | Row notice | Informational Row notice (`MSG-18`): `Sách này không còn trong danh mục của thư viện.`; one line in place of the Shelf location line: 20px info icon + small `colour/info-text` text, no border, no background. | Conditional | Replaces `#4` and `#5` on the affected book card when the daily sync no longer finds the book in the catalogue; keeps title, author and `#8` (`FR-03-26`). |
| 8 | Remove saved book | Secondary button | `Bỏ khỏi danh sách` | Conditional | Removes the selected book immediately and refreshes the list with a Toast. Should-scope action (`FR-03-08`). |
| 9 | Load more saved books | Load more button | `Xem thêm` | Conditional | Shown below the list when more than 20 saved books exist; appends the next 20 items in newest-saved-first order. |
| 10 | Empty-list message | Empty state | `Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách.` | Conditional | Show when the Reader has no saved books (`FR-03-25`). |
| 11 | Sign-in required message | Empty state | `MSG-01` body: `Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.` with lock icon. | Conditional | Show only in the Sign-in required state. |
| 12 | Sign-in button | Primary button | `Đăng nhập`; opens `M-F00-01` again. | Conditional | Show only in the Sign-in required state. |
| 13 | Loading placeholders | Skeleton | Card-shaped skeleton blocks matching a saved book card (one cover block + two text lines per card, `ui-conventions §3 Skeleton`). | Conditional | Show while saved books and shelf locations are being retrieved; omit loading text (`MSG-05`). |
| 14 | Error message | Banner | Error Banner at the top of the content: `MSG-04` when the list cannot load (`Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.`); `MSG-20` when a removal could not be sent (`Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.`). | Conditional | Show when the saved-books list cannot be loaded or `Bỏ khỏi danh sách` could not be sent. Retain the list already shown. |
| 15 | Retry action | Secondary button | `Thử lại` inside `#14` | Conditional | After `MSG-04` retries retrieving the saved-books list; after `MSG-20` repeats the same removal. If the book is no longer in the list (the earlier removal went through but its answer was lost), the removal counts as done: show the removal Toast (`#16`) and the list read again (`FR-03-08`). |
| 16 | Removal success feedback | Toast | `Đã bỏ sách khỏi danh sách.` | Conditional | Show immediately after removal while the refreshed list is displayed. |

## 4. States

| State | What the user sees | Trigger / outcome |
|---|---|---|
| Default | `Sách đã lưu` and the Reader's saved physical books sorted newest-saved first (20 rows per page + `Xem thêm` if more than 20 exist). Each row shows a cover image, title, author, `Bản giấy` label, synced shelf location and `Bỏ khỏi danh sách` action. | Signed-in Reader opens the saved-books list and the list contains entries. |
| Empty | `Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách.` | The Reader has no saved books (`FR-03-25`). |
| Loading | Card-shaped Skeleton placeholders (`#13`, each with a cover placeholder block and two text lines) while saved books and shelf locations are retrieved; no loading text (`MSG-05`). | The saved-books list is being retrieved. |
| Error | Shared `MSG-04` Banner and `Thử lại` action. Retain any data already shown. | The saved-books list fails to load (`FR-04-20`). |
| Error-2 — removal could not be sent | `#14` shows shared `MSG-20` (`Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.`) with `#15` `Thử lại` at the top of the content. The current saved list stays as it was, including the book the Reader tried to remove; no Toast. `Thử lại` repeats the same removal. If the book is no longer in the list (the earlier removal went through but its answer was lost), the removal counts as done: show the removal Toast (`#16`) and the list read again (`FR-03-08`). | Sending `Bỏ khỏi danh sách` fails because of a network or server error (`FR-04-20`). |
| Success — removed | The selected book has been removed immediately (no confirmation modal), the list is refreshed and a short success Toast (`Đã bỏ sách khỏi danh sách.`) appears. If no books remain, show Empty. | Reader selects `Bỏ khỏi danh sách` and the removal succeeds (`FR-03-08`). |
| Sign-in required | Header `#1` and `#2`; body shows `#11` and the Primary button `#12` `Đăng nhập`. No saved book is shown. | The Reader chose `Để sau` in `M-F00-01`. |
| Warning — shelf location unavailable (`MSG-06`) | Only the affected book card replaces its shelf-location line with a warning Row notice (`#6`, `MSG-06`, warning icon, no border/fill). All other saved books remain visible and usable. | The affected book's shelf location is missing or inconsistent (`FR-01-07`). Row-level state. |
| Not in catalogue — book no longer in the library catalogue (`MSG-18`) | The affected card keeps the title and author, replaces `#4` and `#5` with an informational Row notice (`#7`, `MSG-18`, info icon, no border/fill), and offers only `Bỏ khỏi danh sách`. Other saved books are unchanged. | The book is missing from the latest successful catalogue sync (`FR-04-09`, `FR-03-26`). Row-level state. |

## 5. Interactions and navigation

| # | Element / event | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Entry from existing OPAC personal area | Reader opens `Saved books`. | Check Reader session. If valid, retrieve saved physical books sorted newest-saved first (20 rows initially) and their synced shelf locations. If not signed in, ask the Reader to sign in. | `S-F03-03`; if not signed in, `M-F00-01` → `S-F00-01` |
| 2 | Back navigation | Reader taps Back. | Return to the existing OPAC personal area. | Existing OPAC personal area (exit) |
| 3 | Saved book entry | Reader views a saved book. | Display its title, author, `Bản giấy` label and synced shelf location where available. | Stays on `S-F03-03` |
| 4 | Unavailable shelf location | System finds missing or inconsistent shelf-location data for one saved book. | Show warning Row notice `MSG-06` (`#6`) in place of the shelf-location line on that card; keep other saved books visible. | Stays on `S-F03-03` |
| 5 | Remove saved book | Reader selects `Bỏ khỏi danh sách`. | Delete the selected entry immediately without a confirmation modal, refresh the list and show the success Toast (`#16`). If no entries remain, show Empty. | Stays on `S-F03-03` |
| 6 | Load more | Reader selects `Xem thêm` (`#9`). | Load and append the next 20 saved books in newest-saved-first order. | Stays on `S-F03-03` |
| 7 | Retry | Reader selects `Thử lại` after `MSG-04` or `MSG-20`. | After `MSG-04`, retry retrieving the saved-books list; after `MSG-20`, repeat the same removal. If the book is no longer in the list (the earlier removal went through but its answer was lost), the removal counts as done: show the removal Toast (`#16`) and the list read again (`FR-03-08`). | Stays on `S-F03-03` |
| 8 | Save a physical book | Reader saves a physical book from the existing OPAC book display / `S-F01-01` flow. | This is outside `S-F03-03`; after saving, the entry becomes available at the top of this list. | Existing OPAC book display / `S-F01-01` (outside this screen) |
| 9 | Sign in | Reader selects `Đăng nhập` in the Sign-in required state. | Open the sign-in prompt again. | `M-F00-01` (variant `MSG-01`) |
| 10 | Book no longer in the catalogue | System finds that a saved book is marked "no longer in the catalogue". | Show informational Row notice `MSG-18` (`#7`) in place of format and shelf location, keeping only `Bỏ khỏi danh sách`; other saved books stay as they are. | Stays on `S-F03-03` |

`M-F00-01` and `S-F00-01` are shared sign-in components; their content is specified in the shared screen documentation. No confirmation modal is defined for Remove.

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | Access to the saved-books list requires a valid Reader session. | `FR-04-08`; `AD-UC-12` |
| SR-002 | If the Reader is not signed in, use shared `M-F00-01`; do not create a separate sign-in screen for UC-12. `Để sau` or `Huỷ` leaves the Reader on this screen in the Sign-in required state. | `FR-04-08`; Screen List |
| SR-003 | Saved books are sorted with the most recently saved book first. Display 20 rows initially and provide `Xem thêm` to load 20 additional rows per tap. | [ui-conventions.md](../../ui/ui-conventions.md) §3 |
| SR-004 | The list contains saved physical books only; show the `Bản giấy` format label with an icon. | `FR-03-06`, `FR-03-07`; `AD-UC-12` |
| SR-005 | Display each saved book's title, author and synced shelf location. | `FR-03-07`; `AD-UC-12` |
| SR-006 | If a saved book's shelf location is missing or inconsistent, display exact `MSG-06` as a warning **Row notice** (`#6`, replacing the shelf-location line, no border/fill) on that book's card only; other saved books remain visible. | `FR-01-07`; `AD-UC-12` |
| SR-007 | If no books have been saved, show the approved empty-list message. | `FR-03-25`; UI Conventions v1.6 |
| SR-008 | Remove (`Bỏ khỏi danh sách`) deletes the selected saved entry immediately without a confirmation modal, refreshes this screen and shows a short success Toast. If the list becomes empty, show Empty. | `FR-03-08`; `AD-UC-12`; Screen List |
| SR-009 | A network/load failure uses shared `MSG-04` and `Thử lại`; data already shown is kept. A removal that cannot be sent uses shared `MSG-20` and `Thử lại`, which repeats the same removal; the current saved list stays as it was. A repeated removal of a book that is no longer in the list counts as done: Toast and the list read again. | `FR-04-20`; Screen List notes; UI Conventions v1.6 |
| SR-010 | Saving a physical book is performed from the existing OPAC book display / `S-F01-01`, not from this list screen. | `FR-03-06`; `AD-UC-12`; Screen List |
| SR-011 | A saved book that is no longer in the catalogue stays in the list until the Reader removes it: title and author, exact `MSG-18` as an informational **Row notice** (`#7`, no border/fill), no format label, no shelf location, `Bỏ khỏi danh sách` only. | `FR-03-26` |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| `FR-03-06` | Displays physical books that were saved through the Save action on the existing book display / `S-F01-01`. |
| `FR-03-07` | Displays the Reader's saved physical books (newest first, 20 rows per batch) and each book's synced shelf location. |
| `FR-03-08` | Allows the Reader to remove a saved book immediately and displays the refreshed list with a Toast; a repeated removal of a book already removed counts as done. |
| `FR-03-25` | Displays the empty-list message when no books have been saved. |
| `FR-01-07` | Displays `MSG-06` as a warning Row notice for an affected saved-book card when shelf location is missing or inconsistent. |
| `FR-03-26` | Displays `MSG-18` as an informational Row notice and only the remove action on the card of a saved book that is no longer in the catalogue. |
| `FR-04-08` | Enforces the Reader-session requirement before the saved-books request is allowed. |
| `FR-04-20` | Displays the `MSG-04` network-error Banner with `Thử lại` when the saved-books list cannot be loaded, and `MSG-20` with `Thử lại` when a removal could not be sent; keeps the list already shown. |

## 8. Responsive and accessibility notes

- Reader frame: 360px; export at 3x (1080px). Smallest supported width: 360px.
- Use UI Conventions v1.6 design tokens and typography.
- Format labels must use an icon and the Vietnamese word `Bản giấy`; never communicate format by colour alone.
- Shelf-location lines include a location-pin icon and show floor, room and shelf codes. Keep the full shelf code on one line where possible.
- Row notices (`MSG-06`, `MSG-18`) use the `.row-notice` component (icon + text, no frame/background) in place of the shelf-location line so they stay scoped to the affected card without visual clutter.
- Interactive targets must be at least 44×44px, with a visible 2px focus ring.
- Text contrast: at least 4.5:1; meaningful control boundaries: at least 3:1.
- Empty, loading, error and success feedback must remain distinguishable without relying on colour alone.
- Book titles, authors and shelf codes are synced catalogue data; the values in the wireframe are examples.

## 9. Open questions

None.

---

## Completion checklist

- [x] All 16 numbered elements are accounted for; numbers run in reading order and match the notes and the HTML (renumbered 06/12/2026).
- [x] Default, Empty, Loading (with card-shaped Skeletons), Error, Error-2 (removal not sent, `MSG-20`), Success, Sign-in required, Warning (shelf location unavailable) and Not in catalogue states are described.
- [x] Row notices (`MSG-06` warning, `MSG-18` informational) replace inline banners inside book cards.
- [x] Newest-saved-first sorting and 20-row pagination with `Xem thêm` are specified.
- [x] Remove is documented without a confirmation modal.
- [x] Sign-in uses the shared modal and sign-in screen, and Sign-in required images are listed in Section 2.
- [x] Default, state and numbered exports are separate 1080px-wide images.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Wording of the Toast after removing a saved book? | «Đã bỏ sách khỏi danh sách.», following the Success pattern "Đã …" of ui-conventions section 4. Decided by Chi. | 22/11/2026 | [s-f03-03-notes.md](../notes/s-f03-03-notes.md) #10 |
