# Implementation Plan: Volunteer Filter Normalization and Robust Rehire Status Matching

**Branch**: `035-fix-volunteer-filtering` | **Date**: 2026-10-27 | **Spec**: [specs/035-fix-volunteer-filtering/spec.md](spec.md)

## Summary
1. Implement `normalizeRehireStatus` helper utility in `src/client/utils/volunteer-utils.ts` mapping legacy variants (`Do Not Accept`, `NO`, `YES`, `CONDITIONAL`) into canonical forms.
2. Update `AdminVolunteersPage.tsx` filtering logic to use `normalizeRehireStatus`, preventing matching records from disappearing when filtering.
3. Update volunteer card and stay history pill badges to render normalized statuses.
4. Add automated unit and integration tests verifying filtering logic across all variants.

## Constitution Check
- **I. Test-First Engine & Invariants**: Full test suite and production build pass. **PASS**
- **II. Cultural Identity & High-Visibility Flags**: **PASS**
- **III. Self-Hosted Simplicity & Zero-Config**: **PASS**
- **IV. Human Override & Visual Highlighting**: Full visual fidelity across all filter states. **PASS**

## Project Structure & File Roadmap
- `src/client/utils/volunteer-utils.ts`: Canonical `normalizeRehireStatus` implementation.
- `src/client/pages/AdminVolunteersPage.tsx`: Use `normalizeRehireStatus` in filtering and badge rendering.
- `src/client/components/StayHistoryModal.tsx`: Use `normalizeRehireStatus` in stay history review badges.
- `tests/client/volunteer-filter.test.ts`: Unit test testing rehire status normalization and multi-variant filtering.
