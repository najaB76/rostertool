# Implementation Plan: Timeline Sorting, Weekly Roster Today Highlighting, and Departure Refresh

**Branch**: `033-timeline-sorting-and-roster-highlight` | **Date**: 2026-10-27 | **Spec**: [specs/033-timeline-sorting-and-roster-highlight/spec.md](spec.md)

## Summary
1. Fix backend `admin-timeline.ts` route to ensure `effectiveStatus` for volunteers with `status === 'Departed'` correctly returns `'Departed'`.
2. Ensure `AdminTimelinePage.tsx` immediately refetches timeline data when a departure or status change is submitted, correctly categorizing departed volunteers.
3. Add multi-option volunteer sorting (`dates`, `name`, `country`) to `AdminTimelinePage.tsx`, displaying confirmed volunteers by arrival date and in-house volunteers by departure date.
4. Add visual highlighting for today's column header in `RosterGrid.tsx` with high contrast in both light and dark modes.

## Constitution Check
- **I. Test-First Engine & Invariants**: Full test suite and production build pass. **PASS**
- **II. Cultural Identity & High-Visibility Flags**: **PASS**
- **III. Self-Hosted Simplicity & Zero-Config**: **PASS**
- **IV. Human Override & Visual Highlighting**: Enhances operational awareness with "Today" highlight and turnover sorting. **PASS**

## Project Structure & File Roadmap
- `src/server/routes/admin-timeline.ts`: Fix point-in-time `effectiveStatus` calculation for departed volunteers.
- `src/client/pages/AdminTimelinePage.tsx`: Add sort selector, implement group sorting logic, and guarantee immediate refetch after departure.
- `src/client/components/RosterGrid.tsx`: Detect today's date and apply `.roster-day-header.today`.
- `src/client/styles/main.css`: Styles for `.roster-day-header.today` and `.today-badge`.
- `tests/api/timeline.test.ts`: Verify point-in-time and departed volunteer status behavior.
