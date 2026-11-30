# Tasks: Timeline Current Day Highlighting in Dark Mode

**Input**: Design documents from `/specs/034-timeline-today-dark-mode-highlight/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`
**Status**: Ready for implementation

## Format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

---

## Phase 1: Implementation

**Goal**: Restore and enhance current day highlighting on the timeline view in dark mode.

**Independent Test**: Enable dark mode. Open `/admin/timeline` $\rightarrow$ verify today's column header displays with green text and emerald background. Switch to light mode $\rightarrow$ verify today's header retains soft green highlighting.

### Implementation

- [x] T001 [P] [US1] Update `src/client/pages/AdminTimelinePage.tsx` to add `className={`timeline-day-header ${isToday ? 'today' : ''} ${isHighlighted ? 'highlighted' : ''} ${isWeekend ? 'weekend' : ''}`}` to timeline day `<th>` elements and remove inline color/background styles
- [x] T002 [US1] Update `src/client/styles/main.css` to add `.timeline-day-header.today` styling with emerald background and bright green text (`#4ade80` on `#064e3b`) in dark mode, and soft green (`#14532d` on `#bbf7d0`) in light mode

**Checkpoint**: Phase 1 complete - today's column header is highlighted in green across both light and dark themes.

---

## Phase 2: Polish & Validation

**Purpose**: End-to-end verification and regression prevention

- [x] T003 [P] Execute quickstart validation scenarios from `specs/034-timeline-today-dark-mode-highlight/quickstart.md`
- [x] T004 Run full automated test suite (`npm test`) and production build check (`npm run build`)
