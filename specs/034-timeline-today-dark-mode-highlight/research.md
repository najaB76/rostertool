# Research & Technical Decisions: Timeline Current Day Highlighting in Dark Mode

**Feature**: `034-timeline-today-dark-mode-highlight`
**Date**: 2026-10-27
**Status**: Completed

## 1. Root Cause Analysis

- In `AdminTimelinePage.tsx`, today's column header relied on inline styles:
  `backgroundColor: isHighlighted ? '#bfdbfe' : isToday ? '#bbf7d0' : isWeekend ? '#e2e8f0' : '#f1f5f9'`
  `color: isHighlighted ? '#1e40af' : isToday ? '#14532d' : isWeekend ? '#334155' : '#0f172a'`
- In `main.css`, a generic dark mode rule for table headers:
  `html.dark .timeline-table th { background-color: #0f172a !important; color: #f8fafc !important; }`
  `html.dark .timeline-table thead tr th { background-color: #0f172a !important; }`
- Because of `color: #f8fafc !important` and `background-color: #0f172a !important`, the green color `#14532d` and `#bbf7d0` background were wiped out in dark mode, turning the current day header into an unhighlighted dark slate header with white text.

## 2. Technical Solution

- Assign semantic classes:
  `<th className={`timeline-day-header ${isToday ? 'today' : ''} ${isHighlighted ? 'highlighted' : ''} ${isWeekend ? 'weekend' : ''}`}>`
- Remove inline `backgroundColor` and `color` style assignments.
- In `main.css`:
  - Light mode: `.timeline-day-header.today { background-color: #bbf7d0 !important; color: #14532d !important; border-top: 3px solid #16a34a !important; }`
  - Dark mode: `html.dark .timeline-day-header.today { background-color: #064e3b !important; color: #4ade80 !important; border-top: 3px solid #22c55e !important; }`
  - Guarantee text contrast $\ge 4.5:1$ in both modes (dark green `#14532d` on `#bbf7d0` in light; bright green `#4ade80` on `#064e3b` in dark).
