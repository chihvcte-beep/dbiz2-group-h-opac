# Screen Spec: S-F03-07 Book recommendations

| Field | Value |
|---|---|
| Screen ID | `S-F03-07` |
| Screen name | Book recommendations |
| Vietnamese title | Sách gợi ý cho bạn |
| Frame width | 360px (export 3x = 1080px) |
| Actor | Reader |
| Priority | Could |
| Feature | F-03 Discovery, Reading History & Recommendation |
| Activity diagrams | `AD-UC-09` |
| Wireframe source | [s-f03-07.html](../src/s-f03-07.html) (updated 07/12/2026: state `empty`, Empty state #16) |
| Wireframe notes | [s-f03-07-notes.md](../notes/s-f03-07-notes.md) (same element numbers as section 3) |
| Mockup image | [s-f03-07.png](../img/s-f03-07/s-f03-07.png) |
| Author | Triệu |
| Status | Reviewed |
| UI conventions | v1.2 |

---

## 1. Purpose

**Shown when:**
- A signed-in reader selects "Recommended for you" (Sách gợi ý cho bạn) link on the existing OPAC main menu (`AD-UC-09` action `r1`).
- Or returns directly from `S-F00-02` after completing reader sign-in (if the screen was initially opened without an active session, `FR-03-21`).
- Or returns from `S-F03-02` after updating reading preferences.

**The user leaves this screen when:**
- The reader taps the Back navigation button (`<`) in the screen header, returning to the existing OPAC main menu (`exit`).
- The reader taps the header «Sở thích» Secondary button (shown in every signed-in state) or the cold-start banner link "Thiết lập sở thích đọc ngay", navigating to `S-F03-02` (`UC-07`).
- The reader taps any book row, opening that book on the existing OPAC Book Detail (`exit`, leading to `S-F01-01` / `UC-01`).

---

## 2. Mockup

![S-F03-07](../img/s-f03-07/s-f03-07.png)

### State Mockup Inventory

| State | Image | Numbered image |
|---|---|---|
| Default | [s-f03-07.png](../img/s-f03-07/s-f03-07.png) | [s-f03-07-numbered.png](../img/s-f03-07/s-f03-07-numbered.png) |
| Cold-start | [s-f03-07-cold-start.png](../img/s-f03-07/s-f03-07-cold-start.png) | [s-f03-07-cold-start-numbered.png](../img/s-f03-07/s-f03-07-cold-start-numbered.png) |
| Topped-up | [s-f03-07-topped-up.png](../img/s-f03-07/s-f03-07-topped-up.png) | [s-f03-07-topped-up-numbered.png](../img/s-f03-07/s-f03-07-topped-up-numbered.png) |
| Loading | [s-f03-07-loading.png](../img/s-f03-07/s-f03-07-loading.png) | [s-f03-07-loading-numbered.png](../img/s-f03-07/s-f03-07-loading-numbered.png) |
| Error — load failed (`MSG-04`) | [s-f03-07-error.png](../img/s-f03-07/s-f03-07-error.png) | [s-f03-07-error-numbered.png](../img/s-f03-07/s-f03-07-error-numbered.png) |
| Sign-in required | [s-f03-07-sign-in-required.png](../img/s-f03-07/s-f03-07-sign-in-required.png) | [s-f03-07-sign-in-required-numbered.png](../img/s-f03-07/s-f03-07-sign-in-required-numbered.png) |
| Empty | [s-f03-07-empty.png](../img/s-f03-07/s-f03-07-empty.png) | [s-f03-07-empty-numbered.png](../img/s-f03-07/s-f03-07-empty-numbered.png) |
| States board | [s-f03-07-states.png](../img/s-f03-07/s-f03-07-states.png) | — |

Exported from the [HTML mockup](../src/s-f03-07.html) using the [image conventions](../../ui/ui-conventions.md#8-images).

---

## 3. Element inventory

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Back navigation | Screen header | Icon button `<` (Quay lại); returns to existing OPAC main menu | Yes | none |
| 2 | Screen title | Screen header | Static text: “Sách gợi ý cho bạn” | Yes | none |
| 3 | Preferences shortcut | Secondary button | Static text: “Sở thích”; 44px Secondary button at the right of the screen header, shown in every signed-in state (Default, Cold-start, Topped-up, Loading, Error, Empty); opens `S-F03-02` | Yes | none |
| 4 | Section subtitle | Hint text | Small muted static text: “Gợi ý được cá nhân hoá dựa trên lịch sử đọc và chủ đề bạn quan tâm.” (displayed in Default and Topped-up states) | Yes | none |
| 5 | Recommended book row | Book row | Book catalogue › title, author, book cover image; format label (“Bản giấy” / “Trực tuyến”) with icon. Whole row is tappable | Yes | none |
| 6 | Cold-start notice banner | Banner | Info Banner, static text: “Bạn chưa có lịch sử đọc hoặc sở thích. Dưới đây là các sách được bạn đọc quan tâm nhiều nhất qua mã QR.” | Yes | none |
| 7 | Set preferences CTA | Text link | Static text: “Thiết lập sở thích đọc ngay”; styled as text link with a target at least 44px high inside the cold-start banner leading to `S-F03-02` | Yes | none |
| 8 | Popular books section title | Section title | Static text: “Sách phổ biến” | Yes | none |
| 9 | Popular book row | Book row | Most popular books still in the catalogue, ranked by QR scan count (FR-03-19); whole row is tappable | Yes | none |
| 10 | Supplemented trending books | Book row | Trending books still in the catalogue, in the same subject category from the last 30 days, integrated into list when personalized matches < 3; each row carries `#11` Trend tag | Yes | none |
| 11 | Trending mark | Trend tag | Static text «Xu hướng» with trending icon, below the format label, only on books added from trending titles (`FR-03-20`); text always shown | Yes | none |
| 12 | Loading placeholder | Skeleton | Five Book-row-shaped placeholders (a 48×72px cover block and two text lines each) preserving layout during recommendation computation | Yes | none |
| 13 | Page-level load error | Banner | Error Banner, static text: “Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.” (`MSG-04`) with secondary button “Thử lại” | Yes | none |
| 14 | Sign-in required message | Empty state | `MSG-03` body: “Gợi ý riêng cho bạn cần tài khoản thẻ thư viện. Hãy đăng nhập để xem.” with lock icon; shown only in the Sign-in required state | Conditional | none |
| 15 | Sign-in button | Primary button | Static text: “Đăng nhập”; opens `M-F00-01` again | Conditional | none |
| 16 | No recommendation message | Empty state | Book icon and the text «Chưa có sách nào để gợi ý cho bạn lúc này. Bạn chọn chủ đề quan tâm ở nút Sở thích hoặc quay lại sau nhé.»; the next step is the «Sở thích» button (#3) in the header; shown only in the Empty state | Conditional | none |

---

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | Personalized recommendation list (displays up to 10 books; wireframe illustrates representative entries) with format labels. Entire book row is tappable. | Reader opens S-F03-07 with active session and >= 3 personalized matches (`FR-03-11`). |
| Cold-start | Header with `#3` «Sở thích» button, info banner (#6) with guidance and “Thiết lập sở thích đọc ngay” text link (#7), followed by section "Sách phổ biến" ranking books by QR scan count. | Signed-in reader has no reading history, no subject preferences and no chatbot conversation (`FR-03-19`). |
| Topped-up | Personalized books followed by trending books (#10) from the same subject categories borrowed within the last 30 days; each trending book carries the Trend tag «Xu hướng» (#11). No recommendation-reason text on any row. When too few trending books exist, the list shows only the books found, even 1 or 2, with no extra message. | Number of personalized matches is fewer than 3, including 0 (`FR-03-20`). With 0 matches the whole list is trending books. |
| Loading | Five Book-row-shaped Skeleton placeholders (#12; cover block and two text lines each, `aria-busy="true"`); no loading text. | Screen initial load or recommendation computation in progress (`MSG-05`). |
| Error — load failed (`MSG-04`) | Error Banner (#13) with text `MSG-04` and Secondary button “Thử lại”. | Network failure or recommendation service unavailable (`FR-04-20`). |
| Sign-in required | Header `#1`–`#2`, without «Sở thích» (#3); body shows `#14` and the Primary button `#15` «Đăng nhập». No book is shown. | The reader chose «Để sau» in `M-F00-01`. |
| Empty (no book to recommend) | Header with the «Sở thích» button (#3); in place of the list, the Empty state (#16) with a book icon and its text. No banner, no section title. | The built list holds no book: no personalised match and no trending book (`FR-03-20`), or, for a reader without data, no popular book with a QR scan (`FR-03-19`). |
| Success / confirmation | *Not applicable* | The screen shows the result list directly; there is no confirmation Toast (`FR-03-11`). |

---

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Entry without session | Reader opens S-F03-07 without active session | Intercepts unauthenticated access; opens sign-in prompt modal | `M-F00-01` (variant `MSG-03`; see [screen-spec-s-f00-01.md](screen-spec-s-f00-01.md) §3.1) |
| 2 | Back navigation (#1) | Tap `<` button | Exits recommendations screen; returns to main menu | Existing OPAC main menu (`exit`) |
| 3 | «Sở thích» Secondary button (#3) | tap | Navigates to Reading history & preferences screen; available any time, in every signed-in state, not only when there is no reading data | `S-F03-02` (`UC-07`) |
| 4 | Thiết lập sở thích đọc ngay (#7) | Tap text link in cold-start banner | Navigates to `S-F03-02` to configure reading preferences; returning recalculates recommendations | `S-F03-02` (`UC-07`) |
| 5 | Book row (#5, #9, #10) | Tap anywhere on book row | Navigates to Book Detail on current OPAC, allowing reader to view full information or shelf location map (`UC-01`) | Existing OPAC Book Detail (`exit`, leading to `S-F01-01`) |
| 6 | Thử lại (#13) | Tap “Thử lại” button on error banner | Retries computing and retrieving book recommendations | `stays` |
| 7 | Đăng nhập (#15) | Tap button in the Sign-in required state | Opens the sign-in prompt again | `M-F00-01` (variant `MSG-03`) |

---

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-F03-07-001 | Viewing personalized recommendations strictly requires reader authentication (`FR-03-21`). Unauthenticated entry triggers modal `M-F00-01` with message `MSG-03` (“Gợi ý riêng cho bạn cần tài khoản thẻ thư viện. Hãy đăng nhập để xem.”). Successful login via `S-F00-01` → `S-F00-02` returns directly to `S-F03-07`. «Để sau» or «Huỷ» leaves the reader on `S-F03-07` in the Sign-in required state. | `FR-03-21`, `FR-04-08`, `AD-UC-09 d1, c1`, [ui-conventions.md](../../ui/ui-conventions.md) §4 |
| SR-F03-07-002 | The recommendation list displays a maximum of 10 books. | `BR-20` |
| SR-F03-07-003 | If personalized matches are fewer than 3 (including 0), the system automatically supplements the list with trending books in the same subject category borrowed within the last 30 days, up to 10 books in total. The top-up does not promise 3 books: when fewer trending books exist, the list shows only the books found, even 1 or 2. Trending books come from the synced loan records, so without the Could FR-04-10 nothing is added. Every book in the list, personalised, popular or trending, is still in the library catalogue; a book no longer in the library catalogue is never recommended. | `FR-03-20`, `BR-20` |
| SR-F03-07-004 | In cold-start condition (reader has no reading history, no preferences and no chatbot conversation), the system presents popular books still in the catalogue, ranked by QR scan count, accompanied by a cold-start banner linking to `S-F03-02`. | `FR-03-19` |
| SR-F03-07-005 | Every book row is tappable in its entirety and opens the existing OPAC Book Detail. There is no in-scope online reader or download mechanism on this screen. | `W0 Table 3`, [screen-transition.md](../../screen-transition.md) |
| SR-F03-07-007 | All book rows must display an access format label with an SVG icon and text ("Bản giấy" / "Trực tuyến"). | [ui-conventions.md](../../ui/ui-conventions.md) §5 |
| SR-F03-07-008 | Books added to a short list from trending titles carry the Trend tag «Xu hướng» (`#11`, icon + text, info colours) below the format label; personalised matches and cold-start popular books carry no tag. No star ratings or other badges. | `FR-03-20` |
| SR-F03-07-009 | The «Sở thích» Secondary button (`#3`) is shown in the header in every signed-in state (not in Sign-in required), including Cold-start, Loading, Error and Empty; it opens `S-F03-02` at any time. | `AD-UC-09` d4 |
| SR-F03-07-010 | Book rows show no recommendation-reason text (e.g. “vì bạn đã đọc X”, “Khớp sở thích: …”) in release 1. | §10 Decisions |
| SR-F03-07-011 | A list that holds no book, personalised, trending or popular, shows the Empty state (#16) in place of the list; the «Sở thích» button (#3) stays in the header. | `FR-03-19`, `FR-03-20`, `AD-UC-09 d5` |

---

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-03-11 | Generates and displays personalized book recommendations based on reading history, preferences, and chatbot inquiry topics; a list that holds no book shows the Empty state (#16). |
| FR-03-19 | Displays popular books ranked by QR code scans and presents a setup callout when no reader data exists. |
| FR-03-20 | Automatically supplements personalized recommendations with trending books in the same subject category from the last 30 days when matches < 3, marking each added book with the Trend tag «Xu hướng» (`#11`). |
| FR-03-21 | Requires reader library card sign-in before accessing the personalized book recommendations screen. |
| FR-04-08 | Enforces active reader session verification upon accessing the recommendations feature. |
| FR-04-20 | Displays `MSG-04` error banner with retry button when recommendation computation or network retrieval fails. |

---

## 8. Responsive and accessibility notes

- **Smallest supported width:** 360px (Reader mobile frame width; exported at 3x DPR = 1080px).
- **Collapses or stacks on narrow screen:** Book rows display cover thumbnail on left and stacked book metadata on right (title, author, format label). Touch target for the entire row exceeds 64px in height.
- **Information never carried by colour alone:**
  - Access format uses both icon (open book for physical, globe for online) and explicit Vietnamese text ("Bản giấy", "Trực tuyến").
  - Cold-start notice banner uses info circle icon in addition to border/background tint.
  - Trend tag «Xu hướng» (`#11`) always shows its text with a trending icon; it does not rely on its info colour.
- **Text contrast and minimum size:**
  - Screen title: `font/heading` (Plus Jakarta Sans) 20px; section title «Sách phổ biến» 18px.
  - Book title and author: `font/body` (Inter) 16px, line height 1.5; the Hint text (#4) small 12px `colour/text-muted`, meeting WCAG AA 4.5:1 contrast.
  - Touch targets: every row and button at least 44×44px (`size/control`), with the full row clickable; the «Sở thích» button is 44px high.
  - Every control shows the 2px `colour/focus` ring with 2px offset ([ui-conventions.md](../../ui/ui-conventions.md) §5).

---

## 9. Open questions

None.

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID ([s-f03-07.png](../img/s-f03-07/s-f03-07.png)).
- [x] Every visible element in the mockup appears in the element inventory (#1 to #16).
- [x] Every input element has a validation rule or an explicit "none".
- [x] All seven applicable states are specified and illustrated.
- [x] Every navigation target is a Screen ID that exists in the Screen List (`M-F00-01`, `S-F03-02`, `stays`, OPAC Book Detail `exit`).
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List, and every action of this screen in an activity diagram is covered by an interaction row.
- [x] Modal trigger references `M-F00-01` with specific message variant (`MSG-03`).
- [x] Screen spec written in English with Vietnamese UI strings strictly preserved.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | Do books added from trending titles carry a tag? | Yes: books added from trending titles (FR-03-20) carry the Trend tag «Xu hướng». Decided by the group. | 22/11/2026 | [ui-conventions.md](../../ui/ui-conventions.md) section 3 Trend tag |
| DEC-02 | When is «Sở thích» shown? | Always, as a Secondary button in the header in every signed-in state, so S-F03-07 → S-F03-02 is possible at any time. Decided by the group. | 22/11/2026 | [screen-transition.md](../../screen-transition.md) |
| DEC-03 | Does each recommendation show a reason text? | No, not in release 1; no new FR. Decided by the group. | 22/11/2026 | Recommendation cards of this screen |
| DEC-04 | The list cannot always reach 3 books, and can be empty (no trending book, no popular book with a QR scan). What does the screen show? | The books found, even 1 or 2, with no extra message; a list with no book shows the Empty state (#16) «Chưa có sách nào để gợi ý cho bạn lúc này. Bạn chọn chủ đề quan tâm ở nút Sở thích hoặc quay lại sau nhé.», with the «Sở thích» button in the header as the next step. The screen is no longer "never empty". Proposed by Claude, chosen by Chi. | 07/12/2026 | Sections 3, 4, 6, 7; [s-f03-07.html](../src/s-f03-07.html) `#empty`; [s-f03-07-notes.md](../notes/s-f03-07-notes.md) #16; [ad-uc-09.md](../../../activity/ad-uc-09.md) `d5`, `s6` |
