# Quickstart: Volunteer Filter Normalization and Robust Rehire Status Matching

**Feature**: `035-fix-volunteer-filtering`

## Verification Scenarios

### Scenario 1: Filter Departed Volunteers by Rehire Status
1. Open `/admin/volunteers` and click the "Departed" tab.
2. In the Nationality filter, enter `CZ`.
3. Verify 4 volunteers are displayed:
   - Kateřina Feixova
   - Eliška Nesvadbová
   - Valentina Vittoria Loru
   - Albert Tomanek
4. Select "Don't Accept (Bad)" from the Rehire dropdown filter.
5. Verify that ALL 4 volunteers remain displayed and none disappear.
6. Verify all 4 display red "Don't Accept" badges.

### Scenario 2: Filter by Positive and Neutral Rehire Status
1. Clear the Nationality filter.
2. Select "Accept (Good)" $\rightarrow$ verify all volunteers with "Accept" or "YES" are returned.
3. Select "Possible (Meh)" $\rightarrow$ verify all volunteers with "Possible" or "CONDITIONAL" are returned.
