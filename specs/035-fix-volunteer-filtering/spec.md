# Feature Specification: Volunteer Filter Normalization and Robust Rehire Status Matching

**Feature Branch**: `035-fix-volunteer-filtering`

**Created**: 2026-10-27

**Status**: Draft

**Input**: User feedback:
"BUG: Filtering the volunteers views does not work correctly. For example, using the database file @rostertool-backup-2026-11-30T23-37-11-314Z.sqlite filtering the departed volunteers list by nationality 'CZ' shows four volunteers all of whom have a 'Do not accept' rehire rating. Selecting 'Do not accept (bad)' from the filer causes the first one to disappear. The desired outcome of choosing filtering options is that the list should be filtered to show *ALL* of the volunteers who match the filter criteria."

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Normalized Rehire Status Filtering (Priority: P1)

As an administrator on `/admin/volunteers` filtering departed volunteers by rehire eligibility, I want selecting "Don't Accept (Bad)" to include all volunteers with negative rehire ratings (whether stored as "Don't Accept", "Do Not Accept", "NO", or case variations), so that choosing filter options displays 100% of the volunteers matching the filter criteria without dropping records due to string format discrepancies.

**Why this priority**: When legacy imported records store "Do Not Accept" or "NO" while newer records store "Don't Accept", strict equality string comparisons cause matching volunteers to arbitrarily disappear, leading to incorrect reporting and administrative confusion.

**Independent Test**:
- Open `/admin/volunteers` and select the "Departed" tab.
- Filter nationality by `CZ` $\rightarrow$ verify 4 volunteers are displayed (all with negative rehire ratings).
- Select "Don't Accept (Bad)" from the Rehire filter dropdown.
- Verify ALL 4 volunteers remain visible in the filtered list (zero disappear).
- Switch filter to "Accept (Good)" $\rightarrow$ verify volunteers with "Accept" or "YES" are returned.
- Switch filter to "Possible (Meh)" $\rightarrow$ verify volunteers with "Possible" or "CONDITIONAL" are returned.

**Acceptance Scenarios**:
1. **Given** departed volunteers with rehire statuses "Do Not Accept", "Don't Accept", and "NO", **When** filtering by "Don't Accept (Bad)", **Then** all of them are included in the filtered results.
2. **Given** volunteers with "YES" or "Accept", **When** filtering by "Accept (Good)", **Then** all of them are included in the filtered results.
3. **Given** volunteers with "CONDITIONAL" or "Possible", **When** filtering by "Possible (Meh)", **Then** all of them are included in the filtered results.

---

### User Story 2 - Consistent Rehire Pill Presentation (Priority: P2)

As an administrator viewing volunteer cards and stay history, I want rehire pills to display standardized, clean labels ("Don't Accept", "Possible", "Accept") with proper semantic pill colors across all views, so that legacy variations like "Do Not Accept" and "NO" do not create inconsistent visual styling.

**Why this priority**: Consistent presentation reinforces the 3 canonical categories (Accept, Possible, Don't Accept) and ensures badge colors (.rehire-pill-no, .rehire-pill-possible, .rehire-pill-accept) are reliably applied.

**Independent Test**:
- Open `/admin/volunteers` $\rightarrow$ inspect the rehire pills for departed volunteers.
- Verify all negative rehire ratings render with red styling (`.rehire-pill-no`) and clear text.
- Verify pill contrast is preserved in both light and dark modes.

**Acceptance Scenarios**:
1. **Given** any volunteer record with a rehire recommendation, **When** rendered on volunteer cards or stay history modals, **Then** the pill uses the appropriate normalized color class.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `AdminVolunteersPage.tsx` MUST implement a robust rehire normalization function that canonicalizes:
  - Negative values (`Don't Accept`, `Do Not Accept`, `NO`, `Do not accept`, `Don't accept`) $\rightarrow$ `'Don\'t Accept'`
  - Neutral/Conditional values (`Possible`, `CONDITIONAL`, `Conditional`, `possible`) $\rightarrow$ `'Possible'`
  - Positive values (`Accept`, `YES`, `Yes`, `accept`) $\rightarrow$ `'Accept'`
- **FR-002**: When applying `rehireFilter` in `AdminVolunteersPage.tsx`, the filter MUST compare the normalized volunteer rehire status against the normalized filter option.
- **FR-003**: The volunteer card rehire pill rendering MUST map normalized rehire statuses to the canonical CSS classes (`.rehire-pill-accept`, `.rehire-pill-possible`, `.rehire-pill-no`).
- **FR-004**: Multi-criteria filtering (combining Search, Gender, Nationality, Rehire Status, Rating, and Dates) MUST work without dropping any valid matching records.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of departed volunteers matching the selected rehire criterion remain visible when filtering.
- **SC-002**: Exactly 4 out of 4 CZ departed volunteers in the test dataset remain visible when filtering by nationality `CZ` and rehire status `Don't Accept`.
- **SC-003**: 0 dropped records due to case or legacy abbreviation differences.
