# Screen Spec: S-F02-04 Reported reviews

| Field | Value |
|---|---|
| Screen ID | `S-F02-04` |
| Screen name | Reported reviews |
| Actor | On-site Staff |
| Priority | Should |
| Feature | `F-02 Reviews & QR` |
| Activity diagrams | `AD-UC-13` |
| Mockup image | [s-f02-04.png](../img/s-f02-04/s-f02-04.png) |
| Frame width | 1280px (exported 1x = 1280px) |
| Wireframe source | [s-f02-04.html](../src/s-f02-04.html) |
| Wireframe notes | [s-f02-04-notes.md](../notes/s-f02-04-notes.md), [m-f02-04-01-notes.md](../notes/m-f02-04-01-notes.md) (same element numbers as section 3) |
| Author | Hoa |
| Status | Reviewed |

## 1. Purpose

**Shown when:** Signed-in On-site Staff select the “Đánh giá bị báo cáo” task tile on `S-F04-01` (`AD-UC-13` a1). `UC-13` is Should and in release 1.

**The user leaves this screen when:** Staff click the Back icon button (“Quay lại”) in the screen header to return to `S-F04-01`, or click «Đăng xuất» (`#2`) at the right of the header to end the staff session and go to `S-F00-03` (`FR-04-21`).

## 2. Mockup

![S-F02-04](../img/s-f02-04/s-f02-04.png)

Numbered reference image: [s-f02-04-numbered.png](../img/s-f02-04/s-f02-04-numbered.png) (element numbers `#1`–`#7` match Section 3; feedback elements `#8`–`#12` appear in non-default states).

Visual styling, spacing, typography, and colour tokens follow [ui-conventions.md#6-design-tokens](../../ui/ui-conventions.md#6-design-tokens).

### State → Image

Each image is exported from the HTML source: state `<state>` of [s-f02-04.html](../src/s-f02-04.html) gives `s-f02-04-<state>.png` and `s-f02-04-<state>-numbered.png` (Default: `s-f02-04.png`); state `modal` gives the images of `M-F02-04-01`.

| State | Image |
|---|---|
| Default | [s-f02-04.png](../img/s-f02-04/s-f02-04.png) · [s-f02-04-numbered.png](../img/s-f02-04/s-f02-04-numbered.png) |
| Empty | [s-f02-04-empty.png](../img/s-f02-04/s-f02-04-empty.png) · [s-f02-04-empty-numbered.png](../img/s-f02-04/s-f02-04-empty-numbered.png) |
| Loading | [s-f02-04-loading.png](../img/s-f02-04/s-f02-04-loading.png) · [s-f02-04-loading-numbered.png](../img/s-f02-04/s-f02-04-loading-numbered.png) |
| Error (network / load failure) | [s-f02-04-error.png](../img/s-f02-04/s-f02-04-error.png) · [s-f02-04-error-numbered.png](../img/s-f02-04/s-f02-04-error-numbered.png) |
| Error-2 (removal or dismissal could not be sent, `MSG-20`) | [s-f02-04-error-2.png](../img/s-f02-04/s-f02-04-error-2.png) · [s-f02-04-error-2-numbered.png](../img/s-f02-04/s-f02-04-error-2-numbered.png) |
| Success (review removed) | [s-f02-04-success.png](../img/s-f02-04/s-f02-04-success.png) · [s-f02-04-success-numbered.png](../img/s-f02-04/s-f02-04-success-numbered.png) |
| Success-2 (report dismissed) | [s-f02-04-success-2.png](../img/s-f02-04/s-f02-04-success-2.png) · [s-f02-04-success-2-numbered.png](../img/s-f02-04/s-f02-04-success-2-numbered.png) |

Overview sheet of all states (reference only, not the main image): [s-f02-04-states.png](../img/s-f02-04/s-f02-04-states.png).

### Modal M-F02-04-01 Remove this review?

![M-F02-04-01](../img/m-f02-04-01/m-f02-04-01.png)

Numbered reference image: [m-f02-04-01-numbered.png](../img/m-f02-04-01/m-f02-04-01-numbered.png) (element numbers `#1`–`#3` match Section 3.1). Rendered over `S-F02-04` (header with «Đăng xuất» still visible behind the overlay) dimmed by `colour/overlay`; 540px wide (staff), centred vertically and horizontally in the frame ([ui-conventions.md](../../ui/ui-conventions.md) §3 Modal).

Overview sheet of the modal states (reference only): [m-f02-04-01-states.png](../img/m-f02-04-01/m-f02-04-01-states.png).


## 3. Element inventory

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Back and screen title | Screen header | Back icon button (accessible name “Quay lại”); title “Đánh giá bị báo cáo” (`FR-02-14`) | Yes | none |
| 2 | Sign out | Secondary button | «Đăng xuất» at the right end of the screen header, shown in every state and behind `M-F02-04-01` (`FR-04-21`) | Yes | none |
| 3 | Open report queue | Review item | Left-column section heading “Báo cáo đang chờ xử lý”; one native keyboard-accessible button per reported review, however many reports it has; queue sorted oldest reported review first (text read by a screen reader: «Báo cáo cũ nhất xếp trước.»); selected card has a 2px red border and check mark; every card has a visible 2px keyboard focus border; displays `Book review › review ID` («Đánh giá #91»), Status badge «Đang chờ», open report count «`<n>` báo cáo», `Book catalogue › title`, posted date, reviewer, and current review text cut to one line with “…” (the whole text is in `#5`); «Đã sửa» after the date when applicable (`#4`) (`FR-02-14`) | Yes | none |
| 4 | Edited mark | Review item | Part of the Review items `#3` and `#5`: plain muted text «Đã sửa» after the posted date of a review that its author edited after it was reported; `#5` shows the current text, and the open reports stay open (`FR-02-03`, `FR-02-14`) | No | Shown only when the review was edited after its first open report |
| 5 | Selected review detail | Review item | Right-column detail panel displaying label “Đánh giá đang chọn”, review ID, reviewer, posted date (with `#4` when edited), full current review text (font weight no greater than 600), and “Thông tin báo cáo” with book title and report status (“Trạng thái: Đang chờ”); no report-reason field (`FR-02-10`, `FR-02-20`) | Yes | none |
| 6 | Remove selected review | Primary button | “Gỡ đánh giá” (`FR-02-10`) | Yes | none |
| 7 | Dismiss selected report | Secondary button | “Bỏ qua báo cáo” (`FR-02-20`); acts immediately without confirmation and shows a success Toast | Yes | none |
| 8 | Empty queue message | Empty state | Flag icon and “Không có đánh giá bị báo cáo nào đang chờ xử lý.” (`FR-02-19`) | No | none |
| 9 | Page feedback | Banner | Error Banner at the top of the content: `MSG-04` load failed (“Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.”), or `MSG-20` when sending a removal or a dismissal failed (“Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.”); also `MSG-04` when the Library Internal System does not answer the staff-role check (`FR-04-23`) (`FR-04-20`, `FR-02-10`, `FR-02-20`) | No | none |
| 10 | Loading placeholder | Skeleton | Placeholder blocks matching `#3` queue list and `#5` selected review detail (`MSG-05`) | No | none |
| 11 | Success confirmation | Toast | “Đã gỡ đánh giá.” (when review removed, `FR-02-10`) or “Đã bỏ qua báo cáo.” (when report dismissed, `FR-02-20`); both are success Toasts | No | none |
| 12 | Retry action | Secondary button | “Thử lại” inside the `#9` error Banner; repeats the request that failed: the same removal or dismissal after `MSG-20`, or after `MSG-04` when the staff-role check got no answer; otherwise loads the queue again (`FR-04-20`, `FR-04-23`) | No | none |

### 3.1 Modal M-F02-04-01 Remove this review?

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Removal confirmation dialog | Modal | Title “Gỡ đánh giá?”; body “Đánh giá này sẽ không còn hiển thị công khai. Thao tác này sẽ được ghi nhận.”; short confirmation only: the review text is not quoted, it stays visible behind the dimmed overlay; 540px wide, centred vertically and horizontally; focus starts on «Huỷ», Esc closes like «Huỷ» (`FR-02-10`, `FR-04-12`) | Yes | none |
| 2 | Cancel removal | Secondary button | “Huỷ” (`FR-02-10`) | Yes | none |
| 3 | Confirm removal | Destructive button | “Gỡ đánh giá” with trash icon before label (`FR-02-10`, `FR-04-12`) | Yes | none |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | `#1` Screen header with `#2` «Đăng xuất» at the right, `#3` left-column queue of `Open` reported reviews (e.g., `#91` selected with active border, `#95` unselected), `#5` right-column full review and report metadata for the selected review, and `#6` “Gỡ đánh giá” + `#7` “Bỏ qua báo cáo” action buttons (`FR-02-14`, `FR-02-10`, `FR-02-20`). | Signed-in On-site Staff open `S-F02-04` when at least one `Open` review report exists (`AD-UC-13` d2 [Yes]). |
| Empty (no data) | `#1` Screen header with `#2` «Đăng xuất» and `#8` Empty state message (“Không có đánh giá bị báo cáo nào đang chờ xử lý.”); queue, detail panel, and action buttons are hidden (`FR-02-19`). | No review reports are in `Open` status upon initial load (`AD-UC-13` d2 [No]), or after the last open report is removed/dismissed. |
| Loading | `#1` Screen header with `#2` «Đăng xuất» and `#10` Skeleton blocks replacing the queue and detail panels; no loading text (`MSG-05`). | Initial load of reported reviews, or reloading the queue after removing a review or dismissing a report (`AD-UC-13` m1). |
| Error | `#1` Screen header with `#2` «Đăng xuất» and `#9` error Banner displaying `MSG-04` (“Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.”) with `#12` Secondary button “Thử lại”; the queue `#3` and detail `#5` already shown stay; no Empty or Toast shown (`FR-04-20`). | Network or server error occurs while retrieving reported reviews (`FR-04-20`); the Library Internal System does not answer the staff-role check (session kept, `FR-04-23`). |
| Error-2 | `#1` Screen header with `#2` «Đăng xuất» and `#9` error Banner displaying `MSG-20` (“Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.”) with `#12` Secondary button “Thử lại”, which repeats the same removal or dismissal; the queue `#3` and the selected review `#5` stay as they were, the review and its reports are unchanged; no Toast (`FR-04-20`). | Network or server error while sending the removal confirmed in `M-F02-04-01` or the dismissal `#7` “Bỏ qua báo cáo” (`FR-04-20`). |
| Success / confirmation | **Success (review removed):** `#11` Toast displays “Đã gỡ đánh giá.” for 4 seconds; handled review (e.g., `#91`) is removed from public display (`Removed`) and leaves `#3` queue; next open report (e.g., `#95`) becomes selected in `#5` detail panel (`FR-02-10`, `FR-04-12`).<br>**Success-2 (report dismissed):** `#11` Toast displays “Đã bỏ qua báo cáo.” for 4 seconds; handled review (e.g., `#91`) remains `Published` publicly but leaves `#3` queue; next open report (e.g., `#95`) becomes selected in `#5` detail panel (`FR-02-20`). | Staff confirm removal in `M-F02-04-01` (`AD-UC-13` s5, s6) or click `#7` “Bỏ qua báo cáo” (`AD-UC-13` s7). |
| M-F02-04-01 › Default | Confirmation modal “Gỡ đánh giá?” (540px, centred vertically and horizontally) over dimmed `S-F02-04` with body text explaining public removal and audit logging, Secondary button “Huỷ” (left, focused), and Destructive button “Gỡ đánh giá” (right) (`FR-02-10`, `FR-04-12`). | Staff click `#6` “Gỡ đánh giá” on `S-F02-04` (`AD-UC-13` a4). |
| M-F02-04-01 › Empty / Loading / Error / Success | Not applicable: `M-F02-04-01` is a confirmation modal with no list; loading, error, and success states appear on parent `S-F02-04` after confirmation. | — |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | `#1` Back (`Quay lại`) | click | Exits `S-F02-04` and returns to the staff task menu `S-F04-01` (`AD-UC-13` d5 [No]). | `S-F04-01` |
| 2 | `#3` Open report queue item | click | Highlights the clicked report card in `#3` and updates `#5` Selected review detail with that review’s text, metadata, and report status (`AD-UC-13` a3). | stays |
| 3 | `#6` Remove selected review (`Gỡ đánh giá`) | click | Opens confirmation modal `M-F02-04-01` over dimmed `S-F02-04` (`AD-UC-13` a4, d4). | `M-F02-04-01` |
| 4 | `#7` Dismiss selected report (`Bỏ qua báo cáo`) | click | Sets `Review report › status` to `Dismissed`, keeps `Book review › status` as `Published` publicly, removes the item from `#3` queue (`FR-02-20`), reloads the queue (`AD-UC-13` s7, m1), and shows `#11` Toast “Đã bỏ qua báo cáo.”. | stays |
| 5 | `#12` Retry action (`Thử lại`) | click | Repeats the request that failed; clears the Banner on success. After `MSG-20`, repeats the same removal or dismissal (`FR-04-20`). After `MSG-04` shown because the Library Internal System did not answer the staff-role check at «Gỡ đánh giá» (confirmed in `M-F02-04-01`) or «Bỏ qua báo cáo», checks the role again and then does that same removal or dismissal, without a new selection or confirmation (`FR-04-23`). After `MSG-04` on opening or reloading the queue, loads the queue again (`FR-04-20`). | stays |
| 6 | `M-F02-04-01` › `#3` `Gỡ đánh giá` | click | Sets `Book review › status` to `Removed` (hidden from public display, `FR-02-10`), sets `Review report › status` to `Upheld`, writes an audit log entry (`FR-04-12`), closes modal, reloads `#3` queue (`AD-UC-13` s5, s6, m1), and shows `#11` Toast “Đã gỡ đánh giá.”. | stays |
| 7 | `M-F02-04-01` › `#2` `Huỷ` (or Esc) | click | Closes `M-F02-04-01` without changing the review or report; review stays `Published` and remains in `#3` queue (`AD-UC-13` d4 [No]). | stays |
| 8 | `#2` Sign out (`Đăng xuất`) | click | Ends the staff session and opens the staff sign-in screen; works in every state of `S-F02-04` (`FR-04-21`). | `S-F00-03` |
| 9 | Any action, staff session no longer valid or staff role withdrawn | click | Changes nothing, ends the staff session and opens the staff sign-in screen (`FR-04-08`, `FR-04-23`). | `S-F00-03` |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | **Staff session prerequisite:** `S-F02-04` is accessible only from `S-F04-01` after On-site Staff authenticate with an internal library account holding the staff role (`FR-04-07`, `FR-04-08`). | `FR-04-07`, `FR-04-08`, `AD-UC-13` d0 |
| SR-002 | **Human moderation judgement:** The system displays reported reviews for manual staff inspection and does not automatically classify or remove review text (`AD-UC-13` d3). | `AD-UC-13` business rules |
| SR-003 | **Confirmation and audit logging on removal:** Removing a reported review requires explicit confirmation via modal `M-F02-04-01` (`FR-02-10`), transitions the review to `Removed` (no longer publicly displayed) and the report to `Upheld`, and records an audit entry (`FR-04-12`). | `FR-02-10`, `FR-04-12`, `AD-UC-13` s5/s6 |
| SR-004 | **Dismissal preserves public review:** Dismissing a report (`#7` “Bỏ qua báo cáo”) requires no confirmation modal, sets the report status to `Dismissed`, removes the report from `#3` open queue, and leaves the review `Published` publicly (`FR-02-20`). | `FR-02-20`, `AD-UC-13` a5/s7 |
| SR-005 | **Distinct action feedback:** Removing a review displays Toast “Đã gỡ đánh giá.” (`Success`), whereas dismissing a report displays Toast “Đã bỏ qua báo cáo.” (`Success-2`), reloading the open queue after each action (`AD-UC-13` m1). | `FR-02-10`, `FR-02-20`, `AD-UC-13` m1 |
| SR-006 | **Queue reload for concurrent moderation:** After each remove or dismiss action, the open report queue reloads from the server so reports already handled by another staff member are no longer listed (`AD-UC-13` m1). Removing or dismissing acts on the review card, so all its open reports close together. When the author deletes the review (`FR-02-04`), its open reports close and the card leaves the queue. | `AD-UC-13` reading notes (`m1`) |
| SR-007 | **Staff session until sign-out:** The staff session does not expire by time; staff stay signed in until they click «Đăng xuất» (`#2`), which ends the session and opens `S-F00-03`. Opening this screen, «Gỡ đánh giá» (confirmed in `M-F02-04-01`) and «Bỏ qua báo cáo» each check the staff account and role again in the Library Internal System; a withdrawn role changes nothing, ends the session and opens `S-F00-03`, and no answer from the internal system shows `MSG-04` and keeps the session. | `FR-04-21`, `FR-04-23` |
| SR-008 | **Edited after report:** If the author edits a reported review, its open reports stay open; `#3` and `#5` show the current text and «Đã sửa» (`#4`), and staff judge the current text. A removed review cannot be edited by its author and is hidden from everyone (`FR-02-13`). | `FR-02-03`, `FR-02-13`, `FR-02-14` |
| SR-009 | **Accessible report queue:** Queue cards are real buttons reachable by keyboard; each has a visible 2px focus border. The selected card is distinguished by a 2px red border and a check mark. The queue is ordered oldest reported review first and exposes the screen-reader text «Báo cáo cũ nhất xếp trước.» | `FR-02-14`; ui-conventions §3, §5 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| `FR-02-10` | Displays selected reported review details (`#5`), provides “Gỡ đánh giá” (`#6`), confirms removal in modal `M-F02-04-01`, hides the review from public display, and shows “Đã gỡ đánh giá.” (`#11`). |
| `FR-02-14` | Retrieves and displays the queue of reviews with `Open` reports (`#3`), one card per review with its number of open reports, its current text and «Đã sửa» when edited after the report, for On-site Staff moderation. |
| `FR-02-19` | Displays Empty state `#8` (“Không có đánh giá bị báo cáo nào đang chờ xử lý.”) when no reported reviews are waiting. |
| `FR-02-20` | Provides “Bỏ qua báo cáo” (`#7`) to dismiss the report, keep the review publicly visible, remove it from `#3` queue, and show “Đã bỏ qua báo cáo.” (`#11`). |
| `FR-04-12` | Triggers backend audit entry logging when staff confirm review removal in `M-F02-04-01` (`AD-UC-13` s6). |
| `FR-04-20` | Displays the error Banner `#9` with “Thử lại” (`#12`): `MSG-04` when loading the reported reviews fails, `MSG-20` when a removal or dismissal could not be sent (network/server error); the queue and the selected review stay. |
| `FR-04-21` | Provides «Đăng xuất» (`#2`) in the screen header; signing out ends the staff session and opens `S-F00-03`. The staff session stays valid until sign-out (no time-out). |
| `FR-04-23` | Checks the staff role again on opening and on each removal or dismissal; a withdrawn role ends the session and opens `S-F00-03`. |

## 8. Responsive and accessibility notes

- **Smallest supported width:** 1280px (On-site Staff desktop viewport, exported at 1x = 1280px).
- **What collapses or stacks on a narrow screen:** At 1280px, `#3` Open report queue (left column) and `#5` Selected review detail (right column) sit side-by-side with 32px screen padding (`space/unit`). Inside `M-F02-04-01` (540px wide, centred vertically and horizontally), buttons sit horizontally with Secondary button (“Huỷ”) on the left and Destructive button (“Gỡ đánh giá”) on the right ([ui-conventions.md](../../ui/ui-conventions.md) §3).
- **Information never carried by colour alone:** Selected queue card in `#3` pairs a `colour/brand-red` border with subtle highlight fill and updates `#5` “Đánh giá đang chọn” heading; `#6` Primary button (“Gỡ đánh giá”) uses solid `colour/brand-red` fill while `M-F02-04-01` `#3` Destructive button uses a 2px `colour/error-red` outline + trash icon + text label; `#9` error Banner pairs left border colour with an icon and text ([ui-conventions.md](../../ui/ui-conventions.md) §5).
- **Text contrast and minimum size:** All text and control borders meet WCAG 2.2 AA (`≥ 4.5:1` for body/labels, `≥ 3:1` for borders and 24px `Plus Jakarta Sans` Staff title) using tokens in [ui-conventions.md](../../ui/ui-conventions.md) §6. Interactive targets (`#1` Back button 44×44px, `#6` Primary button 40px height, `#7` Secondary button 40px height, `#2` «Đăng xuất» Secondary button 40px height, queue cards) exceed the 24×24 CSS px desktop minimum ([ui-conventions.md](../../ui/ui-conventions.md) §5). All interactive elements display a 2px `colour/focus` (`#1074C3`) focus ring with 2px offset for keyboard navigation.

## 9. Open questions

None.

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID ([s-f02-04.png](../img/s-f02-04/s-f02-04.png), plus [m-f02-04-01.png](../img/m-f02-04-01/m-f02-04-01.png)).
- [x] Every visible element in the mockup appears in the element inventory (`#1`–`#7` in Default, `#8`–`#12` in non-default states; `#1`–`#3` in `M-F02-04-01`).
- [x] Every input element has a validation rule or an explicit "none" (no text inputs on `S-F02-04` or `M-F02-04-01`; all elements marked `none`).
- [x] All five states are filled in, or marked "not applicable" with a reason (`Default`, `Empty`, `Loading`, `Error` / `Error-2`, `Success` / `Success-2`, plus modal states).
- [x] Every navigation target is a Screen ID that exists in the Screen List (`S-F04-01`, `S-F00-03`, `M-F02-04-01`) or `stays`.
- [x] Every element that displays data names the field it displays (`Book review › review ID/review text/reviewer/posted date`, `Book catalogue › title`, `Review report › status`).
- [x] Every linked FR exists in the Function List, and every action of this screen in an activity diagram is covered by an interaction row (`AD-UC-13`).

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Separate success Toasts for removing a review and dismissing a report? | Yes: «Đã gỡ đánh giá.» (FR-02-10) and «Đã bỏ qua báo cáo.» (FR-02-20); each Toast says what was done. Decided by Chi. | 22/11/2026 | [s-f02-04-notes.md](../notes/s-f02-04-notes.md) |
| DEC-02 | One queue card per report or per review, and what happens to open reports when the author deletes the review? | One card per reported review, with the number of reports. When the author deletes the review, its open reports close and the card leaves the queue. Decided by Chi. | 03/12/2026 | FR-02-14, FR-02-04; [ad-uc-13.md](../../../activity/ad-uc-13.md); [ad-uc-04.md](../../../activity/ad-uc-04.md) |
| DEC-03 | Which message shows when removing or dismissing fails, and how much review text does a queue card show? | Removing a review or dismissing a report that fails shows MSG-20 (FR-04-20). A queue card shows a one-line snippet ending with «…»; the detail panel shows the whole review. Decided by Chi. | 06/12/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 2 Cut text and Review text in a list, section 4 |
| DEC-04 | After «Gỡ đánh giá» or «Bỏ qua báo cáo» gets no answer to the staff-role check (MSG-04), does «Thử lại» reload the queue or repeat the action? | It repeats the same removal or dismissal: the role is checked again and, if valid, the action is done without a new selection or confirmation in `M-F02-04-01`. «Thử lại» after MSG-04 on opening the queue still loads the queue. Decided by Chi. | 07/12/2026 | `#12`, interaction 5; [s-f02-04-notes.md](../notes/s-f02-04-notes.md); [ad-uc-13.md](../../../activity/ad-uc-13.md) `s13` |
