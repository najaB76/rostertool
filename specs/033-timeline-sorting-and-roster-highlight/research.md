# Research & Technical Decisions: Timeline Sorting, Weekly Roster Today Highlighting, and Departure Refresh

**Feature**: `033-timeline-sorting-and-roster-highlight`
**Date**: 2026-10-27
**Status**: Completed

## 1. Timeline Multi-Option Volunteer Sorting

- **Options**:
  - `dates` (default):
    - **In da house** (Active): Sort by `departureDate` ascending (earliest departure first; open-ended stays at the bottom). This immediately highlights turnover and upcoming checkout dates.
    - **Confirmed** (Accepted): Sort by `arrivalDate` ascending (earliest arrival first). This highlights upcoming arrivals and staffing intake.
    - **Applied**: Sort by `arrivalDate` ascending or application date.
    - **Departed**: Sort by `departureDate` descending (most recently departed at the top).
  - `name`: Sort alphabetically by `(a.preferredName || a.fullName).localeCompare(b.preferredName || b.fullName)`.
  - `country`: Sort alphabetically by nationality code/name (`a.nationality.localeCompare(b.nationality)`).
- **Control UI**:
  - Placed in the timeline navigation/controls toolbar alongside week shift buttons.
  - Fully styled using `.form-label` and `.form-select` without inline style hacks.

## 2. Weekly Roster Today Column Header Highlight

- **Detection**:
  - Determine `todayIso = new Date().toISOString().split('T')[0]`.
  - Check each day in `RosterGrid.tsx`: `isToday = day.date === todayIso`.
- **Presentation**:
  - Apply class `.roster-day-header.today`.
  - In `main.css`:
    - Distinct primary blue surface (`#2563eb` light / `#1d4ed8` dark) with a subtle outline ring.
    - High-contrast white typography for day name and light blue for the date.
    - Renders an explicit "Today" tag/badge for instant operational recognition.

## 3. Timeline Refresh and "Departed" Status Fix

- **Root Causes**:
  1. In `src/server/routes/admin-timeline.ts`, line 162 checked:
     `effectiveStatus = (stay.departureDate && stay.departureDate < todayIso && stay.departureDate <= timelineEnd) ? 'Departed' : 'Active';`
     When a volunteer checked out on the current day (`stay.departureDate === todayIso`), `stay.departureDate < todayIso` evaluated to false, causing the server to return `effectiveStatus: 'Active'`!
  2. In `AdminTimelinePage.tsx`, `inHouse` filter grouped volunteers where `p.currentStatus === 'Active' || p.status === 'Active'`. Because `p.status` was calculated as `'Active'`, the volunteer remained in the "In da house" section with an "In da house" status button even after being departed.
  3. `fetchTimeline()` was not properly awaited and re-triggered with updated state.
- **Fixes**:
  1. In `admin-timeline.ts`, if `v.status === 'Departed'`, set `effectiveStatus = (stay.departureDate && stay.departureDate <= todayIso) ? 'Departed' : 'Departed'`. A volunteer with `status === 'Departed'` who has checked out is always `Departed`.
  2. In `AdminTimelinePage.tsx`, strictly separate groups:
     - `inHouse`: `p.currentStatus === 'Active' && p.status !== 'Departed'`
     - `departed`: `p.currentStatus === 'Departed' || p.status === 'Departed'`
  3. Ensure `handleConfirmDepart` properly awaits `fetchTimeline()` so the UI reflects the change immediately.
