# Wireframe notes: S-F02-04 Reported reviews

Actor: On-site Staff · Frame: 1280px · UI conventions: v1.6 · Author: Hoa

HTML source: [s-f02-04.html](../src/s-f02-04.html) (also holds M-F02-04-01 as state `modal`). Spec:
[screen-spec-s-f02-04.md](../specs/screen-spec-s-f02-04.md).

Layout: 32px staff screen padding on all four sides ([ui-conventions.md](../../ui/ui-conventions.md) §6, space/unit).

## Elements
| # | Element | Component | Content / data source | FR |
|---|---|---|---|---|
| 1 | Back and screen title | Screen header | “Đánh giá bị báo cáo”; Back to S-F04-01 | — |
| 2 | Sign out | Secondary button | «Đăng xuất» at the right of the screen header, every state and behind M-F02-04-01; staff stay signed in until they sign out | FR-04-21 |
| 3 | Open report queue | Review item | One keyboard-accessible button per reported review, one card per review with its number of open reports; queue sorted oldest reported review first (screen-reader text «Báo cáo cũ nhất xếp trước.»); selected card has a 2px red border and check mark; every card has a visible keyboard focus border. Book review › review ID, Status badge «Đang chờ», «`<n>` báo cáo», book title, posted date, reviewer, review text cut to one line; reviews #91 and #95 | FR-02-14 |
| 4 | Edited mark | Review item | Part of the Review item: muted text «Đã sửa» after the posted date when the author edited the review after it was reported; the card and detail show the current text and the reports stay open. Shown on #95 | FR-02-03, FR-02-14 |
| 5 | Selected review detail | Review item | Selected review (#91 initially, then #95 after handling #91), text and reviewer; review text uses at most 600 font weight; staff judges content manually | FR-02-10, FR-02-20 |
| 6 | Remove selected review | Primary button | “Gỡ đánh giá” opens confirmation modal; confirmation itself uses Destructive button | FR-02-10 |
| 7 | Dismiss selected report | Secondary button | “Bỏ qua báo cáo”; review stays public and leaves queue; acts immediately without confirmation and shows a success Toast | FR-02-20 |
| 8 | Empty queue message | Empty state | “Không có đánh giá bị báo cáo nào đang chờ xử lý.” | FR-02-19 |
| 9 | Page feedback | Banner | Error Banner: MSG-04 load failure; MSG-20 when a removal or dismissal could not be sent | FR-04-20, FR-02-10, FR-02-20 |
| 10 | Loading placeholder | Skeleton | Queue and selected review detail placeholders | MSG-05 |
| 11 | Success confirmation | Toast | “Đã gỡ đánh giá.” / “Đã bỏ qua báo cáo.” with refreshed queue; both are success Toasts | FR-02-10, FR-02-20 |
| 12 | Retry action | Secondary button | “Thử lại” inside the #9 Banner; repeats the request that failed (the same removal or dismissal after MSG-20, or after MSG-04 from the staff-role check); otherwise reloads the queue | FR-04-20, FR-04-23 |

## States drawn
| State | Image | What the user sees | FR |
|---|---|---|---|
| Default | [s-f02-04.png](../img/s-f02-04/s-f02-04.png) · [s-f02-04-numbered.png](../img/s-f02-04/s-f02-04-numbered.png) | Header with «Đăng xuất» at the right; open reports #91 and #95 in queue ordered oldest report first; #91 selected with a 2px red border and check mark; queue cards are keyboard-accessible buttons with visible focus; #95 marked «Đã sửa»; Remove and Dismiss actions (#1–#7) | FR-02-14, FR-02-10, FR-02-20 |
| Empty | [s-f02-04-empty.png](../img/s-f02-04/s-f02-04-empty.png) · [s-f02-04-empty-numbered.png](../img/s-f02-04/s-f02-04-empty-numbered.png) | Header with «Đăng xuất»; no reported reviews are waiting | FR-02-19 |
| Loading | [s-f02-04-loading.png](../img/s-f02-04/s-f02-04-loading.png) · [s-f02-04-loading-numbered.png](../img/s-f02-04/s-f02-04-loading-numbered.png) | Header with «Đăng xuất»; skeleton queue and detail | MSG-05 |
| Error | [s-f02-04-error.png](../img/s-f02-04/s-f02-04-error.png) · [s-f02-04-error-numbered.png](../img/s-f02-04/s-f02-04-error-numbered.png) | Single header with «Đăng xuất»; MSG-04 Banner with retry action; the queue and detail already shown stay; no Empty or Toast | FR-04-20 |
| Error-2 | [s-f02-04-error-2.png](../img/s-f02-04/s-f02-04-error-2.png) · [s-f02-04-error-2-numbered.png](../img/s-f02-04/s-f02-04-error-2-numbered.png) | «Gỡ đánh giá» or «Bỏ qua báo cáo» could not be sent: #9 shows MSG-20 with #12 «Thử lại», which repeats the same send; the queue (#3, #4) and the selected review (#5–#7) stay unchanged; no Toast | FR-04-20 |
| Success | [s-f02-04-success.png](../img/s-f02-04/s-f02-04-success.png) · [s-f02-04-success-numbered.png](../img/s-f02-04/s-f02-04-success-numbered.png) | Header with «Đăng xuất»; remove outcome: #91 leaves queue and public display; #95 remains in queue/detail for next step (d5); toast “Đã gỡ đánh giá.” | FR-02-10, FR-04-12 |
| Success-2 | [s-f02-04-success-2.png](../img/s-f02-04/s-f02-04-success-2.png) · [s-f02-04-success-2-numbered.png](../img/s-f02-04/s-f02-04-success-2-numbered.png) | Header with «Đăng xuất»; dismiss outcome: #91 leaves queue but stays public; #95 remains in queue/detail for next step (d5); success Toast “Đã bỏ qua báo cáo.” | FR-02-20 |

## Actions and where they go
| Element | User action | Goes to |
|---|---|---|
| Back | tap | S-F04-01 |
| Đăng xuất | click | S-F00-03 (staff session ends; FR-04-21) |
| Queue item | select a reported review | stays (detail updates on S-F02-04) |
| Gỡ đánh giá | select Remove | M-F02-04-01 |
| Bỏ qua báo cáo | dismiss the report | stays (review remains public; report leaves queue) |
| Thử lại | repeat the failed request: the same removal or dismissal, or the queue load | stays |
| Confirm Gỡ đánh giá | confirm removal | stays (review removed from public display; audit entry written) |
| Huỷ in the modal (or Esc) | cancel removal | stays (review remains public and in queue) |

## Open questions
None.