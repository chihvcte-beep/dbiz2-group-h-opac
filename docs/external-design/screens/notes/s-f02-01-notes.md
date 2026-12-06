# Wireframe notes: S-F02-01 Book reviews

Actor: Reader · Frame: 360px · UI conventions: v0.8 · Author: Hoa

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back and screen title | Screen header | Back to existing OPAC Book Detail; title “Đánh giá sách” | — |
| 2 | Book context | Book row | Book catalogue › title, author plus book cover image (D67), no Format label (D21): “Principles of Economics” · N. Gregory Mankiw | FR-02-02 |
| 3 | Review editor | Text area with counter | Book review › review text; plain text, 1–2,000 characters; counter n/2.000; in edit mode pre-fills existing review text and shows cancel action | FR-02-01, FR-02-03, FR-02-11 |
| 4 | Anonymous posting | Checkbox | Reader accounts › full registered name; unchecked by default, checked displays “Bạn đọc ẩn danh” | FR-02-22 |
| 5 | Review hint | Text area with counter | Hint line under the review field, small muted text: “Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân.” (MSG-14, D20); not a link | D20 |
| 6 | Submit review | Primary button | “Đăng đánh giá” / “Lưu thay đổi” when editing | FR-02-01, FR-02-03 |
| 7 | Own review | Review item | Book review › review text, reviewer, posted date, is own review (no review ID code on UI); text buttons “Sửa”, “Xoá đánh giá” | FR-02-03, FR-02-04 |
| 8 | Other readers’ reviews | Review item | Book review › review text, reviewer, posted date (no review ID code on UI); text button “Báo cáo đánh giá” on S-F02-01 only | FR-02-02, FR-02-13, FR-02-09, FR-02-21 |
| 9 | Next page | Load more button | “Xem thêm đánh giá”; appends the next 10 reviews, newest first; shown while more published reviews remain (D6) | FR-02-02 |
| 10 | Empty list message | Empty state | Book without reviews: MSG-15 “Chưa có đánh giá nào. Hãy là người đầu tiên viết đánh giá cho cuốn sách này.”. Book not found: MSG-16 “Không có đánh giá nào để hiển thị.”, no editor. Replaces review list | FR-02-15 |
| 11 | Page-level feedback | Banner | MSG-20 send failure; “Bạn đã báo cáo đánh giá này.” for duplicate report; “Bạn không thể báo cáo đánh giá của chính mình.” for the reader's own review (D39); “Không thể thực hiện thao tác trên đánh giá không thuộc về bạn.” for non-owner edit/delete | FR-04-20, FR-02-21, FR-02-24, FR-02-11 |
| 12 | Field validation feedback | Inline error | Empty review text / over 2,000 characters (inline error message under field) | FR-02-01, FR-02-11 |
| 13 | Success confirmation | Toast | “Đã đăng đánh giá.” / “Đã cập nhật đánh giá.” / “Đã xoá đánh giá.” / “Đã gửi báo cáo.” | FR-02-12, FR-02-09 |
| 14 | Loading placeholder | Skeleton | Same shape as book context, form and review list | MSG-05 |
| 15 | Retry action | Secondary button | “Thử lại” inside MSG-04 Banner | FR-04-20 |
| 16 | Sign-in link for review ownership | Text link | “Đăng nhập để sửa hoặc xoá đánh giá của bạn” (signed out only) | D88, FR-04-08 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| default | [s-f02-01-default.png](../img/s-f02-01/s-f02-01-default.png) · [s-f02-01-default-numbered.png](../img/s-f02-01/s-f02-01-default-numbered.png) | Default signed-in screen and review list | FR-02-01, FR-02-02 |
| unauthenticated | [s-f02-01-unauthenticated.png](../img/s-f02-01/s-f02-01-unauthenticated.png) · [s-f02-01-unauthenticated-numbered.png](../img/s-f02-01/s-f02-01-unauthenticated-numbered.png) | Sign-in text link is shown; own-review edit/delete controls are hidden | D88, FR-04-08 |
| editing | [s-f02-01-editing.png](../img/s-f02-01/s-f02-01-editing.png) · [s-f02-01-editing-numbered.png](../img/s-f02-01/s-f02-01-editing-numbered.png) | Existing review text is prefilled; “Lưu thay đổi” and “Huỷ” are shown | FR-02-03 |
| empty | [s-f02-01-empty.png](../img/s-f02-01/s-f02-01-empty.png) · [s-f02-01-empty-numbered.png](../img/s-f02-01/s-f02-01-empty-numbered.png) | Book exists but has no published reviews | FR-02-15 |
| empty-book | [s-f02-01-empty-book.png](../img/s-f02-01/s-f02-01-empty-book.png) · [s-f02-01-empty-book-numbered.png](../img/s-f02-01/s-f02-01-empty-book-numbered.png) | MSG-16 “Không có đánh giá nào để hiển thị.”; no review editor | FR-02-15 |
| loading | [s-f02-01-loading.png](../img/s-f02-01/s-f02-01-loading.png) · [s-f02-01-loading-numbered.png](../img/s-f02-01/s-f02-01-loading-numbered.png) | Skeleton placeholders | MSG-05 |
| error | [s-f02-01-error.png](../img/s-f02-01/s-f02-01-error.png) · [s-f02-01-error-numbered.png](../img/s-f02-01/s-f02-01-error-numbered.png) | Inline validation under the review editor | FR-02-01, FR-02-11 |
| error-2 | [s-f02-01-error-2.png](../img/s-f02-01/s-f02-01-error-2.png) · [s-f02-01-error-2-numbered.png](../img/s-f02-01/s-f02-01-error-2-numbered.png) | MSG-20 send/network failure; typed content is retained | D92, FR-04-20 |
| error-3 | [s-f02-01-error-3.png](../img/s-f02-01/s-f02-01-error-3.png) · [s-f02-01-error-3-numbered.png](../img/s-f02-01/s-f02-01-error-3-numbered.png) | Informational duplicate-report Toast (S-F02-01); field validation state (S-F02-02) | D95, FR-02-21 |
| error-4 | [s-f02-01-error-4.png](../img/s-f02-01/s-f02-01-error-4.png) · [s-f02-01-error-4-numbered.png](../img/s-f02-01/s-f02-01-error-4-numbered.png) | Report on own review is rejected (S-F02-01) | FR-02-24 |
| error-5 | [s-f02-01-error-5.png](../img/s-f02-01/s-f02-01-error-5.png) · [s-f02-01-error-5-numbered.png](../img/s-f02-01/s-f02-01-error-5-numbered.png) | MSG-19 Banner: review was removed by the library | D90 |
| success | [s-f02-01-success.png](../img/s-f02-01/s-f02-01-success.png) · [s-f02-01-success-numbered.png](../img/s-f02-01/s-f02-01-success-numbered.png) | Success Toast after a successful review action | D91, FR-02-12 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Back | tap | Existing OPAC Book Detail (exit) |
| Review editor / Submit review | enter plain text and submit | stays |
| Review editor / Submit while signed out | request sign-in | M-F00-01 (reused; owned by Ha), then S-F00-01 → S-F00-02 → S-F02-01 |
| Own review / Sửa | edit own review text and save | stays; if signed out, M-F00-01 then return to S-F02-01 |
| Own review / Xoá đánh giá | request deletion | M-F02-01-01; if signed out, M-F00-01 then return to S-F02-01 |
| Other review / Báo cáo đánh giá | request report | M-F02-01-02 |
| Report while signed out | request sign-in | M-F00-01 (reused; owned by Ha), then S-F00-01 → S-F00-02 → S-F02-01 |
| Xem thêm đánh giá | request next page | stays |
| Thử lại | retry after load failure | stays |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f02-01).