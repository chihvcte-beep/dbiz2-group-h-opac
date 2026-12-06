# Wireframe notes: S-F02-01 Book reviews

Actor: Reader · Frame: 360px · UI conventions: v0.16 · Author: Hoa

HTML source: [s-f02-01.html](../src/s-f02-01.html) (also holds the modals M-F02-01-01 and M-F02-01-02). Spec:
[screen-spec-s-f02-01.md](../specs/screen-spec-s-f02-01.md).

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back and screen title | Screen header | Back to existing OPAC Book Detail; title “Đánh giá sách” | — |
| 2 | Book context | Book row | Book catalogue › title, author plus book cover image (D67), no Format label (D21): “Principles of Economics” · N. Gregory Mankiw | FR-02-02 |
| 3 | Review editor | Text area with counter | Book review › review text; plain text, 1–2,000 characters, checked on press (D93); counter n/2.000; in edit mode pre-fills the existing review text and shows #17 «Huỷ» | FR-02-01, FR-02-03, FR-02-11 |
| 4 | Anonymous posting | Checkbox | Reader accounts › full registered name; unchecked by default, checked displays “Bạn đọc ẩn danh” (Could since D111) | FR-02-22 |
| 5 | Review hint | Text area with counter | Hint line under the review field, small muted text: “Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân.” (MSG-14, D20); not a link | D20 |
| 6 | Submit review | Primary button | “Đăng đánh giá” / “Lưu thay đổi” when editing; «Đang gửi…» and disabled while sending (busy button, D93) | FR-02-01, FR-02-03 |
| 7 | Own review | Review item | Book review › review text (cut after 4 lines with «Xem thêm», D100), reviewer, posted date, Status badge «Đánh giá của bạn» (no review ID code on UI); text buttons “Sửa”, “Xoá đánh giá”, signed-in author only (D65) | FR-02-03, FR-02-04, FR-02-13 |
| 8 | Other readers’ reviews | Review item | Book review › review text (cut after 4 lines with «Xem thêm», D100), reviewer, posted date (no review ID code on UI); text button “Báo cáo đánh giá” on S-F02-01 only | FR-02-02, FR-02-13, FR-02-09, FR-02-21 |
| 9 | Next page | Load more button | “Xem thêm đánh giá”; appends the next 10 reviews, newest first; shown while more published reviews remain (D6) | FR-02-02 |
| 10 | Empty list message | Empty state | Book without reviews: MSG-15 “Chưa có đánh giá nào. Hãy là người đầu tiên viết đánh giá cho cuốn sách này.”. Book not found: MSG-16 “Không có đánh giá nào để hiển thị.”, no book block, no editor. Replaces review list | FR-02-15 |
| 11 | Page-level feedback | Banner | Error Banner: MSG-04 load failure; MSG-20 send failure (D92); MSG-19 own review removed by the library (D90); “Bạn không thể báo cáo đánh giá của chính mình.” for the reader's own review (D39); “Không thể thực hiện thao tác trên đánh giá không thuộc về bạn.” for non-owner edit/delete | FR-04-20, FR-02-11, FR-02-24 |
| 12 | Field validation feedback | Inline error | “Bạn chưa viết nội dung đánh giá. Hãy nhập ít nhất 1 ký tự.” (empty) / “Đánh giá dài quá 2.000 ký tự. Hãy rút gọn bớt.” (over 2,000 characters), under the field | FR-02-01, FR-02-11 |
| 13 | Confirmation | Toast | Success: “Đã đăng đánh giá.” / “Đã cập nhật đánh giá.” / “Đã xoá đánh giá.” / “Đã gửi báo cáo.”; informational: “Bạn đã báo cáo đánh giá này.” (D95) | FR-02-12, FR-02-09, FR-02-21 |
| 14 | Loading placeholder | Skeleton | Same shape as book context, form and review list; page load only | MSG-05 |
| 15 | Retry action | Secondary button | “Thử lại” inside the MSG-04 or MSG-20 Banner; after MSG-20 it repeats the same send | FR-04-20 |
| 16 | Sign-in link for review ownership | Text link | “Đăng nhập để sửa hoặc xoá đánh giá của bạn” under the review editor, every signed-out reader; opens M-F00-01, back to this page after sign-in (D88; AD-UC-04 r8, d10, c2) | FR-04-08 |
| 17 | Cancel edit | Secondary button | “Huỷ” under «Lưu thay đổi», edit mode only; leaves the edit without saving (D98) | FR-02-03 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| default | [s-f02-01.png](../img/s-f02-01/s-f02-01.png) · [s-f02-01-numbered.png](../img/s-f02-01/s-f02-01-numbered.png) | Signed-in reader: empty editor, own review with «Sửa» / «Xoá đánh giá», other reviews with «Báo cáo đánh giá», long text cut after 4 lines with «Xem thêm», 10 reviews and «Xem thêm đánh giá» | FR-02-01, FR-02-02 |
| unauthenticated | [s-f02-01-unauthenticated.png](../img/s-f02-01/s-f02-01-unauthenticated.png) · [s-f02-01-unauthenticated-numbered.png](../img/s-f02-01/s-f02-01-unauthenticated-numbered.png) | Signed-out reader: #16 sign-in link under the editor; no review shows «Sửa» or «Xoá đánh giá» (D65, D88) | FR-04-08 |
| editing | [s-f02-01-editing.png](../img/s-f02-01/s-f02-01-editing.png) · [s-f02-01-editing-numbered.png](../img/s-f02-01/s-f02-01-editing-numbered.png) | Existing review text is prefilled; “Lưu thay đổi” (#6) and “Huỷ” (#17) are shown | FR-02-03 |
| sending | [s-f02-01-sending.png](../img/s-f02-01/s-f02-01-sending.png) · [s-f02-01-sending-numbered.png](../img/s-f02-01/s-f02-01-sending-numbered.png) | #6 shows «Đang gửi…» and is disabled; the text and the checkbox cannot be changed; no Skeleton (D93) | FR-02-01 |
| empty | [s-f02-01-empty.png](../img/s-f02-01/s-f02-01-empty.png) · [s-f02-01-empty-numbered.png](../img/s-f02-01/s-f02-01-empty-numbered.png) | Book exists but has no published reviews: MSG-15 | FR-02-15 |
| empty-book | [s-f02-01-empty-book.png](../img/s-f02-01/s-f02-01-empty-book.png) · [s-f02-01-empty-book-numbered.png](../img/s-f02-01/s-f02-01-empty-book-numbered.png) | MSG-16 “Không có đánh giá nào để hiển thị.”; no book block, no review editor | FR-02-15 |
| loading | [s-f02-01-loading.png](../img/s-f02-01/s-f02-01-loading.png) · [s-f02-01-loading-numbered.png](../img/s-f02-01/s-f02-01-loading-numbered.png) | Skeleton placeholders | MSG-05 |
| error | [s-f02-01-error.png](../img/s-f02-01/s-f02-01-error.png) · [s-f02-01-error-numbered.png](../img/s-f02-01/s-f02-01-error-numbered.png) | Inline validation under the review editor (over 2,000 characters) | FR-02-01, FR-02-11 |
| error-2 | [s-f02-01-error-2.png](../img/s-f02-01/s-f02-01-error-2.png) · [s-f02-01-error-2-numbered.png](../img/s-f02-01/s-f02-01-error-2-numbered.png) | MSG-20 send failure with «Thử lại»; typed content is kept (MSG-04 for a failed load uses the same Banner) | D92, FR-04-20 |
| error-3 | [s-f02-01-error-3.png](../img/s-f02-01/s-f02-01-error-3.png) · [s-f02-01-error-3-numbered.png](../img/s-f02-01/s-f02-01-error-3-numbered.png) | Informational Toast “Bạn đã báo cáo đánh giá này.” (already reported) | D95, FR-02-21 |
| error-4 | [s-f02-01-error-4.png](../img/s-f02-01/s-f02-01-error-4.png) · [s-f02-01-error-4-numbered.png](../img/s-f02-01/s-f02-01-error-4-numbered.png) | Report on own review is rejected after sign-in: Banner “Bạn không thể báo cáo đánh giá của chính mình.” | FR-02-24 |
| error-5 | [s-f02-01-error-5.png](../img/s-f02-01/s-f02-01-error-5.png) · [s-f02-01-error-5-numbered.png](../img/s-f02-01/s-f02-01-error-5-numbered.png) | MSG-19 Banner: review was removed by the library; it is gone from the list (the non-owner Banner shares this image, D91) | D90, FR-02-11 |
| success | [s-f02-01-success.png](../img/s-f02-01/s-f02-01-success.png) · [s-f02-01-success-numbered.png](../img/s-f02-01/s-f02-01-success-numbered.png) | Success Toast «Đã đăng đánh giá.» and the refreshed list; the other success texts share this image (D91) | FR-02-12 |
| m-f02-01-01 | [m-f02-01-01.png](../img/m-f02-01-01/m-f02-01-01.png) · [m-f02-01-01-numbered.png](../img/m-f02-01-01/m-f02-01-01-numbered.png) | Modal “Xoá đánh giá?” (see [m-f02-01-01-notes.md](m-f02-01-01-notes.md)) | FR-02-04 |
| m-f02-01-02 | [m-f02-01-02.png](../img/m-f02-01-02/m-f02-01-02.png) · [m-f02-01-02-numbered.png](../img/m-f02-01-02/m-f02-01-02-numbered.png) | Modal “Báo cáo đánh giá?” (see [m-f02-01-02-notes.md](m-f02-01-02-notes.md)) | FR-02-09 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Back | tap | Existing OPAC Book Detail (exit) |
| Review editor / Submit review | enter plain text and submit | stays («Đang gửi…», then Toast and refreshed list, or MSG-20) |
| Review editor / Submit while signed out | request sign-in | M-F00-01 (reused; owned by Ha), then S-F00-01 → S-F00-02 → S-F02-01 |
| Own review / Sửa | edit own review text and save | stays (signed-in author only, D65) |
| Huỷ (edit mode) | leave the edit without saving | stays |
| Own review / Xoá đánh giá | request deletion | M-F02-01-01 (signed-in author only, D65) |
| Đăng nhập để sửa hoặc xoá đánh giá của bạn | request sign-in (signed out) | M-F00-01, then S-F00-01 → S-F00-02 → S-F02-01, where «Sửa» / «Xoá đánh giá» show on the own review (D88) |
| Other review / Báo cáo đánh giá | request report | M-F02-01-02 |
| Report while signed out | request sign-in | M-F00-01 (reused; owned by Ha), then S-F00-01 → S-F00-02 → S-F02-01 |
| Xem thêm (under a review text) | show the whole text | stays |
| Xem thêm đánh giá | request next page | stays |
| Thử lại | retry the failed load or send | stays |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f02-01).
