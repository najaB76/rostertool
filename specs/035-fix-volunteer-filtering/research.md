# Research & Technical Decisions: Volunteer Filter Normalization and Robust Rehire Status Matching

**Feature**: `035-fix-volunteer-filtering`
**Date**: 2026-10-27
**Status**: Completed

## 1. Root Cause Analysis

- In `AdminVolunteersPage.tsx`, rehire filtering previously performed a strict equality check:
  `if (rehire !== rehireFilter) return false;`
- In the database, legacy, imported, and CLI data contains multiple representations for rehire decisions:
  - Negative: `'Do Not Accept'`, `'Don\'t Accept'`, `'NO'`
  - Positive: `'Accept'`, `'YES'`
  - Neutral/Conditional: `'Possible'`, `'CONDITIONAL'`
- The dropdown option for the negative filter has `value="Don't Accept"`.
- When filtering for nationality `'CZ'`, 4 volunteers exist:
  - 1 volunteer (`Kateřina Feixova`) has `rehire_status: 'Do Not Accept'` and `future_acceptance: 'Do Not Accept'`.
  - 3 volunteers have `rehire_status: 'Don\'t Accept'`.
- Because `'Do Not Accept' !== 'Don\'t Accept'`, Kateřina Feixova failed the filter check and disappeared, leaving only 3 volunteers.

## 2. Technical Solution

- Create a shared normalization function `normalizeRehireStatus`:
  - Maps `'do not accept'`, `'don\'t accept'`, `'dont accept'`, `'no'` $\rightarrow$ `"Don't Accept"`
  - Maps `'accept'`, `'yes'`, `'true'` $\rightarrow$ `"Accept"`
  - Maps `'possible'`, `'conditional'`, `'maybe'` $\rightarrow$ `"Possible"`
- Update `AdminVolunteersPage.tsx` filtering logic to compare `normalizeRehireStatus(rawRehire)` against `normalizeRehireStatus(rehireFilter)`.
- Update rehire pill styling and label rendering to use the normalized status so badges (`.rehire-pill-accept`, `.rehire-pill-possible`, `.rehire-pill-no`) apply consistently across all records.
- Update `StayHistoryModal.tsx` to use `normalizeRehireStatus` for consistent stay review badges.
