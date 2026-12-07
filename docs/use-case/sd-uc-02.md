# Sequence Diagram: SD-UC-02 Browse interactive digital library map

| Field | Value |
|---|---|
| SD ID | SD-UC-02 |
| Use case | UC-02 Browse interactive digital library map |
| Feature | F-01 Book Location & Library Map |
| Primary actor | Reader |
| Participants | Reader · Web App · Backend · Book database |
| Trigger | The reader asks for the digital library map, from the menu or from a book's shelf location (UC-01) |
| Preconditions | No sign-in is needed (W0 Table 1). The digital floor plan exists and its room codes match the Library Internal System (FR-01-04). Floors and rooms have been synced (FR-04-09). |
| FRs covered | FR-01-02, FR-01-03, FR-01-09, FR-01-10, FR-01-11 (FR-01-04 is a precondition, not a step) |
| Activity diagram | [AD-UC-02](../activity/ad-uc-02.md) |
| Version / status | v2.2 · Reviewed |

## 1. Diagram

Blue sections are choices of the actor, grey sections run automatically, and `alt` / `opt` are system
conditions. Reading rules: [use-case-diagram.md#5-sequence-diagrams](use-case-diagram.md#52-drawing-rules).

```mermaid
---
config:
  sequence:
    actorMargin: 110
---
sequenceDiagram
  autonumber
  actor R as Reader
  participant W as Web App<br/>(User Interface)
  participant B as Backend<br/>(API)
  participant BDB as Book database<br/>(floors and rooms,<br/>synced daily - FR-04-09)
  Note over R,BDB: No sign-in required. The digital floor plan with its room codes was prepared beforehand by the project team (FR-01-04, precondition).
  R->>W: Request the digital library map (FR-01-02)
  W->>B: Get floors, rooms and the floor plan (FR-01-02)
  B->>BDB: Read the synced floors and rooms (FR-01-02)
  BDB-->>B: Return floors and rooms (FR-01-02)
  B->>B: Load the floor plan drawing (FR-01-02)
  alt Floor plan unavailable or unreadable
    B-->>W: Return that the map is unavailable (FR-01-10)
    W-->>R: Display map unavailable, keeping shelf details already shown (FR-01-10)
  else Map opened for a book's room, room found
    B-->>W: Return the map with the book's room (FR-01-03)
    W-->>R: Display the map with the book's room highlighted (FR-01-03)
  else Map opened for a book's room, room not on the plan
    B-->>W: Return the map and that the room is not on the plan (FR-01-09)
    W-->>R: Display the map and that the room cannot be identified (FR-01-09)
  else Map opened on its own
    B-->>W: Return the map with floors and rooms (FR-01-02)
    W-->>R: Display the available floors and reading rooms (FR-01-02)
  end
  rect rgba(120, 160, 220, 0.12)
    Note over R,B: Reader's choice, repeatable when a map is shown: view another floor (AD-UC-02 d4)
    R->>W: Request to view another floor (FR-01-02)
    W->>B: Get the selected floor (FR-01-02)
    B->>B: Load the selected floor's plan (FR-01-02)
    alt Selected floor's plan available
      B-->>W: Return the floor's map and rooms (FR-01-02)
      W-->>R: Display the floor's map and reading rooms (FR-01-02)
    else Plan unavailable or unreadable
      B-->>W: Return that the map is unavailable (FR-01-10)
      W-->>R: Display map unavailable for that floor, with no floor plan and no room to select (FR-01-10)
      Note over R,B: The reader may only view another floor or go back (AD-UC-02 d6)
    end
  end
  rect rgba(120, 160, 220, 0.12)
    Note over R,B: Reader's choice, repeatable, only while a floor plan is shown: select a room (AD-UC-02 d4)
    R->>W: Select a reading room on the map (FR-01-11)
    W-->>R: Highlight the room and show its name, code and floor (FR-01-11)
  end
```

## 2. Changes from the original diagram

- Split from the combined UC-01 + UC-02 image.
- Added switching floors, selecting a room (FR-01-11) and the map errors of AD-UC-02.
- FR-01-04 now has its own step, because each message carries one FR.
- v2.1 (06/12/2026): FR-01-04 (prepare the digital floor plan) is no longer drawn as a step. It is a one-off asset
  built by the project team before release (W1 FR-01-04, W0 Table 4 note), so it stays a precondition, as in
  AD-UC-02; the load step now cites FR-01-02, like `s1` in AD-UC-02. This replaces the earlier note that FR-01-04
  has its own step.
- v2.2 (07/12/2026): a floor whose plan cannot be read shows no floor plan, so no room can be selected; the reader
  views another floor or goes back, as `d6` in AD-UC-02 v1.2. Selecting a room is offered only while a floor plan
  is shown.
