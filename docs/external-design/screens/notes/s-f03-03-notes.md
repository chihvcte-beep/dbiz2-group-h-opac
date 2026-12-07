# Wireframe notes: S-F03-03 Saved books list

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v1.4 (numbers, names and component types match the screen spec and the HTML; renumbered in reading order 06/12/2026) · Author: Nhi

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Screen title and back navigation | Screen header | “Sách đã lưu”. Back returns to the existing OPAC personal area. | — |
| 2 | Screen subtitle | Hint text | “Danh sách sách bản giấy bạn đã lưu” under the title. | — |
| 3 | Saved book entry | Book row | Book cover image, title and author for each saved physical book. Data comes from the reader’s saved-books list, sorted newest-saved first (20 rows initially). | FR-03-07 |
| 4 | Access-format label | Format label | “Bản giấy”. UC-12 saves physical books only. Show an icon with the label; do not rely on colour alone. Hidden when the book is no longer in the library catalogue (`#7`). | FR-03-06, FR-03-07 |
| 5 | Shelf location | Shelf location line | Show the synced location in the format “Tầng n · Phòng code · Kệ code”, with a location-pin icon. Keep the full shelf code on one line where possible. Replaced by `#6` or `#7` when the shelf location is unavailable or the book is no longer in the library catalogue. | FR-03-07 |
| 6 | Unavailable shelf location | Row notice | Warning Row notice (MSG-06): “Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé.”; one line in place of the Shelf location line: 20px warning-triangle icon + small `colour/warning-text` text, no border, no background. Replaces `#5` on the affected book card only; other saved books remain visible. | FR-01-07 |
| 7 | Book no longer in the catalogue | Row notice | Informational Row notice (MSG-18): “Sách này không còn trong danh mục của thư viện.”; one line in place of the Shelf location line: 20px info icon + small `colour/info-text` text, no border, no background. Replaces `#4` and `#5` on that book’s card; “Bỏ khỏi danh sách” is its only action. | FR-03-26 |
| 8 | Remove saved book | Secondary button | “Bỏ khỏi danh sách”. Remove the selected book immediately and refresh the list with a Toast. No confirmation modal. | FR-03-08 |
| 9 | Load more saved books | Load more button | “Xem thêm”. Shown below the list when more than 20 saved books exist; appends the next 20 items in newest-saved-first order. | FR-03-07 |
| 10 | Empty-list message | Empty state | “Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách.” | FR-03-25 |
| 11 | Sign-in required message | Empty state | MSG-01 body “Bạn cần đăng nhập bằng thẻ thư viện để làm việc này.” with a lock icon. | FR-04-08 |
| 12 | Sign-in button | Primary button | “Đăng nhập”; opens M-F00-01 again. | FR-04-08 |
| 13 | Loading placeholders | Skeleton | Card-shaped skeleton blocks matching a saved book card (one cover block + two text lines per card, `ui-conventions §3 Skeleton`). | FR-03-07 |
| 14 | Error message | Banner | Error Banner at the top of the content: MSG-04 when the list cannot load (“Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.”); MSG-20 when a removal could not be sent (“Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.”). Keep the list already shown. | FR-04-20 |
| 15 | Retry action | Secondary button | “Thử lại” inside #14. After MSG-04 retries retrieving the saved-books list; after MSG-20 repeats the same removal; if the book is no longer in the list, the removal counts as done (Toast #16 and the list read again). | FR-04-20, FR-03-08 |
| 16 | Removal success feedback | Toast | Short success feedback after immediate removal: “Đã bỏ sách khỏi danh sách.” The list is refreshed underneath. | FR-03-08 |

## States drawn

| State | Image | Numbered image | What the user sees | Source / FR |
|---|---|---|---|---|
| Default | [s-f03-03.png](../img/s-f03-03/s-f03-03.png) | [s-f03-03-numbered.png](../img/s-f03-03/s-f03-03-numbered.png) | Saved physical books sorted newest-saved first (20 rows per batch + “Xem thêm” button `#9` when more than 20 exist), with format labels, synced shelf locations and “Bỏ khỏi danh sách” actions. | FR-03-06, FR-03-07, FR-03-08 |
| Empty | [s-f03-03-empty.png](../img/s-f03-03/s-f03-03-empty.png) | [s-f03-03-empty-numbered.png](../img/s-f03-03/s-f03-03-empty-numbered.png) | “Bạn chưa lưu sách nào. Bấm Lưu vào danh sách ở trang vị trí kệ sách.” | FR-03-25; UI Conventions §4 |
| Loading | [s-f03-03-loading.png](../img/s-f03-03/s-f03-03-loading.png) | [s-f03-03-loading-numbered.png](../img/s-f03-03/s-f03-03-loading-numbered.png) | Card-shaped Skeleton placeholders (`#13`, one cover block + two text lines per card) while saved books and shelf locations are retrieved. | FR-03-07; MSG-05 |
| Error | [s-f03-03-error.png](../img/s-f03-03/s-f03-03-error.png) | [s-f03-03-error-numbered.png](../img/s-f03-03/s-f03-03-error-numbered.png) | Shared MSG-04 banner and “Thử lại” action. Retain any data already shown. | FR-04-20 |
| Error-2 — removal could not be sent | [s-f03-03-error-2.png](../img/s-f03-03/s-f03-03-error-2.png) | [s-f03-03-error-2-numbered.png](../img/s-f03-03/s-f03-03-error-2-numbered.png) | “Bỏ khỏi danh sách” could not be sent: #14 shows MSG-20 with #15 “Thử lại” at the top of the content; the current saved list (#3–#5, #8, #9) stays as it was, including the book the reader tried to remove; no Toast. “Thử lại” repeats the same removal. | FR-04-20 |
| Success — removed | [s-f03-03-success.png](../img/s-f03-03/s-f03-03-success.png) | [s-f03-03-success-numbered.png](../img/s-f03-03/s-f03-03-success-numbered.png) | The selected book has been removed immediately, the list is refreshed, and a short success Toast appears. | FR-03-08 |
| Sign-in required | [s-f03-03-sign-in-required.png](../img/s-f03-03/s-f03-03-sign-in-required.png) | [s-f03-03-sign-in-required-numbered.png](../img/s-f03-03/s-f03-03-sign-in-required-numbered.png) | Header `#1` and `#2`; body shows `#11` and Primary button `#12` “Đăng nhập” when the Reader chose “Để sau” in M-F00-01. | FR-04-08 |
| Warning — shelf location unavailable (`MSG-06`) | [s-f03-03-warning.png](../img/s-f03-03/s-f03-03-warning.png) | [s-f03-03-warning-numbered.png](../img/s-f03-03/s-f03-03-warning-numbered.png) | The affected card replaces its shelf-location line with warning Row notice `#6` (MSG-06, warning icon, no border/fill); other saved books remain visible. | FR-01-07; MSG-06 |
| Not in catalogue — book no longer in the library catalogue (`MSG-18`) | [s-f03-03-not-in-catalogue.png](../img/s-f03-03/s-f03-03-not-in-catalogue.png) | [s-f03-03-not-in-catalogue-numbered.png](../img/s-f03-03/s-f03-03-not-in-catalogue-numbered.png) | “Quản trị học” is no longer in the library catalogue: title and author, informational Row notice `#7` (MSG-18, info icon, no border/fill), “Bỏ khỏi danh sách” only; other cards are unchanged. | FR-03-26; MSG-18 |

## Actions and where they go

| Element / event | User action | Result / destination |
|---|---|---|
| Saved books link on the existing OPAC personal area | Reader opens the saved-books list. | If signed in, open S-F03-03 (newest saved first, 20 rows). If not signed in, open M-F00-01; choosing “Đăng nhập” continues through S-F00-01. |
| Back navigation | Reader taps Back. | Existing OPAC personal area (exit destination). |
| Remove saved book | Reader taps “Bỏ khỏi danh sách”. | Delete the selected saved entry immediately without a confirmation modal, refresh S-F03-03 and show success Toast. If no books remain, show Empty. |
| Load more | Reader taps “Xem thêm” (`#9`). | Append the next 20 saved books in newest-saved-first order; stay on S-F03-03. |
| Retry | Reader taps “Thử lại” after a load error (MSG-04) or a removal that could not be sent (MSG-20). | Retry retrieving the saved-books list, or repeat the same removal (a book no longer in the list counts as removed: Toast and the list read again); stay on S-F03-03. |
| Save a physical book | Reader saves a physical book from the existing OPAC book display / S-F01-01 flow. | This action is outside S-F03-03; the saved entry becomes available at the top of this list. |

## Open questions

None.