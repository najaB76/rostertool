# Tasks: Timeline Sorting, Weekly Roster Today Highlighting, and Departure Refresh

**Input**: Design documents from `/specs/033-timeline-sorting-and-roster-highlight/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`
**Status**: Ready for implementation

## Format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

---

## Phase 1: User Story 3 - Timeline Departure Status & Immediate Refresh (Priority: P1)

**Goal**: Fix point-in-time status calculation in `admin-timeline.ts` and ensure the timeline immediately refreshes and displays checked-out volunteers as "Departed".

**Independent Test**: On `/admin/timeline`, depart an active in-house volunteer via `DepartureModal` $\rightarrow$ verify timeline immediately updates, moving the volunteer to the Departed section with a "Departed" badge.

### Implementation for User Story 3

- [x] T001 [P] [US3] Fix `effectiveStatus` calculation in `src/server/routes/admin-timeline.ts` so volunteers with `status === 'Departed'` correctly reflect `Departed` when departed on or before the current day
- [x] T002 [US3] Update `src/client/pages/AdminTimelinePage.tsx` to ensure `inHouse` and `departed` lists strictly partition departed volunteers and `handleConfirmDepart` properly awaits `fetchTimeline()`

**Checkpoint**: User Story 3 complete - departing a volunteer immediately moves them to Departed without manual refresh.

---

## Phase 2: User Story 1 - Multi-Option Volunteer Sorting on Timeline (Priority: P1)

**Goal**: Add sorting options (`dates`, `name`, `country`) to the timeline view with in-house sorting by departure date and confirmed sorting by arrival date.

**Independent Test**: On `/admin/timeline`, select "Dates" $\rightarrow$ verify in-house volunteers sort with earliest departure date first, and confirmed volunteers sort with earliest arrival date first. Select "Name" $\rightarrow$ verify alphabetical name sort. Select "Country" $\rightarrow$ verify nationality sort.

### Implementation for User Story 1

- [x] T003 [P] [US1] Add `sortOption` state (`dates` | `name` | `country`) and dropdown control to `src/client/pages/AdminTimelinePage.tsx`
- [x] T004 [US1] Implement section sorting comparator in `src/client/pages/AdminTimelinePage.tsx` so In-House volunteers sort by departure date (ascending) and Confirmed volunteers sort by arrival date (ascending) under the `dates` option, or alphabetically by name or country

**Checkpoint**: User Story 1 complete - timeline volunteers can be sorted by turnover dates, name, or country.

---

## Phase 3: User Story 2 - Weekly Roster Today Column Header Highlight (Priority: P1)

**Goal**: Apply visual highlighting to the column header of the current day on the weekly roster view.

**Independent Test**: Open `/admin/roster` $\rightarrow$ verify today's column header has a distinct blue surface, "Today" badge, and crisp typography in both light and dark themes.

### Implementation for User Story 2

- [x] T005 [P] [US2] Update `src/client/components/RosterGrid.tsx` to detect today's date and apply `.roster-day-header.today` with a "Today" indicator
- [x] T006 [US2] Add styling in `src/client/styles/main.css` for `.roster-day-header.today` and `.today-badge` ensuring high contrast in both light and dark modes

**Checkpoint**: User Story 2 complete - today's column is highlighted at a glance on the weekly roster.

---

## Phase 4: Polish & Validation

**Purpose**: End-to-end verification and regression prevention

- [x] T007 [P] Execute quickstart validation scenarios from `specs/033-timeline-sorting-and-roster-highlight/quickstart.md`
- [x] T008 Run full automated test suite (`npm test`) and production build check (`npm run build`)
