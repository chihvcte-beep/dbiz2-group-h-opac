# Wireframe notes: S-F01-01 Shelf location 

Actor: Reader · Frame: 360px (exported at 3x / 1080px) · UI conventions: v1.2 (numbers, names and component types match the screen spec, 06/12/2026) · Author: Nhi

## Elements

| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back button and screen title | Screen header | “Vị trí kệ sách”. Back returns to the existing OPAC Book Detail page. | — |
| 2 | Book title and author | Section title | Book catalogue › title and author; sample: “Principles of Economics” — “N. Gregory Mankiw”. | FR-01-01 |
| 3 | Shelf location line | Shelf location line | Book placement & library layout › floor, room code and shelf code, one line per physical copy whose codes are complete and consistent, the primary shelf location first; samples “Tầng 2 · Phòng R-204 · Kệ S-12”, “Tầng 1 · Phòng R-102 · Kệ B-01”. | FR-01-01 |
| 4 | Unavailable shelf location | Banner | MSG-06 (warning Banner, warning-triangle icon; never an error): “Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé.” Shown only when no physical copy has a complete shelf location. Keep the book title and “Lưu vào danh sách” visible; hide “Xem trên bản đồ”. | FR-01-07 |
| 5 | Online-only information | Banner | Info Banner: “Sách này chỉ có bản trực tuyến, không có vị trí trên kệ.” Do not show shelf locations, Save or View on map. | FR-01-06 |
| 6 | Save to my list | Primary button | “Lưu vào danh sách”; available for physical books, including when shelf location is not yet available. | FR-03-06 |
| 7 | View on map | Secondary button | “Xem trên bản đồ”; show only when at least one physical copy has a complete shelf location; opens the map at the primary shelf location, or at the first complete copy when the primary one is incomplete. | FR-01-03 |
| 8 | Save confirmation | Toast | “Đã lưu sách vào danh sách của bạn.” | FR-03-06 |
| 9 | Error message | Banner | Error Banner at the top of the content: MSG-04 when the page cannot load (“Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.”); MSG-20 when saving the book could not be sent (“Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.”). | FR-04-20 |
| 10 | Retry | Secondary button | “Thử lại” inside #9; after MSG-04 loads the page again, after MSG-20 repeats the same save. | FR-04-20 |
| 11 | Already-saved feedback | Toast | Informational Toast (info icon): “Sách này đã có trong danh sách của bạn.” | FR-03-24 |
| 12 | Loading placeholders | Skeleton | Grey blocks in the shape of the content while data loads: a title line and a shorter author line, a card with two shelf-location lines (pin-sized block + line), and two button-sized blocks. | FR-01-01 |
| 13 | Unavailable copy location | Row notice | Warning Row notice MSG-06 (“Chưa có vị trí kệ của sách này. Bạn hỏi quầy thông tin ở tầng trệt nhé.”) in place of the line of a copy whose codes are missing or inconsistent, while another copy has a complete line; no border, no background. | FR-01-07 |

## States drawn

| State | Image | Numbered image | What the user sees | FR |
|---|---|---|---|---|
| Default | [s-f01-01.png](../img/s-f01-01/s-f01-01.png) | [s-f01-01-numbered.png](../img/s-f01-01/s-f01-01-numbered.png) | Book title and author; one shelf-location line for each physical copy, the primary shelf location first; Save and View on map actions. | FR-01-01, FR-03-06, FR-01-03 |
| Empty | Not applicable | — | This is a single-book location view, not a list; no separate Empty state is defined. | — |
| Loading | [s-f01-01-loading.png](../img/s-f01-01/s-f01-01-loading.png) | [s-f01-01-loading-numbered.png](../img/s-f01-01/s-f01-01-loading-numbered.png) | Skeleton (`#12`) in the shape of the title, author, shelf-location lines and buttons while data loads. | FR-01-01 |
| Warning — shelf location unavailable | [s-f01-01-warning.png](../img/s-f01-01/s-f01-01-warning.png) | [s-f01-01-warning-numbered.png](../img/s-f01-01/s-f01-01-warning-numbered.png) | Book title remains visible; show the exact MSG-06 warning Banner instead of shelf details. Keep “Lưu vào danh sách” visible and hide “Xem trên bản đồ”. | FR-01-07 |
| Warning-2 — one copy without a shelf location | [s-f01-01-warning-2.png](../img/s-f01-01/s-f01-01-warning-2.png) | [s-f01-01-warning-2-numbered.png](../img/s-f01-01/s-f01-01-warning-2-numbered.png) | The complete line “Tầng 2 · Phòng R-204 · Kệ S-12” stays; the second copy shows the MSG-06 Row notice (#13) in place of its line; both actions stay. | FR-01-01, FR-01-07 |
| Error — network/load failure | [s-f01-01-error.png](../img/s-f01-01/s-f01-01-error.png) | [s-f01-01-error-numbered.png](../img/s-f01-01/s-f01-01-error-numbered.png) | Show MSG-04 and the “Thử lại” action when the page cannot load. | FR-04-20 |
| Error-2 — save could not be sent | [s-f01-01-error-2.png](../img/s-f01-01/s-f01-01-error-2.png) | [s-f01-01-error-2-numbered.png](../img/s-f01-01/s-f01-01-error-2-numbered.png) | “Lưu vào danh sách” could not be sent: #9 shows MSG-20 with #10 “Thử lại” at the top of the content; the book title and author (#2), the shelf-location lines (#3) and both actions (#6, #7) stay; nothing is saved. “Thử lại” repeats the same save. | FR-04-20 |
| Success — saved | [s-f01-01-success.png](../img/s-f01-01/s-f01-01-success.png) | [s-f01-01-success-numbered.png](../img/s-f01-01/s-f01-01-success-numbered.png) | Keep the Default layout and show the save-confirmation Toast. | FR-03-06 |
| Success — already saved | [s-f01-01-success-2.png](../img/s-f01-01/s-f01-01-success-2.png) | [s-f01-01-success-2-numbered.png](../img/s-f01-01/s-f01-01-success-2-numbered.png) | Keep the Default layout and show the already-saved informational Toast. | FR-03-24 |
| Information — online only | [s-f01-01-online-only.png](../img/s-f01-01/s-f01-01-online-only.png) | [s-f01-01-online-only-numbered.png](../img/s-f01-01/s-f01-01-online-only-numbered.png) | Show online-only information; omit shelf locations, Save and View on map. | FR-01-06 |

## Actions and where they go

| Element / event | User action | Result / destination |
|---|---|---|
| Back | Tap | Existing OPAC Book Detail page (exit). |
| View on map | Tap | S-F01-02; show the floor and room of the primary shelf location, or of the first complete copy when the primary one is incomplete, when the room code is available on the floor plan. |
| Save to my list — signed in | Tap | Save the physical book; remain on S-F01-01 and show the success Toast. If already saved, show the already-saved informational Toast. |
| Save to my list — not signed in | Tap | Open shared modal M-F00-01. If the Reader signs in, continue the shared sign-in flow and return to the original action. |
| Try again | Tap | After MSG-04, retry loading the screen; after MSG-20, repeat the same save. Stay on S-F01-01. |

## Open questions

None.