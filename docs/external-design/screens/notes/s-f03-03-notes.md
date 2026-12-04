# Wireframe notes: S-F03-03 Saved books list

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v0.16 (numbers match the screen spec, 04/12/2026) · Author: Nhi

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Screen title and back navigation | Screen header | “Sách đã lưu”. Back returns to the existing OPAC personal area. | — |
| 2 | Saved book entry | Book row | Book cover image (D67), title and author for each saved physical book. Data comes from the reader’s saved-books list, sorted newest-saved first (20 rows initially, D99). | FR-03-07 |
| 3 | Access-format label | Format label | “Bản giấy”. UC-12 saves physical books only. Show an icon with the label; do not rely on colour alone. Hidden if the book is withdrawn (`#14`). | FR-03-06, FR-03-07 |
| 4 | Shelf location | Shelf location line | Show the synced location in the format “Tầng n · Phòng code · Kệ code”, with a location-pin icon. Keep the full shelf code on one line where possible. Replaced by `#5` or `#14` when unavailable/withdrawn. | FR-03-07 |
| 5 | Unavailable shelf location | Row notice | Warning Row notice (MSG-06): “Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé.” with warning triangle icon, no border, no background (D102). Replaces `#4` on the affected book card only; other saved books remain visible. | FR-01-07 |
| 6 | Remove saved book | Secondary button | “Bỏ khỏi danh sách”. Remove the selected book immediately and refresh the list with a Toast. No confirmation modal (D94). | FR-03-08 |
| 7 | Empty-list message | Empty state | “Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách.” | FR-03-25 |
| 8 | Load error | Banner | MSG-04: “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” Keep data already shown. | FR-04-20 |
| 9 | Retry action | Secondary button | “Thử lại”. Retry retrieving the saved-books list. | FR-04-20 |
| 10 | Removal success feedback | Toast | Short success feedback after immediate removal: “Đã bỏ sách khỏi danh sách.” The list is refreshed underneath (D94). | FR-03-08 |
| 11 | Screen subtitle | Hint text | “Danh sách sách bản giấy bạn đã lưu” under the title. | — |
| 12 | Sign-in required message | Empty state | MSG-01 body “Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.” with a lock icon (D68). | FR-04-08 |
| 13 | Sign-in button | Primary button | “Đăng nhập”; opens M-F00-01 again (D68). | FR-04-08 |
| 14 | Book no longer in the catalogue | Row notice | Informational Row notice (MSG-18): “Sách này không còn trong danh mục của thư viện.” with info icon, no border, no background (D102). Replaces `#3` and `#4` on that book’s card; “Bỏ khỏi danh sách” is its only action (D78). | FR-03-26 |
| 15 | Loading placeholders | Skeleton | Card-shaped skeleton blocks matching a saved book card (one cover block + two text lines per card, `ui-conventions §3 Skeleton`). | FR-03-07 |
| 16 | Load more saved books | Secondary button | “Xem thêm”. Shown below the list when more than 20 saved books exist; appends the next 20 items in newest-saved-first order (D99). | FR-03-07 |

## States drawn

| State | Image | Numbered image | What the user sees | Source / FR |
|---|---|---|---|---|
| Default | [s-f03-03.png](../img/s-f03-03/s-f03-03.png) | [s-f03-03-numbered.png](../img/s-f03-03/s-f03-03-numbered.png) | Saved physical books sorted newest-saved first (20 rows per batch + “Xem thêm” button `#16` when more than 20 exist, D99), with format labels, synced shelf locations and “Bỏ khỏi danh sách” actions. | FR-03-06, FR-03-07, FR-03-08 |
| Empty | [s-f03-03-empty.png](../img/s-f03-03/s-f03-03-empty.png) | [s-f03-03-empty-numbered.png](../img/s-f03-03/s-f03-03-empty-numbered.png) | “Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách.” | FR-03-25; UI Conventions §4 |
| Loading | [s-f03-03-loading.png](../img/s-f03-03/s-f03-03-loading.png) | [s-f03-03-loading-numbered.png](../img/s-f03-03/s-f03-03-loading-numbered.png) | Card-shaped Skeleton placeholders (`#15`, one cover block + two text lines per card) while saved books and shelf locations are retrieved. | FR-03-07; MSG-05 |
| Error | [s-f03-03-error.png](../img/s-f03-03/s-f03-03-error.png) | [s-f03-03-error-numbered.png](../img/s-f03-03/s-f03-03-error-numbered.png) | Shared MSG-04 banner and “Thử lại” action. Retain any data already shown. | FR-04-20 |
| Success | [s-f03-03-success.png](../img/s-f03-03/s-f03-03-success.png) | [s-f03-03-success-numbered.png](../img/s-f03-03/s-f03-03-success-numbered.png) | The selected book has been removed immediately (D94), the list is refreshed, and a short success Toast appears. | FR-03-08 |
| Sign-in required | [s-f03-03-sign-in-required.png](../img/s-f03-03/s-f03-03-sign-in-required.png) | [s-f03-03-sign-in-required-numbered.png](../img/s-f03-03/s-f03-03-sign-in-required-numbered.png) | Header `#1` and `#11`; body shows `#12` and Primary button `#13` “Đăng nhập” when the Reader chose “Để sau” in M-F00-01 (D68). | FR-04-08 |
| Location unavailable | [s-f03-03-error-2.png](../img/s-f03-03/s-f03-03-error-2.png) | [s-f03-03-error-2-numbered.png](../img/s-f03-03/s-f03-03-error-2-numbered.png) | The affected card replaces its shelf-location line with warning Row notice `#5` (MSG-06, warning icon, no border/fill, D102); other saved books remain visible. | FR-01-07; MSG-06 |
| Withdrawn — no longer in the catalogue | [s-f03-03-withdrawn.png](../img/s-f03-03/s-f03-03-withdrawn.png) | [s-f03-03-withdrawn-numbered.png](../img/s-f03-03/s-f03-03-withdrawn-numbered.png) | “Quản trị học” left the catalogue: title and author, informational Row notice `#14` (MSG-18, info icon, no border/fill, D102), “Bỏ khỏi danh sách” only; other cards are unchanged. | FR-03-26; MSG-18; D78 |

## Actions and where they go

| Element / event | User action | Result / destination |
|---|---|---|
| Saved books link on the existing OPAC personal area | Reader opens the saved-books list. | If signed in, open S-F03-03 (newest saved first, 20 rows). If not signed in, open M-F00-01; choosing “Đăng nhập” continues through S-F00-01. |
| Back navigation | Reader taps Back. | Existing OPAC personal area (exit destination). |
| Remove saved book | Reader taps “Bỏ khỏi danh sách”. | Delete the selected saved entry immediately without a confirmation modal (D94), refresh S-F03-03 and show success Toast. If no books remain, show Empty. |
| Load more | Reader taps “Xem thêm” (`#16`). | Append the next 20 saved books in newest-saved-first order (D99); stay on S-F03-03. |
| Retry | Reader taps “Thử lại” after a load error. | Retry retrieving the saved-books list; stay on S-F03-03. |
| Save a physical book | Reader saves a physical book from the existing OPAC book display / S-F01-01 flow. | This action is outside S-F03-03; the saved entry becomes available at the top of this list. |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f03-03).