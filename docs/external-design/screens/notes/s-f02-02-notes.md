# Wireframe notes: S-F02-02 Book information and reviews (QR landing page)

Actor: Reader · Frame: 360px · UI conventions: v0.8 · Author: Hoa

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Screen title | Screen header | Title “Thông tin và đánh giá sách” only; no Back button in any state (page opened only by scanning the QR label; D5) | — |
| 2 | Book information | Book row | Book catalogue › book cover image (D67), title, author, subjects, summary; no Format label (D21); sample “Principles of Economics” | FR-02-05 |
| 3 | OPAC book link | Text link | “Xem sách trên OPAC” → existing OPAC Book Detail | FR-02-05 |
| 4 | Review editor (same review panel as S-F02-01) | Text area with counter | Book review › review text; plain text, 1–2,000 characters; counter n/2.000 (same review panel as S-F02-01) | FR-02-01, FR-02-03, FR-02-04, FR-02-11 |
| 5 | Anonymous posting (same review panel as S-F02-01) | Checkbox | “Đăng ẩn danh”; full registered name or “Bạn đọc ẩn danh” (same review panel as S-F02-01) | FR-02-22 |
| 6 | Review hint (same review panel as S-F02-01) | Text area with counter | Hint line under the review field, small muted text: “Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân.” (MSG-14, D20); not a link (same review panel as S-F02-01) | D20 |
| 7 | Submit review (same review panel as S-F02-01) | Primary button | “Đăng đánh giá” / “Lưu thay đổi” (same review panel as S-F02-01) | FR-02-01, FR-02-03 |
| 8 | Own review (same review panel as S-F02-01) | Review item | Same Review item component as S-F02-01 (no review ID code on UI); text buttons “Sửa”, “Xoá đánh giá”; no Report on QR page | FR-02-03, FR-02-04, FR-02-13 |
| 9 | Other readers’ reviews | Review item | Same Review item component as S-F02-01 (no review ID code on UI, no Report on QR page) | FR-02-02, FR-02-13 |
| 10 | Load more reviews (same review panel as S-F02-01) | Load more button | “Xem thêm đánh giá”, full width at the end of the review list; shown while more published reviews remain; next 10 reviews (D6) | FR-02-02 |
| 11 | Empty list message | Empty state | MSG-15 “Chưa có đánh giá nào. Hãy là người đầu tiên viết đánh giá cho cuốn sách này.” while book information remains visible | FR-02-15 |
| 12 | Success confirmation | Toast | “Đã đăng đánh giá.” / “Đã cập nhật đánh giá.” / “Đã xoá đánh giá.” | FR-02-12 |
| 13 | Loading placeholder | Skeleton | Replaces book information and review content | MSG-05 |
| 14 | Field validation feedback | Inline error | Shared review-panel text validation (empty or over 2,000 characters) | FR-02-01, FR-02-11 |
| 15 | Retry action | Secondary button | “Thử lại” inside MSG-04 Banner | FR-04-20 |
| 16 | Way out of the invalid-QR error | Text link | “Về OPAC” in the error Banner, shown only when the QR code is linked to no book; opens the existing OPAC main menu | D37 |

| 17 | Page-level feedback | Banner | QR error “Không tìm thấy sách. …”, MSG-20 send failure, or invalid review content; icon + text | FR-02-16, FR-04-20, FR-02-11 |
| 19 | Sign-in link for review ownership | Text link | “Đăng nhập để sửa hoặc xoá đánh giá của bạn” (signed out only) | D88, FR-04-08 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| default | [s-f02-02-default.png](../img/s-f02-02/s-f02-02-default.png) · [s-f02-02-default-numbered.png](../img/s-f02-02/s-f02-02-default-numbered.png) | Default signed-in screen and review list | FR-02-01, FR-02-02 |
| unauthenticated | [s-f02-02-unauthenticated.png](../img/s-f02-02/s-f02-02-unauthenticated.png) · [s-f02-02-unauthenticated-numbered.png](../img/s-f02-02/s-f02-02-unauthenticated-numbered.png) | Sign-in text link is shown; own-review edit/delete controls are hidden | D88, FR-04-08 |
| editing | [s-f02-02-editing.png](../img/s-f02-02/s-f02-02-editing.png) · [s-f02-02-editing-numbered.png](../img/s-f02-02/s-f02-02-editing-numbered.png) | Existing review text is prefilled; “Lưu thay đổi” and “Huỷ” are shown | FR-02-03 |
| empty | [s-f02-02-empty.png](../img/s-f02-02/s-f02-02-empty.png) · [s-f02-02-empty-numbered.png](../img/s-f02-02/s-f02-02-empty-numbered.png) | Book exists but has no published reviews | FR-02-15 |
| loading | [s-f02-02-loading.png](../img/s-f02-02/s-f02-02-loading.png) · [s-f02-02-loading-numbered.png](../img/s-f02-02/s-f02-02-loading-numbered.png) | Skeleton placeholders | MSG-05 |
| error | [s-f02-02-error.png](../img/s-f02-02/s-f02-02-error.png) · [s-f02-02-error-numbered.png](../img/s-f02-02/s-f02-02-error-numbered.png) | Inline validation under the review editor | FR-02-01, FR-02-11 |
| error-2 | [s-f02-02-error-2.png](../img/s-f02-02/s-f02-02-error-2.png) · [s-f02-02-error-2-numbered.png](../img/s-f02-02/s-f02-02-error-2-numbered.png) | MSG-20 send/network failure; typed content is retained | D92, FR-04-20 |
| error-3 | [s-f02-02-error-3.png](../img/s-f02-02/s-f02-02-error-3.png) · [s-f02-02-error-3-numbered.png](../img/s-f02-02/s-f02-02-error-3-numbered.png) | Informational duplicate-report Toast (S-F02-01); field validation state (S-F02-02) | D95, FR-02-21 |
| error-5 | [s-f02-02-error-5.png](../img/s-f02-02/s-f02-02-error-5.png) · [s-f02-02-error-5-numbered.png](../img/s-f02-02/s-f02-02-error-5-numbered.png) | MSG-19 Banner: review was removed by the library | D90 |
| success | [s-f02-02-success.png](../img/s-f02-02/s-f02-02-success.png) · [s-f02-02-success-numbered.png](../img/s-f02-02/s-f02-02-success-numbered.png) | Success Toast after a successful review action | D91, FR-02-12 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Xem sách trên OPAC | tap | Existing OPAC Book Detail (exit) |
| Shared review panel / Submit review | write and submit | stays |
| Shared review panel / Submit while signed out | request sign-in | M-F00-01 (reused; owned by Ha), then S-F00-01 → S-F00-02 → S-F02-02 |
| Own review / Sửa | edit and save own review | stays; if signed out, M-F00-01 then return to S-F02-02 |
| Own review / Xoá đánh giá | request deletion | M-F02-01-01; if signed out, M-F00-01 then return to S-F02-02 |
| Xem thêm đánh giá | tap | stays; next 10 published reviews appended; button hidden when none remain (same as S-F02-01) |
| Thử lại | retry after load failure | stays |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f02-02).