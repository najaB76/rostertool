# Feature Specification: Timeline Current Day Highlighting in Dark Mode

**Feature Branch**: `034-timeline-today-dark-mode-highlight`

**Created**: 2026-10-27

**Status**: Draft

**Input**: User feedback from `feedback.txt`:
"DEFECT: On the timeline view, the current day is highlighed in green text in light mode, but it isn't hightlighted in dark mode."

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Timeline Current Day Visual Highlighting in Dark Mode (Priority: P1)

As a hostel coordinator viewing `/admin/timeline` with dark mode enabled, I want the column header for the current calendar day ("Today") to be clearly highlighted with vibrant green styling, so that I can immediately identify today's position on the timeline without visual degradation.

**Why this priority**: Coordinators track check-ins, check-outs, and shifts relative to the current date. When dark mode generic `th` overrides strip the green text and background, coordinators cannot distinguish today from other weekdays.

**Independent Test**:
- Open `/admin/timeline` with dark mode enabled.
- Locate the column header corresponding to today's date.
- Verify today's column header is prominently highlighted:
  - Deep emerald surface (`#064e3b`)
  - Bright high-contrast green text (`#4ade80`)
  - Distinctive green top accent border (`#22c55e`)
- Toggle to light mode:
  - Verify today's column header remains highlighted with light green surface (`#bbf7d0`), dark green text (`#14532d`), and green border.
- Click today's header or any other header $\rightarrow$ verify custom selection highlight (`#2563eb` blue) continues to work smoothly.

**Acceptance Scenarios**:
1. **Given** dark mode on `/admin/timeline`, **When** today's column header is rendered, **Then** it displays high-contrast green styling (`#064e3b` bg, `#4ade80` text) clearly distinguishing it from surrounding day columns.
2. **Given** light mode on `/admin/timeline`, **When** today's column header is rendered, **Then** it retains its green highlighting.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `AdminTimelinePage.tsx` MUST apply dedicated CSS class `.timeline-day-header.today` to the day column header matching the current calendar date (`day.date === todayIso`).
- **FR-002**: `main.css` MUST define styles for `.timeline-day-header.today`:
  - In light mode: `#bbf7d0` background, `#14532d` text, `#16a34a` top accent border.
  - In dark mode: `#064e3b` background, `#4ade80` text, `#22c55e` top accent border.
- **FR-003**: In `main.css`, generic dark table header rules (`.timeline-table th`) MUST NOT overwrite the text or background colors of `.timeline-day-header.today`.
- **FR-004**: Text contrast for today's column header MUST meet or exceed WCAG AA standards (4.5:1) in both light and dark themes.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Today's column header on `/admin/timeline` is visually distinguishable with contrast ratio $\ge 4.5:1$ in both light and dark modes.
- **SC-002**: 100% of day column headers render without color degradation or loss of green highlighting when toggling between themes.
