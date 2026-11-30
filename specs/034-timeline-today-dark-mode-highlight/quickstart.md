# Quickstart: Timeline Current Day Highlighting in Dark Mode

**Feature**: `034-timeline-today-dark-mode-highlight`

## Verification Scenarios

### Scenario 1: Today Header Highlight in Dark Mode
1. Enable Dark Mode.
2. Open `/admin/timeline`.
3. Locate the column header for today's date.
4. Verify today's column header is highlighted with:
   - Emerald background (`#064e3b`)
   - Bright green text (`#4ade80`)
   - Green top accent border (`#22c55e`)
5. Verify other day headers have standard dark background (`#0f172a`) and white text (`#f8fafc`).

### Scenario 2: Today Header Highlight in Light Mode
1. Toggle back to Light Mode.
2. Verify today's column header is highlighted with:
   - Soft green background (`#bbf7d0`)
   - Dark green text (`#14532d`)
   - Green top accent border (`#16a34a`)
3. Verify weekend headers and regular weekday headers retain proper neutral styling.
