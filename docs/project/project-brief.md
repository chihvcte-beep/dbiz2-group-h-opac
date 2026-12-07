# Project brief: Group H Library Core System - OPAC

Lessons 1 and 2 (kick-off, project management, handover from the client). Every later document refers back to the
names fixed here.

| Field | Value |
|---|---|
| Product | Group H Library Core System, an add-on to the National Library of Vietnam's existing OPAC catalogue system ([opac.nlv.gov.vn](https://opac.nlv.gov.vn)) |
| Client | National Library of Vietnam (Thư viện Quốc gia Việt Nam / NLV), under the Ministry of Culture, Sports and Tourism |
| Client contact | Fanpage "Thư viện Quốc gia Việt Nam - National Library of Vietnam" |
| Team | Group H (six members: Chi, Triệu, Linh, Hà, Hoa, Nhi) |
| Course | DBIZ2 Digital Business Project II, followed by DBIZ3 (build) |

## Problem

The problems addressed by this project belong entirely to **Readers** using the National Library of Vietnam and its online public catalogue (OPAC). While the existing OPAC allows readers to search bibliographic records, it leaves critical gaps across the physical and digital reader journey:
- **Book Location & Spatial Navigation (Vị trí sách & Bản đồ thư viện):**
  - Finding a catalogue record does not complete the physical visit: the current OPAC only provides generic call numbers and room names without exact shelf coordinates (floor, room, and shelf row).
  - In a massive national library with multiple reading rooms across floors, readers waste substantial time wandering between stacks or asking librarians for directions. Without an interactive digital floor map, room and shelf codes provide little spatial reference.
- **Peer Book Reviews (Đánh giá & chia sẻ trải nghiệm sách):**
  - Catalogue descriptions alone do not provide other readers' authentic reading experiences. Readers have no way to read or contribute peer text reviews on the catalogue, leaving them without qualitative peer guidance before deciding to borrow or read a book.
  - Readers also lack a dedicated, safe channel to manage their own contributions (posting anonymously, editing, or deleting reviews) and to report inappropriate content (offensive language, advertising, or personal data).
- **Physical Book QR Interaction (Tương tác nhanh qua mã QR trên sách):**
  - Readers browsing or holding a physical book in the reading rooms cannot quickly access its digital record, community reviews, or bookmark it on their mobile devices without having to manually re-type long titles, authors, or ISBNs into search fields.
- **Discovery, Reading History & Recommendation (Khám phá sách, Lịch sử đọc & Gợi ý cá nhân hóa):**
  - *Format Filtering:* Readers cannot quickly narrow down searches by access format (online digital books, physical shelf books, or both) to suit their immediate reading context.
  - *Reading History & Saved List:* Readers cannot track their personal reading journey (marking reading status as Reading/Finished, logging progress percentage) across online and borrowed books. Furthermore, readers planning a visit have no way to maintain a persistent saved-books list with exact shelf locations.
  - *Conversational AI & Personalised Recommendations:* Readers who have a general learning goal or topic in mind without knowing specific book titles must rely on rigid keyword queries. The current system offers no conversational AI search to understand open-ended requests, nor personalized recommendations tailored to a reader's preferences and borrowing history.

*(Note: On-site Staff do not have separate business problems driving this system. Staff operations—specifically batch-printing scannable QR label sheets and moderating reported reviews—are minimal supporting add-ons implemented solely to enable and sustain the reader-facing features above).*

## Goal of the project

The project delivers a lightweight add-on to the existing OPAC that directly resolves these reader issues:
- **Locate and Navigate:** Readers find the exact shelf coordinates of physical books and inspect interactive floor maps before or during their visit.
- **Review and Share:** Readers read and write community text reviews (with optional anonymous posting) and report policy-violating content.
- **Scan and Connect:** Readers scan physical QR codes directly on book labels to instantly open the book's information and review thread.
- **Discover and Personalise:** Readers filter books by access format (online / physical / both), maintain a personal reading history with manual progress tracking, save physical books with shelf locations to an organized list, and discover books via an AI chatbot and tailored recommendations.
- **Enable Operations:** On-site Staff access a minimal operational interface to batch-print 24-up A4 QR code label sheets (enabling reader QR scanning) and review reported text reviews (keeping reader discussions safe and constructive).
- **Non-disruptive Integration:** The system integrates as a lightweight add-on, performing automated one-way daily synchronization from the Library Internal System (catalogue, shelf placements and layout, and loan records) without modifying the internal master databases. Library card and staff accounts are checked live at sign-in and never copied.

Release 1 holds the Must and Should functions of [W4](../function-list/w4-priorities.md). The Could functions (among them the AI chatbot, the recommendations, the reading history, anonymous posting and editing or deleting one's own review) are fully designed and are built only if hours remain.

Stakeholder requirements are in [the CVCA](../context/cvca.md) and the agreed scope in [w0-scope.md](../function-list/w0-scope.md). No measured target has been set with the client; the benefit figures in [W6 cash flow](../function-list/w6-cash-flow.md) are team estimates, to be checked with the library after one semester of use.

## Team and roles

| Member | Role | Owns |
|---|---|---|
| Chi | Integrator and Project Manager | F-04 Platform, Access & Operations; repository integrity, merges, splitting the work, decision log, cross-document integration |
| Triệu | Feature Owner | F-03 Discovery, Reading History & Recommendation (UC-07, UC-08, UC-09; screens S-F03-02, S-F03-06, S-F03-07) |
| Linh | System Architecture | System architecture ([architecture.md](../architecture/architecture.md)), system requirements (SyR); UI conventions ([ui-conventions.md](../external-design/ui/ui-conventions.md), owner) |
| Hà | Feature Owner | F-04 Platform, Access & Operations (UC-10, UC-11, UC-13 staff part; screens S-F00-01 to S-F00-03, S-F04-01; CVCA stakeholder requirements) |
| Hoa | Feature Owner | F-02 Reviews & QR (UC-04, UC-05, UC-06, UC-13, UC-14; screens S-F02-01 to S-F02-04; Architecture Decision Records / ADRs) |
| Nhi | Feature Owner | F-01 Book Location & Library Map, plus F-03 format filter & saved list (UC-01, UC-02, UC-03, UC-12; screens S-F01-01, S-F01-02, S-F03-01, S-F03-03; Business Rules in [w0-scope.md](../function-list/w0-scope.md)) |

## Milestones in DBIZ2

| When | Milestone | What the client sees |
|---|---|---|
| After Lesson 4 | Senior Meeting 1: project scope confirmation | CVCA, Context Diagram, Use Case Diagram, Sequence Diagrams, System Architecture |
| After Lesson 6 | Midterm | Function List, cost and effort budgeting (W0 to W6) |
| After Lesson 8 | Senior Meeting 2: Final Package Review | Activity diagrams, usage flow, screen list, screen transitions, UI conventions, Wireframes and Screen Specs |

The whole documentation package is handed over to DBIZ3, where the team builds the product with AI coding agents.
