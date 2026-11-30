# Feature Specification: Timeline Sorting, Weekly Roster Today Highlighting, and Departure Refresh

**Feature Branch**: `033-timeline-sorting-and-roster-highlight`

**Created**: 2026-10-27

**Status**: Draft

**Input**: User feedback:
1. IMPROVEMENT: On the timeline view there is a requirement to have an option to sort the volunteers by: Name, country, or dates. The date option should display confirmed volunteers in order of arrival date and in-house volunteers in order of departure date. This is to make it easier to visually identify gaps and turnover.
2. IMPROVEMENT: On the weekly roster view can we apply visual highlighting to the column header of the current day. This is to make it easier for management to identify who is working at a glance.
3. DEFECT: On the timeline view, changing the state from 'In da house' to 'Departed' does not trigger a refresh/update of the timeline so they continue to display as 'In da house' despite the status updating. This results in the timeline displaying an incorrect status for volunteers and violates the requirement in the spec to update the timeline on status change.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Timeline Multi-Option Volunteer Sorting (Priority: P1)

As a hostel coordinator viewing `/admin/timeline`, I want a sorting control that allows me to sort volunteers by Name, Country, or Dates, where the Dates option sorts confirmed volunteers by arrival date and in-house volunteers by departure date, so that I can easily spot turnover, upcoming vacancies, and staffing gaps.

**Why this priority**: Coordinators need different analytical angles when planning bed allocation: scanning by name for person lookup, by nationality for cultural balance, and by turnover dates for room management.

**Independent Test**:
- Open `/admin/timeline`.
- Locate the sort control in the timeline controls bar (options: "Dates (Turnover)", "Name", "Country").
- Select "Name": verify volunteers in each status section are sorted alphabetically by preferred/full name.
- Select "Country": verify volunteers are sorted by nationality country code.
- Select "Dates":
  - In the "In da house" section: verify volunteers are ordered by departure date (earliest departure first).
  - In the "Confirmed" section: verify volunteers are ordered by arrival date (earliest arrival first).
- Toggle between dark and light modes $\rightarrow$ verify sorting control and options maintain high visual contrast.

**Acceptance Scenarios**:
1. **Given** the timeline view, **When** "Name" sort is selected, **Then** volunteers in each section are ordered alphabetically.
2. **Given** the timeline view, **When** "Country" sort is selected, **Then** volunteers are ordered by country code.
3. **Given** the timeline view, **When** "Dates" sort is selected, **Then** In-House volunteers sort by departure date (ascending) and Confirmed volunteers sort by arrival date (ascending).

---

### User Story 2 - Weekly Roster Today Column Header Visual Highlighting (Priority: P1)

As a manager viewing the Weekly Roster on `/admin/roster`, I want the column header for the current day ("Today") to have distinctive visual highlighting, so that I can immediately identify who is scheduled to work today at a glance.

**Why this priority**: Operational hostel managers check the weekly roster multiple times a day to verify current shift coverage. Highlighting today's column eliminates cognitive load in scanning dates.

**Independent Test**:
- Open `/admin/roster` during any week that contains the current date.
- Inspect the 7 day column headers:
  - Verify today's column header displays a vibrant accent highlight (e.g. primary blue background or prominent border and "Today" indicator).
  - Verify other days retain normal secondary header styling.
- Toggle between light and dark modes $\rightarrow$ verify the "Today" header contrast satisfies WCAG AA standards in both modes.

**Acceptance Scenarios**:
1. **Given** `/admin/roster` displaying the current week, **When** rendered, **Then** today's day column header displays distinct visual highlighting compared to other days.
2. **Given** dark mode is active, **When** viewing the highlighted today header, **Then** text contrast meets or exceeds 4.5:1.

---

### User Story 3 - Immediate Timeline Refresh on Volunteer Departure & Status Updates (Priority: P1)

As a coordinator completing a volunteer departure on `/admin/timeline`, I want the timeline to immediately refetch and update when I confirm a departure, so that the volunteer's status badge switches from "In da house" to "Departed" and their row reflects their updated state without requiring a manual page refresh.

**Why this priority**: When a volunteer checks out, leaving them displayed as "In da house" creates operational confusion, misinforms team members about bed vacancies, and directly violates specifications.

**Independent Test**:
- Open `/admin/timeline`.
- Locate an active volunteer ("In da house").
- Click their status dropdown button $\rightarrow$ click "🚪 Depart (Checkout)...".
- In `DepartureModal`, enter an exit rating and notes $\rightarrow$ click "Confirm Departure".
- Verify `DepartureModal` closes.
- Verify the timeline automatically updates immediately: the volunteer now displays with "Departed" status and moved to the Departed section, with bed vacancy updated.

**Acceptance Scenarios**:
1. **Given** `/admin/timeline`, **When** an in-house volunteer departure is submitted via `DepartureModal`, **Then** the timeline immediately refetches data and reflects the "Departed" status.
2. **Given** any status change action on the timeline (e.g. Mark Arrived, Cancel, Revert), **When** performed, **Then** the timeline updates immediately.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `AdminTimelinePage.tsx` MUST provide a sort dropdown selector with options: `dates` (default: Turnover / Dates), `name` (Alphabetical Name), and `country` (Nationality Country).
- **FR-002**: When sorting by `dates`:
  - Active ("In da house") volunteers MUST be ordered by `departureDate` ascending (earliest departure first, open-ended stays last).
  - Accepted ("Confirmed") volunteers MUST be ordered by `arrivalDate` ascending (earliest arrival first).
- **FR-003**: `RosterGrid.tsx` MUST identify if a column matches the current date (`new Date().toISOString().split('T')[0]`) and apply a prominent `.roster-day-header.today` highlight class.
- **FR-004**: In `AdminTimelinePage.tsx`, `DepartureModal` MUST receive an `onSuccess` or `onDepartureComplete` callback that immediately triggers `fetchTimeline()` upon departure completion.
- **FR-005**: All timeline status action handlers (`handleStatusChange`, `handleMarkArrived`, `handleCancel`) MUST trigger a refetch of timeline data to ensure visual consistency.
- **FR-006**: Visual contrast for `.roster-day-header.today` and the sort selector MUST meet WCAG AA standards in both light and dark themes.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Sorting by `dates`, `name`, or `country` updates the visual row order in $< 50\text{ms}$.
- **SC-002**: 100% of weekly roster views containing the current day display visual highlighting on today's column header.
- **SC-003**: 0 manual browser refreshes needed to observe updated status on `/admin/timeline` following a departure or status change.
