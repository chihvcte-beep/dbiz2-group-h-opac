# Screen Spec: S-F04-01 Staff page

| Field | Value |
|---|---|
| Screen ID | `S-F04-01` |
| Screen name | Staff page |
| Actor | On-site Staff |
| Priority | Must (staff landing page); the reported-reviews tile serves UC-13, which is Should and in release 1 |
| Feature | `F-04` |
| Activity diagrams | [AD-UC-10](../../../activity/ad-uc-10.md), [AD-UC-13](../../../activity/ad-uc-13.md) |
| Mockup image | [s-f04-01.png](../img/s-f04-01/s-f04-01.png) |
| Status | Reviewed |
| Frame width | 1280px (Staff, export 1x) |
| Wireframe source | [s-f04-01.html](../src/s-f04-01.html) |
| Wireframe notes | [s-f04-01-notes.md](../notes/s-f04-01-notes.md) (same element numbers as section 3) |
| Wireframe author | Ha |
| Screen spec author | Linh |
| UI conventions | v1.6 |

## 1. Purpose

**Shown when:** An On-site Staff member opens the staff page with a valid staff session, including after successful staff sign-in at `S-F00-03`.

**The user leaves this screen when:** They select **In nhãn mã QR** to open `S-F02-03`, or select **Đánh giá bị báo cáo** to open `S-F02-04` (this tile is always shown), or select **Đăng xuất** to end the staff session and open `S-F00-03` (FR-04-21). If the staff session is missing or invalid, route to `S-F00-03` rather than exposing staff actions. The staff session does not time out: it stays valid until the staff member chooses **Đăng xuất**, or until the staff-role check finds the role withdrawn (SR-008).

## 2. Mockup

![S-F04-01](../img/s-f04-01/s-f04-01.png)

![S-F04-01 numbered](../img/s-f04-01/s-f04-01-numbered.png)

| State | Image / outcome |
|---|---|
| Default | [s-f04-01.png](../img/s-f04-01/s-f04-01.png), [s-f04-01-numbered.png](../img/s-f04-01/s-f04-01-numbered.png) |
| Empty | N/A — the menu contains fixed task choices, not a data-driven list |
| Loading | [s-f04-01-loading.png](../img/s-f04-01/s-f04-01-loading.png), [s-f04-01-loading-numbered.png](../img/s-f04-01/s-f04-01-loading-numbered.png) |
| Error (load failed, or no answer to the staff-role check) | [s-f04-01-error.png](../img/s-f04-01/s-f04-01-error.png), [s-f04-01-error-numbered.png](../img/s-f04-01/s-f04-01-error-numbered.png) |
| Success | N/A — opening the menu is the Default state; tile actions navigate to their target screens |

**All images (exported from the HTML source on 03/12/2026, [ui-conventions.md](../../ui/ui-conventions.md) §8):** [s-f04-01-error-numbered](../img/s-f04-01/s-f04-01-error-numbered.png) · [s-f04-01-error](../img/s-f04-01/s-f04-01-error.png) · [s-f04-01-loading-numbered](../img/s-f04-01/s-f04-01-loading-numbered.png) · [s-f04-01-loading](../img/s-f04-01/s-f04-01-loading.png) · [s-f04-01-numbered](../img/s-f04-01/s-f04-01-numbered.png) · [s-f04-01-states](../img/s-f04-01/s-f04-01-states.png) · [s-f04-01](../img/s-f04-01/s-f04-01.png)

## 3. Element inventory

One number per element, the same on every state image of [s-f04-01.html](../src/s-f04-01.html) and in [s-f04-01-notes.md](../notes/s-f04-01-notes.md). #1–#3 show in every state; #4–#5 only in Default; #6 only in Loading; #7–#8 only in Error. #3 `Đăng xuất` follows FR-04-21. Component names follow UI Conventions v1.6 §3.

| # | Element | Type | Content / data source | Required | Validation / visibility |
|---|---|---|---|---|---|
| 1 | Client logo | Brand header | Logo of the National Library of Vietnam ([logo-nlv.png](../../ui/assets/logo-nlv.png)), 32px high, left of the screen title in the header; alt text «Thư viện Quốc gia Việt Nam» | Yes | none |
| 2 | Title | Screen header | `Trang nhân viên` (static title) | Yes | Show only after staff-session access check; no extra controls invented. |
| 3 | Sign out | Secondary button | `Đăng xuất`, in the Screen header (FR-04-21) | Yes | Shown in every state where the staff menu is shown; ends the staff session and opens `S-F00-03`. |
| 4 | Print QR labels | Menu tile | `In nhãn mã QR` — `Chọn sách bản giấy để in nhãn.` | Yes | Selecting opens `S-F02-03`; requires a valid staff session. |
| 5 | Reported reviews | Menu tile | `Đánh giá bị báo cáo` — `Xem và xử lý các đánh giá bị báo cáo.` (UC-13) | Yes | Always shown. Selecting opens `S-F02-04`. |
| 6 | Staff page loading | Skeleton | `MSG-05`; no text. Tile-shaped blocks in place of the Menu tiles. | Conditional | Visible while the staff page loads and the staff role is checked. |
| 7 | Load error | Banner | Error, `MSG-04`: `Không tải được trang. Bạn kiểm tra kết nối mạng rồi thử lại.` | Conditional | Error Banner at top of content when the page cannot load or the Library Internal System does not answer the staff-role check; the session is kept (FR-04-20, FR-04-23). |
| 8 | Try again | Secondary button | `Thử lại` inside #7 | Conditional | Repeats what failed: the page load, or the staff-role check before a staff task and then that task; remains on this screen unless the staff session is invalid or a task opens. |

## 4. States

| State | What the user sees | Trigger / outcome |
|---|---|---|
| Default | `Trang nhân viên` with `Đăng xuất` in the header and the Menu tiles `In nhãn mã QR` and `Đánh giá bị báo cáo`; both tiles are always shown. | Valid staff session, staff role confirmed and staff-page data loaded. |
| Empty | Not applicable: task menu has fixed entries; no data list requires an Empty state. | — |
| Loading | Tile-shaped Skeleton placeholders (`MSG-05`), no text. | Opening/loading the staff page and checking the staff role. |
| Error | Shared `MSG-04` error Banner plus `Thử lại`; the staff session is kept. | Network/server load failure, or the Library Internal System does not answer the staff-role check (FR-04-23). |
| No session / role withdrawn | No staff content is shown; `S-F00-03` opens. | No valid staff session (FR-04-08), or the account or staff role has been withdrawn: the session ends (FR-04-23). |
| Success / confirmation | Not applicable: the page itself is the staff landing state. Selecting a tile navigates to the relevant workflow, with no separate success Toast. | Successful load returns Default. |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Staff page address / session gate | Open staff page. | Check valid staff session; render the staff menu only if authorised. | `S-F04-01` or `S-F00-03` |
| 2 | Print QR labels | Select `In nhãn mã QR`. | Check the staff role again (FR-04-23), then open the QR label printing workflow. | `S-F02-03` |
| 3 | Reported reviews | Select `Đánh giá bị báo cáo` (always shown). | Check the staff role again (FR-04-23), then open reported reviews. | `S-F02-04` |
| 4 | Try again | Select `Thử lại` after `MSG-04`. | Repeat what failed ([ui-conventions.md](../../ui/ui-conventions.md) DEC-39): after a failed opening, load the staff page and check the staff role again; after no answer to the check before a staff task, check the role again and, if valid, open that task. | stays; `S-F02-03` or `S-F02-04` for the task chosen; `S-F00-03` if the role has been withdrawn |
| 5 | Sign out | Select `Đăng xuất` in the header. | End the staff session and open the staff sign-in screen (FR-04-21). | `S-F00-03` |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | Only an On-site Staff member with a valid staff session can access this page. | FR-04-07, FR-04-08; Ha notes |
| SR-002 | Without a valid staff session, navigate to `S-F00-03`. | FR-04-08; Ha notes |
| SR-003 | `In nhãn mã QR` navigates to `S-F02-03`. | FR-02-08; Ha notes |
| SR-004 | `Đánh giá bị báo cáo` is always shown; it navigates to `S-F02-04`. | FR-02-14 |
| SR-005 | Loading uses `MSG-05` Skeleton; a load failure, or no answer to the staff-role check, uses `MSG-04` Banner and `Thử lại`. | FR-04-08, FR-04-20, FR-04-23; UI Conventions §4 |
| SR-006 | `Đăng xuất` in the header ends the staff session and opens `S-F00-03`. The staff session does not time out; it stays valid until the staff member signs out, or until the check in SR-008 finds the staff role withdrawn, which also ends the session and opens `S-F00-03`. Do not add other unapproved staff actions. | FR-04-21, FR-04-23 |
| SR-007 | Keep component names, labels, colours, and layout consistent with UI Conventions v1.6. | UI Conventions §§1, 3–6 |
| SR-008 | Each time this page opens and before each staff task opens, the staff account and role are checked again in the Library Internal System. If the role has been withdrawn, the staff session ends and `S-F00-03` opens; if the internal system does not answer, the `MSG-04` Error state shows and the session is kept. | FR-04-23 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| `FR-04-07` | Presents the staff landing page after successful staff sign-in. |
| `FR-04-08` | Enforces valid staff-session access and displays the loading state. |
| `FR-02-08` | Provides the entry to QR label printing (`S-F02-03`). |
| `FR-02-14` | Provides the entry to reported-review handling (`S-F02-04`); the tile is always shown (SR-004). |
| `FR-04-20` | Handles load errors with shared `MSG-04` and retry. |
| `FR-04-21` | Provides `Đăng xuất`, which ends the staff session and opens `S-F00-03`; the session stays valid until then, unless the staff role is withdrawn (SR-008). |
| `FR-04-23` | Checks the staff role again on every opening and before each staff task; a withdrawn role ends the session and opens `S-F00-03`; no answer from the Library Internal System shows `MSG-04` and keeps the session. |

## 8. Responsive and accessibility notes

- **Frame:** Staff 1280px wide; export at 1x (1280px).
- **Narrower screens:** Staff screens are supported from 1280px, the design frame; narrower widths, tablets and phones are not supported ([ui-conventions.md](../../ui/ui-conventions.md), Responsive section).
- **Typography and tokens:** Use UI Conventions v1.6 §6, including the agreed title/body fonts, brand-red and neutral surfaces. No arbitrary Draw.io colours.
- **Keyboard:** Both Menu tiles, `Đăng xuất` and `Thử lại` must be keyboard accessible, with a visible 2px focus ring and clear accessible names.
- **Contrast:** At least 4.5:1 for normal text and 3:1 for meaningful control boundaries. Do not rely on colour alone to communicate errors or selection.
- **Staff controls:** Apply the v1.4 Staff sizing and spacing tokens; preserve legible text and visible focus.
- **Access:** A failed session check must not reveal staff task contents.

## 9. Open questions

None.

---

## Completion checklist

- [x] All eight numbered elements are the same in this spec, Ha's notes and the HTML circles (realigned 06/12/2026).
- [x] All five states are described or explicitly marked N/A.
- [x] Navigation targets follow Ha's notes and use existing Screen IDs.
- [x] All required UI messages use the shared v1.4 wording.
- [x] The reported-reviews tile is always shown: UC-13 is Should and in release 1, as in [screen-list.md](../../screen-list.md).
- [x] Ha's exports have been verified at 1280px and reviewed against v1.0 tokens. (re-exported from the HTML with ui-tokens.css at 1280px and checked, 03/12/2026)

## 10. Decisions

| ID | Question | Decision | Date | Applies to |
|---|---|---|---|---|
| DEC-01 | SR-006 said the staff session stays valid until the staff member signs out, but SR-008 ends it when the staff role has been withdrawn. Which holds? | Both: the session does not time out and ends when the staff member signs out, or when the check before an opening or a staff task finds the role withdrawn; `S-F00-03` then opens (SR-006, SR-008). Raised by Linh in the review of 07/12/2026; decided by Chi. | 07/12/2026 | Section 1, SR-006, section 7 `FR-04-21` |
