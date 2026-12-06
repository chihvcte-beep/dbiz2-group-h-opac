# W4 Priorities: Group H Library Core System

Initial and effective MoSCoW priority of every L2 function in [W1](w1-function-list.md). **The priority that counts is the effective priority.** Cut scope by lowering priority, never by lowering an estimate. Every change names its rule and gives the reason. This file holds no hours and no money; the cost of each priority tier is in W2.

| Field | Value |
|---|---|
| Version | v1.3 · 06/12/2026 (D111) |
| Exported from | Sheet W4_Prioritization of [GROUP-H_UC_FR_COST.xlsx @ cd61897](https://github.com/chihvcte-beep/dbiz2-group-h/blob/cd61897/%5BDBIZ%202%5D%20GROUP%20H/GROUP-H_UC_FR_COST.xlsx) (frozen), with the changes of D50, D85 and D111. |
| Counts (effective) | Must 35 · Should 16 · Could 26 · Won't 7 (84 L2 functions) |

## Priority rules
Every priority change names the rule it followed. Cut scope by lowering priority, never by lowering effort.

| Rule | Meaning | Test question | Usual Kano category |
|---|---|---|---|
| R1 · Must | The release has no viable use without it | If it is absent on delivery day, is the release unusable? | Must-be — invisible when present, fatal when absent |
| R2 · Should | Important, but a workaround exists | Painful to leave out, yet the solution still works? | One-dimensional — more of it, more satisfaction |
| R3 · Could | Desirable, low impact if dropped | Would anyone notice within the first month? | Attractive — a delighter, never a Must |
| R4 · Won't | Agreed as out of scope for this release | Did the client accept deferring it, and is it in [W0 Table 3](w0-scope.md#table-3-wont-have)? | Indifferent — asked for, but nobody actually cares |

## Priority changes

Only the rows whose effective priority differs from the initial one. The initial priority is the one first written in W1.

| FR | Name | Initial | Rule | Kano | Effective | Justification |
|---|---|---|---|---|---|---|
| [FR-01-03](w1-function-list.md#fr-01-03) | Show a book's room on the map | Should | R3 Could | Attractive | Could | Workaround exists: readers still see floor, room and shelf code (FR-01-01) and can browse the map (FR-01-02); the deep link from a book to its highlighted room is a convenience. Nobody would miss it in the first month. |
| [FR-02-06](w1-function-list.md#fr-02-06) | Count QR code scans | Should | R3 Could | Attractive | Could | No reader-facing impact: scan counts only feed analysis and AI training, and the AI features are already Could. Dropping it does not block QR access (FR-02-05) or label printing (FR-02-08). Popular books of UC-09 are counted from QR scans (D61), so FR-02-06 is built together with UC-09 ([D115](../project/decision-index.md#group-decisions-06122026)). |
| [FR-03-14](w1-function-list.md#fr-03-14) | View access formats of a book | Should | R4 Won't | Indifferent | Won't | Not rebuilt: for physical books the current OPAC already shows copies and shelf location, and for online books it already shows a download button. Readers still filter by format (FR-03-12). |
| [FR-03-15](w1-function-list.md#fr-03-15) | Download the PDF of an online book | Must | R4 Won't | Indifferent | Won't | Not rebuilt: the current OPAC already has the PDF download function for online books. No PDF delivery, session check or PDF fetch from the internal system is built on this platform. |
| [FR-04-02](w1-function-list.md#fr-04-02) | Register or sign in with email OTP | Must | R4 Won't | Indifferent | Won't | No online reader accounts in release 1: only library card holders sign in (FR-04-01), and online books need no account. |
| [FR-04-03](w1-function-list.md#fr-04-03) | Sign in with Google | Could | R4 Won't | Indifferent | Won't | Follows the removal of online accounts: Google sign-in only created online accounts. |
| [FR-04-05](w1-function-list.md#fr-04-05) | Link an online account to a library card | Could | R4 Won't | Indifferent | Won't | Nothing to link once online accounts are removed. |
| [FR-04-06](w1-function-list.md#fr-04-06) | Reject linking when both profiles hold data | Could | R4 Won't | Indifferent | Won't | Only checked the link in FR-04-05, which is removed. |
| [FR-04-14](w1-function-list.md#fr-04-14) | Run automated tests on every change | Should | R1 Must | Must-be | Must | Raised because FR-04-13 (Must) deploys only when the automated tests pass: without these tests the Must deployment cannot work. Effort unchanged; decided by Chi 23/11/2026 (D50). |
| [FR-04-15](w1-function-list.md#fr-04-15) | Monitor errors and availability | Should | R4 Won't | Indifferent | Won't | Deferred to fit team capacity: error tracking, health check and alerts are done by hand in release 1. Revisit if the client asks for uptime reporting. |
| [FR-03-08](w1-function-list.md#fr-03-08) | Remove a saved book | Could | R2 Should | One-dimensional | Should | Raised on 03/12/2026 (D85): without it a saved list can only grow, and the only action FR-03-26 (Should) offers for a withdrawn book is its removal. A workaround exists (the reader can ignore old entries), so it is not Must. |
| [FR-02-22](w1-function-list.md#fr-02-22) | Post a review under the reader's name or anonymously | Should | R3 Could | Attractive | Could | Lowered on 06/12/2026 (D111) to bring Must + Should back within the 360 p-h team capacity (D43). Readers can still post a review under their card name (FR-02-01); posting anonymously is a convenience nobody would miss in the first month. |
| [FR-03-02](w1-function-list.md#fr-03-02) | Add a history entry when an online book is opened from this platform | Should | R3 Could | Attractive | Could | Lowered on 06/12/2026 (D111) for the same capacity reason. The reading history still fills from borrowed physical books (FR-03-03); the online book itself is read on the existing OPAC, outside this platform. |
| [FR-03-04](w1-function-list.md#fr-03-04) | Mark reading status and progress | Should | R3 Could | Attractive | Could | Lowered on 06/12/2026 (D111) for the same capacity reason. Readers still see what they opened and borrowed (FR-03-01, FR-03-03) and still set preferences (FR-03-05); marking status and progress by hand is a convenience nobody would miss in the first month. |

## All L2 functions

| Feature | FR | Name | Initial priority | Effective priority |
|---|---|---|---|---|
| F-01 | [FR-01-01](w1-function-list.md#fr-01-01) | View book shelf location | Must | Must |
| F-01 | [FR-01-02](w1-function-list.md#fr-01-02) | Browse the digital library map | Must | Must |
| F-01 | [FR-01-03](w1-function-list.md#fr-01-03) | Show a book's room on the map | Should | **Could** |
| F-01 | [FR-01-04](w1-function-list.md#fr-01-04) | Prepare the digital floor plan | Must | Must |
| F-01 | [FR-01-05](w1-function-list.md#fr-01-05) | Check room codes against the internal system | Should | Should |
| F-01 | [FR-01-06](w1-function-list.md#fr-01-06) | Show that an online-only book has no shelf location | Must | Must |
| F-01 | [FR-01-07](w1-function-list.md#fr-01-07) | Handle a missing or inconsistent shelf location | Must | Must |
| F-01 | [FR-01-09](w1-function-list.md#fr-01-09) | Handle a room not found on the floor plan | Could | Could |
| F-01 | [FR-01-10](w1-function-list.md#fr-01-10) | Handle an unavailable floor plan | Must | Must |
| F-01 | [FR-01-11](w1-function-list.md#fr-01-11) | Select a reading room on the map | Must | Must |
| F-02 | [FR-02-01](w1-function-list.md#fr-02-01) | Write a book review | Must | Must |
| F-02 | [FR-02-02](w1-function-list.md#fr-02-02) | View book reviews | Must | Must |
| F-02 | [FR-02-03](w1-function-list.md#fr-02-03) | Edit own review | Could | Could |
| F-02 | [FR-02-04](w1-function-list.md#fr-02-04) | Delete own review | Could | Could |
| F-02 | [FR-02-05](w1-function-list.md#fr-02-05) | Open book information and reviews via QR code | Must | Must |
| F-02 | [FR-02-06](w1-function-list.md#fr-02-06) | Count QR code scans | Should | **Could** |
| F-02 | [FR-02-07](w1-function-list.md#fr-02-07) | Generate QR codes for new physical books | Must | Must |
| F-02 | [FR-02-08](w1-function-list.md#fr-02-08) | Print QR code labels | Must | Must |
| F-02 | [FR-02-09](w1-function-list.md#fr-02-09) | Report a review that breaks the rules | Could | Could |
| F-02 | [FR-02-10](w1-function-list.md#fr-02-10) | Review and remove reported reviews | Could | Could |
| F-02 | [FR-02-11](w1-function-list.md#fr-02-11) | Reject invalid review actions | Must | Must |
| F-02 | [FR-02-12](w1-function-list.md#fr-02-12) | Confirm review changes | Must | Must |
| F-02 | [FR-02-13](w1-function-list.md#fr-02-13) | Hide removed reviews from the list | Must | Must |
| F-02 | [FR-02-14](w1-function-list.md#fr-02-14) | View the reported-reviews list | Could | Could |
| F-02 | [FR-02-15](w1-function-list.md#fr-02-15) | End a review request with nothing to show | Must | Must |
| F-02 | [FR-02-16](w1-function-list.md#fr-02-16) | Handle a QR code linked to no book | Must | Must |
| F-02 | [FR-02-17](w1-function-list.md#fr-02-17) | Require at least one book for label printing | Must | Must |
| F-02 | [FR-02-18](w1-function-list.md#fr-02-18) | Leave books without a QR code out of the label sheet | Must | Must |
| F-02 | [FR-02-19](w1-function-list.md#fr-02-19) | Show an empty reported-reviews list | Could | Could |
| F-02 | [FR-02-20](w1-function-list.md#fr-02-20) | Dismiss a report on a review that follows the rules | Could | Could |
| F-02 | [FR-02-21](w1-function-list.md#fr-02-21) | Reject a duplicate report | Could | Could |
| F-02 | [FR-02-22](w1-function-list.md#fr-02-22) | Post a review under the reader's name or anonymously | Should | **Could** |
| F-02 | [FR-02-23](w1-function-list.md#fr-02-23) | List physical books awaiting a QR label | Must | Must |
| F-02 | [FR-02-24](w1-function-list.md#fr-02-24) | Reject a report on the reader's own review | Could | Could |
| F-02 | [FR-02-25](w1-function-list.md#fr-02-25) | Reprint QR labels for labelled books | Should | Should |
| F-03 | [FR-03-01](w1-function-list.md#fr-03-01) | View reading history | Should | Should |
| F-03 | [FR-03-02](w1-function-list.md#fr-03-02) | Add a history entry when an online book is opened from this platform | Should | **Could** |
| F-03 | [FR-03-03](w1-function-list.md#fr-03-03) | Add history entries from borrowed physical books | Should | Should |
| F-03 | [FR-03-04](w1-function-list.md#fr-03-04) | Mark reading status and progress | Should | **Could** |
| F-03 | [FR-03-05](w1-function-list.md#fr-03-05) | Set reading preferences | Could | Could |
| F-03 | [FR-03-06](w1-function-list.md#fr-03-06) | Save a physical book to a personal list | Should | Should |
| F-03 | [FR-03-07](w1-function-list.md#fr-03-07) | View saved books with shelf locations | Should | Should |
| F-03 | [FR-03-08](w1-function-list.md#fr-03-08) | Remove a saved book | Could | **Should** |
| F-03 | [FR-03-09](w1-function-list.md#fr-03-09) | Search books by chatting with the AI chatbot | Could | Could |
| F-03 | [FR-03-10](w1-function-list.md#fr-03-10) | Save chatbot conversations per reader | Could | Could |
| F-03 | [FR-03-11](w1-function-list.md#fr-03-11) | Recommend books automatically | Could | Could |
| F-03 | [FR-03-12](w1-function-list.md#fr-03-12) | Filter books by access format | Should | Should |
| F-03 | [FR-03-13](w1-function-list.md#fr-03-13) | Log anonymous online-book reads | Could | Could |
| F-03 | [FR-03-14](w1-function-list.md#fr-03-14) | View access formats of a book | Should | **Won't** |
| F-03 | [FR-03-15](w1-function-list.md#fr-03-15) | Download the PDF of an online book | Must | **Won't** |
| F-03 | [FR-03-16](w1-function-list.md#fr-03-16) | Reply when the chatbot finds no books | Could | Could |
| F-03 | [FR-03-17](w1-function-list.md#fr-03-17) | Handle an unavailable AI service | Could | Could |
| F-03 | [FR-03-18](w1-function-list.md#fr-03-18) | Prompt sign-in before chatting | Could | Could |
| F-03 | [FR-03-19](w1-function-list.md#fr-03-19) | Recommend popular books when there is no reader data | Could | Could |
| F-03 | [FR-03-20](w1-function-list.md#fr-03-20) | Top up short recommendation lists | Could | Could |
| F-03 | [FR-03-21](w1-function-list.md#fr-03-21) | Prompt sign-in for recommendations | Could | Could |
| F-03 | [FR-03-22](w1-function-list.md#fr-03-22) | Reject invalid reading history or preference updates | Should | Should |
| F-03 | [FR-03-23](w1-function-list.md#fr-03-23) | Show no results for an access-format filter | Should | Should |
| F-03 | [FR-03-24](w1-function-list.md#fr-03-24) | Reject saving a book twice | Should | Should |
| F-03 | [FR-03-25](w1-function-list.md#fr-03-25) | Show an empty saved books list | Should | Should |
| F-03 | [FR-03-26](w1-function-list.md#fr-03-26) | Show a saved book that is no longer in the catalogue | Should | Should |
| F-04 | [FR-04-01](w1-function-list.md#fr-04-01) | Sign in with library card and email OTP | Must | Must |
| F-04 | [FR-04-02](w1-function-list.md#fr-04-02) | Register or sign in with email OTP | Must | **Won't** |
| F-04 | [FR-04-03](w1-function-list.md#fr-04-03) | Sign in with Google | Could | **Won't** |
| F-04 | [FR-04-04](w1-function-list.md#fr-04-04) | Send and verify email OTP | Must | Must |
| F-04 | [FR-04-05](w1-function-list.md#fr-04-05) | Link an online account to a library card | Could | **Won't** |
| F-04 | [FR-04-06](w1-function-list.md#fr-04-06) | Reject linking when both profiles hold data | Could | **Won't** |
| F-04 | [FR-04-07](w1-function-list.md#fr-04-07) | Sign in On-site Staff with internal library account | Must | Must |
| F-04 | [FR-04-08](w1-function-list.md#fr-04-08) | Enforce sign-in and staff access control | Must | Must |
| F-04 | [FR-04-09](w1-function-list.md#fr-04-09) | Sync catalogue, shelf placement and library layout | Must | Must |
| F-04 | [FR-04-10](w1-function-list.md#fr-04-10) | Sync loan records | Must | Must |
| F-04 | [FR-04-11](w1-function-list.md#fr-04-11) | Handle sync failures | Should | Should |
| F-04 | [FR-04-12](w1-function-list.md#fr-04-12) | Keep an audit log | Must | Must |
| F-04 | [FR-04-13](w1-function-list.md#fr-04-13) | Deploy automatically | Must | Must |
| F-04 | [FR-04-14](w1-function-list.md#fr-04-14) | Run automated tests on every change | Should | **Must** |
| F-04 | [FR-04-15](w1-function-list.md#fr-04-15) | Monitor errors and availability | Should | **Won't** |
| F-04 | [FR-04-16](w1-function-list.md#fr-04-16) | Handle a failed OTP email | Must | Must |
| F-04 | [FR-04-17](w1-function-list.md#fr-04-17) | Limit incorrect OTP attempts | Must | Must |
| F-04 | [FR-04-18](w1-function-list.md#fr-04-18) | Reject invalid staff sign-in | Must | Must |
| F-04 | [FR-04-19](w1-function-list.md#fr-04-19) | Show the remaining OTP attempts | Should | Should |
| F-04 | [FR-04-20](w1-function-list.md#fr-04-20) | Handle a network or loading error | Must | Must |
| F-04 | [FR-04-21](w1-function-list.md#fr-04-21) | Sign out of the staff page | Should | Should |
| F-04 | [FR-04-22](w1-function-list.md#fr-04-22) | Reject sign-in with a card that cannot be used | Must | Must |
| F-04 | [FR-04-23](w1-function-list.md#fr-04-23) | End the staff session when the staff role is withdrawn | Must | Must |
