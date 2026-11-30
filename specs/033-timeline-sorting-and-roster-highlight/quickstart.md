# Quickstart: Timeline Sorting, Weekly Roster Today Highlighting, and Departure Refresh

**Feature**: `033-timeline-sorting-and-roster-highlight`

## Verification Scenarios

### Scenario 1: Timeline Sorting
1. Open `/admin/timeline`.
2. Locate the "Sort by:" dropdown.
3. Switch between "Dates (Turnover)", "Name (A-Z)", and "Country":
   - Verify In-House volunteers sort with earliest departure date first under "Dates".
   - Verify Confirmed volunteers sort with earliest arrival date first under "Dates".
   - Verify Name sorts alphabetically.
   - Verify Country sorts alphabetically.
4. Verify sorting works seamlessly in both light and dark modes.

### Scenario 2: Weekly Roster Today Highlighting
1. Open `/admin/roster` during the current week.
2. Locate today's column header.
3. Verify today's column header is highlighted with a blue surface, white text, and a "Today" indicator.
4. Verify non-current days maintain standard gray headers.
5. Toggle dark mode $\rightarrow$ verify today's column header remains clearly distinguished with high contrast.

### Scenario 3: Timeline Immediate Refresh on Departure
1. On `/admin/timeline`, locate an active in-house volunteer.
2. Click their status button $\rightarrow$ select "🚪 Depart (Checkout)...".
3. In `DepartureModal`, select a rating (e.g. 5 stars) and click "Confirm Departure".
4. Verify the modal closes and the timeline updates immediately:
   - The volunteer is no longer in the "In da house" section.
   - The volunteer appears in the "Departed" section with a "Departed" status badge.
   - Bed vacancy counters update without needing a page reload.
