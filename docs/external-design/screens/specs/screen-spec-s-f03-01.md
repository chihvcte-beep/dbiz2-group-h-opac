# Screen Spec: S-F03-01 Access-format filter and results

| Field | Value |
|---|---|
| Screen ID | `S-F03-01` |
| Screen name | Access-format filter and results |
| Actor | Reader |
| Priority | Should |
| Feature | `F-03` Discovery, Reading History & Recommendation |
| Activity diagrams | `AD-UC-03` (v1.2) |
| Mockup image | [s-f03-01.png](../img/s-f03-01/s-f03-01.png) |
| Status | Reviewed |
| Frame width | 360px (exported at 3x = 1080px) |
| Wireframe source | [s-f03-01.html](../src/s-f03-01.html) (rebuilt 23/11/2026; updated 06/12/2026; the images are exported from it) |
| Wireframe notes | [s-f03-01-notes.md](../notes/s-f03-01-notes.md) (same element numbers as section 3) |
| Wireframe author | Nhi |
| Screen spec author | Linh |
| UI conventions | v1.6 |

## 1. Purpose

**Shown when:** The reader opens the `Filter by access format` link on the existing OPAC catalogue/search results, or follows the `use the format filter` link from `S-F03-06` when AI search is unavailable.

**The user leaves this screen when:** The reader opens an online book on the current OPAC, opens a physical book on the existing OPAC Book Detail page, or uses Back: to the existing OPAC catalogue/search results, or to `S-F03-06` when the filter was opened from the chatbot. Choosing another format or finishing the filtering activity keeps the reader on this screen.

## 2. Mockup

![S-F03-01](../img/s-f03-01/s-f03-01.png)

![S-F03-01 numbered](../img/s-f03-01/s-f03-01-numbered.png)

**State → Image**

| State | Image | Numbered image |
|---|---|---|
| Default | [s-f03-01.png](../img/s-f03-01/s-f03-01.png) | [s-f03-01-numbered.png](../img/s-f03-01/s-f03-01-numbered.png) |
| Empty (no data) | [s-f03-01-empty.png](../img/s-f03-01/s-f03-01-empty.png) | [s-f03-01-empty-numbered.png](../img/s-f03-01/s-f03-01-empty-numbered.png) |
| Loading | [s-f03-01-loading.png](../img/s-f03-01/s-f03-01-loading.png) | [s-f03-01-loading-numbered.png](../img/s-f03-01/s-f03-01-loading-numbered.png) |
| Error | [s-f03-01-error.png](../img/s-f03-01/s-f03-01-error.png) | [s-f03-01-error-numbered.png](../img/s-f03-01/s-f03-01-error-numbered.png) |
| Success / confirmation (results) | [s-f03-01-success.png](../img/s-f03-01/s-f03-01-success.png) | [s-f03-01-success-numbered.png](../img/s-f03-01/s-f03-01-success-numbered.png) |
| Next page | [s-f03-01-page-2.png](../img/s-f03-01/s-f03-01-page-2.png) | [s-f03-01-page-2-numbered.png](../img/s-f03-01/s-f03-01-page-2-numbered.png) |

Overview sheet of all states (reference only, not the main image): [s-f03-01-states.png](../img/s-f03-01/s-f03-01-states.png).

Use [ui-conventions.md](../../ui/ui-conventions.md) v1.6 §6 for all design tokens. Reader frame: 360px, exported at 3x (1080px). Titles use Plus Jakarta Sans; other text uses Inter.

**All images (exported from the HTML source, [ui-conventions.md](../../ui/ui-conventions.md) §8):** [s-f03-01-empty-numbered](../img/s-f03-01/s-f03-01-empty-numbered.png) · [s-f03-01-empty](../img/s-f03-01/s-f03-01-empty.png) · [s-f03-01-error-numbered](../img/s-f03-01/s-f03-01-error-numbered.png) · [s-f03-01-error](../img/s-f03-01/s-f03-01-error.png) · [s-f03-01-loading-numbered](../img/s-f03-01/s-f03-01-loading-numbered.png) · [s-f03-01-loading](../img/s-f03-01/s-f03-01-loading.png) · [s-f03-01-numbered](../img/s-f03-01/s-f03-01-numbered.png) · [s-f03-01-page-2-numbered](../img/s-f03-01/s-f03-01-page-2-numbered.png) · [s-f03-01-page-2](../img/s-f03-01/s-f03-01-page-2.png) · [s-f03-01-states](../img/s-f03-01/s-f03-01-states.png) · [s-f03-01-success-numbered](../img/s-f03-01/s-f03-01-success-numbered.png) · [s-f03-01-success](../img/s-f03-01/s-f03-01-success.png) · [s-f03-01](../img/s-f03-01/s-f03-01.png)

## 3. Element inventory

**Numbering check:** #1–#3 show on the Default image, #1, #2, #4, #6, #7 and #10 on the results image, #5 on Empty, #8 and #9 on Error, #3 and #11 on Loading; #7 also on Next page. Numbers, names and types match the [wireframe notes](../notes/s-f03-01-notes.md) and the HTML (06/12/2026).

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Back navigation | Screen header | Returns to where the reader opened the filter: the existing OPAC catalogue / search results, or `S-F03-06`. | Yes | Navigation only; preserve the originating destination. |
| 2 | Screen title | Screen header | `Lọc theo hình thức`. | Yes | Static text; title is confirmed in [ui-conventions.md](../../ui/ui-conventions.md) v1.6 §1. |
| 3 | Access-format selector | Segmented control | Control label «Chọn hình thức truy cập» above it. Exactly three choices: `Trực tuyến`, `Bản giấy`, and `Cả hai`. `Cả hai` means books that have both a physical copy and an online version. | Yes | One option can be selected at a time. No option is selected on first entry; no results are shown until the reader chooses a format. |
| 4 | Matching book results | Book row | Book catalogue (W0 Table 4) › book title, author, cover image, and applicable access-format label(s). Each format label uses an icon + Vietnamese word (`Trực tuyến` and/or `Bản giấy`). A book that has both formats shows both Format labels, `Bản giấy` and `Trực tuyến`. | No (shown when results exist) | Read-only catalogue data. Only display the format information returned for each book; do not infer availability or stock status. |
| 5 | No-results message | Empty state | `Không tìm thấy sách. Hãy chọn hình thức khác.` ([ui-conventions.md](../../ui/ui-conventions.md) §4, No results; Nhi's notes #7). | No (shown when no matches exist) | Not an input. Keep the selector available so the reader can choose another format. |
| 6 | Online-book link | Text link | «Mở trên OPAC». Opens the selected online book on the current OPAC. No new online reader or download function is part of this product. | No (shown for online book results) | Open the matching book's existing OPAC online-book page with the link returned in the results (`FR-03-12`); works whether or not the read log (`FR-03-13`, Could) is built. |
| 7 | Page status | Page status | «Trang `<n>` / `<m>`» between «Trang trước» and «Trang sau» | No (shown with #10) | none |
| 8 | Load error | Banner | `MSG-04`: `Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.` | No (shown on a load failure) | Not an input. Keep the selected format and any data already shown. |
| 9 | Try again | Secondary button | `Thử lại` | No (shown with the error Banner) | Retries the request that failed: the results of the selected format, or the page the reader asked for with `Trang sau` / `Trang trước` (SR-015). Cannot be selected while that request is loading; can be selected again if it fails again. |
| 10 | Pagination | Pagination | `Trang trước` / `Trang sau`, same pagination component as `S-F02-03`; 20 results per page. | No (shown when results exceed one page) | Navigation only. `Trang trước` disabled on the first page, `Trang sau` disabled on the last page. |
| 11 | Loading results | Skeleton | Book-row-shaped placeholders: a 48×72px cover block and two text lines per row (MSG-05). | Conditional | Shown while retrieving results; no loading text by default. |

Background system actions (not on screen, so not numbered and without a component type):

- **Anonymous online-read log** (FR-03-13, Could; only when built): each time an online book is opened, record the book and the read time only; no reader identity.
- **Signed-in reader history update** (FR-03-02, Could): add the book to reading history only if the reader is signed in with a library card; otherwise create no history entry.

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | `Lọc theo hình thức` and the three-option selector with no option selected; no results are shown until the reader chooses a format. | Reader opens the access-format filter. |
| Empty (no data) | `Không tìm thấy sách. Hãy chọn hình thức khác.` The selector remains available on this screen. | No books match the selected format (`AD-UC-03 d1 [No]`, `s3`; FR-03-23). |
| Loading | Skeleton placeholders while the system retrieves books matching the selected format (`MSG-05`; no loading text by default). | Reader selects an access format and matching books are retrieved. |
| Error | Shared `MSG-04` Banner `Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.` with `Thử lại`; the selected format and any data already shown are kept ([s-f03-01-error.png](../img/s-f03-01/s-f03-01-error.png)). When the failure came from `Trang sau` / `Trang trước`, the page already shown stays on screen with its page status (SR-015). | Retrieving the books, or another page of them, fails because of a network or server error (FR-04-20). |
| Success / confirmation | Matching books appear with their access-format labels (both labels on a book that has both formats), in catalogue order, 20 per page, with `Trang trước` / `Trang sau` when there is more than one page. This is the results outcome, not a separate toast or confirmation message. The mockup shows a shortened sample of 4 rows per page; the product shows 20 rows per page. | The selected format has matching books (`AD-UC-03 d1 [Yes]`, `s2`; FR-03-12). |
| Next page | The next or preceding 20 matching books for the same selected format; the selector stays as chosen. The mockup shows a shortened sample of 4 rows per page; the product shows 20 rows per page. | The reader chooses `Trang sau` / `Trang trước`. |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Entry | Open the access-format filter from the existing OPAC catalogue/search results, or follow the format-filter link from `S-F03-06` when AI search is unavailable. | Load the filter screen and make the three access-format choices available. | `S-F03-01` |
| 2 | Access-format selector | Choose `Trực tuyến`, `Bản giấy`, or `Cả hai`. | Retrieve matching books from the whole synced catalogue, not only the current OPAC search-result subset; display matching results from page 1 (also when the reader was on a later page of the previous format), or the no-results state. A request of the previous format still loading is ignored (SR-016). | stays |
| 3 | Matching book results — physical book | Open a physical book result. | Hand off to the selected book's existing OPAC Book Detail page. | Existing OPAC Book Detail (exit) |
| 4 | Online-book link | Open an online book result. | Open the selected online book on the current OPAC. When FR-03-13 (Could) is built, also trigger the anonymous online-read log; opening the OPAC never waits for it. | Existing OPAC online-book page (exit) |
| 5 | Anonymous online-read log | System records the online-book opening. | Record the book and read time only; do not include reader identity. | stays (background action) |
| 6 | Signed-in reader history update | System checks whether the reader is signed in with a library card after an online book is opened. | If signed in, add the book to reading history; otherwise do not create a history entry. | stays (background action) |
| 7 | No-results state / Access-format selector | Choose another format after seeing no results. | Retrieve results for the newly selected format and update the same screen, starting at page 1. | stays |
| 8 | Back navigation | Select Back. | Return to where the filter was opened. | Existing OPAC catalogue / search results (exit), or `S-F03-06` when opened from the chatbot |
| 9 | Finish | Stop filtering. | End the activity; the current result list remains displayed. | stays |
| 10 | Pagination | Choose `Trang sau` or `Trang trước`. | Show the next or preceding page of 20 matching books for the selected format. | stays |
| 11 | Try again | Select `Thử lại` after `MSG-04`. | Repeat the request that failed for the selected format, keeping the data already shown: after a failed page change, load the page the reader asked for (SR-015; FR-04-20). | stays |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | The access-format filter does not require reader sign-in. | AD-UC-03 preconditions; W0 Table 1 |
| SR-002 | The selector contains exactly three choices: `Trực tuyến`, `Bản giấy`, and `Cả hai`; `Cả hai` means the book has both a physical copy and an online version. | FR-03-12; AD-UC-03; [ui-conventions.md](../../ui/ui-conventions.md) §2 |
| SR-003 | Retrieve matches from the whole synced catalogue, not only the current OPAC search results. | FR-03-12 |
| SR-004 | Each result displays the applicable access-format label using an icon and a Vietnamese word; colour must not be the only signal. A book with both formats shows both Format labels, `Bản giấy` and `Trực tuyến`. | FR-03-12; [ui-conventions.md](../../ui/ui-conventions.md) §§2, 3, 5 |
| SR-005 | If no books match, display the no-results state and allow another format to be selected without leaving this screen. | FR-03-23; AD-UC-03 `d1`, `s3`, `d2` |
| SR-006 | Opening an online book hands off to the current OPAC; this product does not build an online-book viewer or download function. | FR-03-12; W0 Table 3; AD-UC-03 |
| SR-007 | When FR-03-13 (Could) is built, every online-book opening creates an anonymous read-log record containing the book and time only; no reader identity is stored in that log. | FR-03-13; AD-UC-03 `s4` |
| SR-008 | Add an online-book opening to reading history only when the reader is signed in with a library card. | FR-03-02; AD-UC-03 `d3`, `s5` |
| SR-009 | When the screen first opens, no access format is selected and no results are shown until the reader chooses a format. | S-F03-01 wireframe notes |
| SR-010 | Do not add keyword search, collection-status filtering, an online reader, or PDF download controls. | W0 Table 3 |
| SR-011 | The results list is paginated, 20 books per page, using the same pagination component as `S-F02-03` (`Trang trước` / `Trang sau`). | §10 Decisions |
| SR-012 | Changing the access format always returns the results to page 1. | §10 Decisions |
| SR-013 | A network or loading failure shows the shared `MSG-04` Banner with `Thử lại`; the selected format and the data already shown are kept. | FR-04-20; [ui-conventions.md](../../ui/ui-conventions.md) §4 |
| SR-014 | Display matching books in catalogue order; preserve that order across pages. | [ui-conventions.md](../../ui/ui-conventions.md) §3 |
| SR-015 | When `Trang sau` or `Trang trước` fails, `Thử lại` loads the page the reader asked for (for example page 3 when the reader was on page 2), not the page shown and not page 1. Until that page arrives, the page shown stays on screen with its page status and the `MSG-04` Banner, no Skeleton replaces it, and `Thử lại` cannot be selected again. When the page arrives it replaces the page shown and the Banner closes; if it fails again, the Banner stays and `Thử lại` can be selected again. | §10 DEC-04, DEC-05; FR-04-20 |
| SR-016 | When the reader chooses another access format while a request is still loading, including a request started by `Thử lại`, the answer to the earlier request is ignored when it arrives: the `MSG-04` Banner closes, the Skeleton shows and page 1 of the newly selected format loads (SR-012). | §10 DEC-06; FR-03-12, FR-04-20 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-03-12 | Filters the whole synced catalogue by Online, Physical, or Both and displays each result's access-format label, 20 per page; another format returns to page 1. Gives each online book the «Mở trên OPAC» link. |
| FR-03-23 | Displays a no-results state and lets the reader choose another format on the same screen. |
| FR-03-13 | Records each opened online book and read time without reader identity. Priority Could: background action only; the link works without it. |
| FR-03-02 | Adds an online-book opening to reading history only for a reader signed in with a library card. This is a background action, not a separate UI element. Priority Could (lowered from Should); the screen does not change. |
| FR-04-20 | Handles a network/load failure with `MSG-04` and `Thử lại`, keeping the selected format and the data already shown. |

## 8. Responsive and accessibility notes

- Smallest supported width: 360px.
- Reader frame: 360px, exported at 3x (1080px).
- Preserve Nhi's approved selector and result-row grouping; do not introduce a different layout without updating the wireframe.
- Access-format labels must use an icon plus the Vietnamese word `Trực tuyến` and/or `Bản giấy`; never communicate format by colour alone.
- Interactive targets on Reader screens must be at least 44×44px; all controls must have a visible 2px focus ring.
- Text contrast: at least 4.5:1; control borders: at least 3:1.
- Body and input text: at least 16px; title: 20px; use Plus Jakarta Sans for titles and Inter for other text, per [ui-conventions.md](../../ui/ui-conventions.md) v1.6 §§5–6.
- Book title and author follow the catalogue and are truncated after two lines with an ellipsis, per [ui-conventions.md](../../ui/ui-conventions.md) §2.

## 9. Open questions

None.

---

## Completion checklist

- [x] The Default mockup is a separate cropped image file named with the Screen ID and is 1080px wide ([s-f03-01.png](../img/s-f03-01/s-f03-01.png)).
- [x] Every element in Nhi's notes appears in the element inventory, retaining the original `#`.
- [x] Every input element has a validation rule or an explicit `none` (there are no text-entry fields).
- [x] All five states are filled in or marked not applicable with a reason.
- [x] Every navigation target is an existing Screen ID, `stays`, or an existing OPAC destination marked `(exit)`.
- [x] Every element that displays data names its data source (W0 Table 4 group `Book catalogue`).
- [x] Linked FRs are drawn from the Screen List and Nhi's notes; all listed user/system actions are represented in the interaction table.

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | How is a book with both formats labelled, and how is a long result list shown? | Both Format labels are shown; the results are paginated, 20 per page. Decided by the group. | 22/11/2026 | FR-03-12; [ui-conventions.md](../../ui/ui-conventions.md) sections 2 and 3 |
| DEC-02 | What happens when the reader changes the access format? | The results return to page 1. Decided by the group. | 22/11/2026 | FR-03-12 |
| DEC-03 | Which access format is selected when the screen first opens? | None. No results are shown until the reader chooses a format. Decided by the group. | 22/11/2026 | [s-f03-01-notes.md](../notes/s-f03-01-notes.md) |
| DEC-04 | The reader is on page 2 and loading page 3 fails. Which page does `Thử lại` load, and what stays on screen while it loads? | `Thử lại` loads page 3, the page the reader asked for; page 2 stays on screen with the `MSG-04` Banner until page 3 arrives (SR-015). Raised in the review of 07/12/2026; decided by Chi. | 07/12/2026 | `#9`, interaction 11, Error state, SR-015; [s-f03-01-notes.md](../notes/s-f03-01-notes.md) |
| DEC-05 | `Thử lại` cannot be selected while its request is loading. What happens to it when that request fails again? | The `MSG-04` Banner stays and `Thử lại` can be selected again (SR-015). Raised by Linh in the review of 07/12/2026; decided by Chi. | 07/12/2026 | `#9`, SR-015 |
| DEC-06 | The reader chooses another access format while a request, for example one started by `Thử lại`, is still loading. What does the screen show? | The newer choice wins: the answer to the earlier request is ignored, the Banner closes and page 1 of the new format loads with the Skeleton (SR-016). Raised by Linh in the review of 07/12/2026; proposed by Claude, chosen by Chi. | 07/12/2026 | interaction 2, SR-016; [s-f03-01-notes.md](../notes/s-f03-01-notes.md) |
