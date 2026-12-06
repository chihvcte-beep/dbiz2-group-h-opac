# Wireframe notes: S-F02-02 Book information and reviews (QR landing page)

Actor: Reader · Frame: 360px · UI conventions: v0.16 · Author: Hoa

HTML source: [s-f02-02.html](../src/s-f02-02.html). Spec: [screen-spec-s-f02-02.md](../specs/screen-spec-s-f02-02.md).
The delete confirmation M-F02-01-01 is drawn over S-F02-01 ([m-f02-01-01-notes.md](m-f02-01-01-notes.md)).

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Screen title | Screen header | Title “Thông tin và đánh giá sách” only; no Back button in any state (page opened only by scanning the QR label; D5) | — |
| 2 | Book information | Book row | Book catalogue › book cover image (D67), title, author, subjects, summary; no Format label (D21); sample “Principles of Economics” | FR-02-05 |
| 3 | OPAC book link | Text link | “Xem sách trên OPAC” → existing OPAC Book Detail | FR-02-05 |
| 4 | Review editor (same review panel as S-F02-01) | Text area with counter | Book review › review text; plain text, 1–2,000 characters, checked on press (D93); counter n/2.000; in edit mode pre-fills the existing text and shows #20 «Huỷ» | FR-02-01, FR-02-03, FR-02-11 |
| 5 | Anonymous posting (same review panel as S-F02-01) | Checkbox | “Đăng ẩn danh”; full registered name or “Bạn đọc ẩn danh” (Could since D111) | FR-02-22 |
| 6 | Review hint (same review panel as S-F02-01) | Hint text | Hint line under the review field, small muted text: “Đánh giá không được chứa từ ngữ xúc phạm, quảng cáo hoặc thông tin cá nhân.” (MSG-14, D20); not a link | D20 |
| 7 | Submit review (same review panel as S-F02-01) | Primary button | “Đăng đánh giá” / “Lưu thay đổi”; «Đang gửi…» and disabled while sending (busy button, D93) | FR-02-01, FR-02-03 |
| 8 | Own review (same review panel as S-F02-01) | Review item | Same Review item component as S-F02-01: text cut after 4 lines with «Xem thêm» (D100), Status badge «Đánh giá của bạn», no review ID code on UI; text buttons “Sửa”, “Xoá đánh giá”, signed-in author only (D65); no Report on QR page | FR-02-03, FR-02-04, FR-02-13 |
| 9 | Other readers’ reviews | Review item | Same Review item component as S-F02-01: text cut after 4 lines with «Xem thêm» (D100), no review ID code on UI, no Report on QR page | FR-02-02, FR-02-13 |
| 10 | Load more reviews (same review panel as S-F02-01) | Load more button | “Xem thêm đánh giá”, full width at the end of the review list; shown while more published reviews remain; next 10 reviews (D6) | FR-02-02 |
| 11 | Empty list message | Empty state | MSG-15 “Chưa có đánh giá nào. Hãy là người đầu tiên viết đánh giá cho cuốn sách này.” while book information remains visible | FR-02-15 |
| 12 | Success confirmation | Toast | “Đã đăng đánh giá.” / “Đã cập nhật đánh giá.” / “Đã xoá đánh giá.” | FR-02-12 |
| 13 | Loading placeholder | Skeleton | Replaces book information and review content; page load only | MSG-05 |
| 14 | Field validation feedback | Inline error | “Bạn chưa viết nội dung đánh giá. Hãy nhập ít nhất 1 ký tự.” / “Đánh giá dài quá 2.000 ký tự. Hãy rút gọn bớt.” under the field | FR-02-01, FR-02-11 |
| 15 | Retry action | Secondary button | “Thử lại” inside the MSG-04 or MSG-20 Banner; after MSG-20 it repeats the same send | FR-04-20 |
| 16 | Way out of the invalid-QR error | Text link | “Về OPAC” in the error Banner, shown only when the QR code is linked to no book; opens the existing OPAC main menu | D37, FR-02-16 |
| 17 | Page-level feedback | Banner | Error Banner: QR error “Không tìm thấy sách. Mã QR không gắn với sách nào. Bạn quét lại mã trên sách hoặc tìm sách trên OPAC nhé.”; MSG-04 load failure; MSG-20 send failure (D92); MSG-19 review removed by the library (D90); non-owner edit/delete; icon + text | FR-02-16, FR-04-20, FR-02-11 |
| 18 | Brand header | Brand header | National Library of Vietnam logo, 32px high, above the Screen header, centred; alt «Thư viện Quốc gia Việt Nam» (D67) | — |
| 19 | Sign-in link for review ownership (same review panel as S-F02-01) | Text link | “Đăng nhập để sửa hoặc xoá đánh giá của bạn” under the review editor, every signed-out reader; opens M-F00-01, back to this page after sign-in (D88; AD-UC-04 r8, d10, c2) | FR-04-08 |
| 20 | Cancel edit (same review panel as S-F02-01) | Secondary button | “Huỷ” under «Lưu thay đổi», edit mode only; leaves the edit without saving (D98) | FR-02-03 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| default | [s-f02-02.png](../img/s-f02-02/s-f02-02.png) · [s-f02-02-numbered.png](../img/s-f02-02/s-f02-02-numbered.png) | Signed-in reader: Brand header, title-only header (no Back), book information, OPAC link, shared review panel (no review IDs, no Report), first 10 reviews and «Xem thêm đánh giá» (#10) | FR-02-05, FR-02-01, FR-02-02 |
| unauthenticated | [s-f02-02-unauthenticated.png](../img/s-f02-02/s-f02-02-unauthenticated.png) · [s-f02-02-unauthenticated-numbered.png](../img/s-f02-02/s-f02-02-unauthenticated-numbered.png) | Signed-out reader: #19 sign-in link under the editor; no review shows «Sửa» or «Xoá đánh giá» (D65, D88) | FR-04-08 |
| editing | [s-f02-02-editing.png](../img/s-f02-02/s-f02-02-editing.png) · [s-f02-02-editing-numbered.png](../img/s-f02-02/s-f02-02-editing-numbered.png) | Existing review text is prefilled; “Lưu thay đổi” (#7) and “Huỷ” (#20) are shown | FR-02-03 |
| sending | [s-f02-02-sending.png](../img/s-f02-02/s-f02-02-sending.png) · [s-f02-02-sending-numbered.png](../img/s-f02-02/s-f02-02-sending-numbered.png) | #7 shows «Đang gửi…» and is disabled; no Skeleton (D93) | FR-02-01 |
| empty | [s-f02-02-empty.png](../img/s-f02-02/s-f02-02-empty.png) · [s-f02-02-empty-numbered.png](../img/s-f02-02/s-f02-02-empty-numbered.png) | Book found, no published reviews: MSG-15 (#11) while book information stays visible; no Load more | FR-02-15 |
| loading | [s-f02-02-loading.png](../img/s-f02-02/s-f02-02-loading.png) · [s-f02-02-loading-numbered.png](../img/s-f02-02/s-f02-02-loading-numbered.png) | Brand header and title-only header; Skeleton blocks (#13) replace book information and reviews | MSG-05 |
| error | [s-f02-02-error.png](../img/s-f02-02/s-f02-02-error.png) · [s-f02-02-error-numbered.png](../img/s-f02-02/s-f02-02-error-numbered.png) | Invalid QR: Banner (#17) “Không tìm thấy sách. …” with next-step guidance and the “Về OPAC” link (#16); no book, no review panel (D37) | FR-02-16 |
| error-2 | [s-f02-02-error-2.png](../img/s-f02-02/s-f02-02-error-2.png) · [s-f02-02-error-2-numbered.png](../img/s-f02-02/s-f02-02-error-2-numbered.png) | MSG-20 send failure with «Thử lại» (#15); typed content is kept (MSG-04 for a failed load uses the same Banner) | D92, FR-04-20 |
| error-3 | [s-f02-02-error-3.png](../img/s-f02-02/s-f02-02-error-3.png) · [s-f02-02-error-3-numbered.png](../img/s-f02-02/s-f02-02-error-3-numbered.png) | Shared review-panel validation: Inline error (#14) under the editor (over 2,000 characters) | FR-02-11, FR-02-01 |
| error-5 | [s-f02-02-error-5.png](../img/s-f02-02/s-f02-02-error-5.png) · [s-f02-02-error-5-numbered.png](../img/s-f02-02/s-f02-02-error-5-numbered.png) | MSG-19 Banner: review was removed by the library; it is gone from the list (the non-owner Banner shares this image, D91) | D90, FR-02-11 |
| success | [s-f02-02-success.png](../img/s-f02-02/s-f02-02-success.png) · [s-f02-02-success-numbered.png](../img/s-f02-02/s-f02-02-success-numbered.png) | Success Toast «Đã đăng đánh giá.» (#12) and the refreshed list with Load more (#10); the other success texts share this image (D91) | FR-02-12 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Xem sách trên OPAC | tap | Existing OPAC Book Detail (exit) |
| Về OPAC (invalid QR only) | tap | Existing OPAC main menu (exit) (D37) |
| Shared review panel / Submit review | write and submit | stays («Đang gửi…», then Toast and refreshed list, or MSG-20) |
| Shared review panel / Submit while signed out | request sign-in | M-F00-01 (reused; owned by Ha), then S-F00-01 → S-F00-02 → S-F02-02 |
| Own review / Sửa | edit and save own review | stays (signed-in author only, D65) |
| Huỷ (edit mode) | leave the edit without saving | stays |
| Own review / Xoá đánh giá | request deletion | M-F02-01-01 (signed-in author only, D65) |
| Đăng nhập để sửa hoặc xoá đánh giá của bạn | request sign-in (signed out) | M-F00-01, then S-F00-01 → S-F00-02 → S-F02-02, where «Sửa» / «Xoá đánh giá» show on the own review (D88) |
| Xem thêm (under a review text) | show the whole text | stays |
| Xem thêm đánh giá | tap | stays; next 10 published reviews appended; button hidden when none remain (same as S-F02-01) |
| Thử lại | retry the failed load or send | stays |

## Open questions

None. Decisions: see [decision-index.md](../../../project/decision-index.md#s-f02-02).
