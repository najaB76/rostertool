# Tasks: Volunteer Filter Normalization and Robust Rehire Status Matching

**Input**: Design documents from `/specs/035-fix-volunteer-filtering/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`
**Status**: Ready for implementation

## Format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

---

## Phase 1: Core Normalization Logic & Automated Unit Tests

- [x] T001 [P] Create `src/client/utils/volunteer-utils.ts` with `normalizeRehireStatus` canonicalizing `Do Not Accept`, `NO`, `YES`, `CONDITIONAL`
- [x] T002 Add unit test in `tests/client/volunteer-filter.test.ts` verifying all legacy rehire variants normalize and match properly

---

## Phase 2: User Story 1 - Fix Rehire Filtering in AdminVolunteersPage (Priority: P1)

**Goal**: Prevent matching volunteers from disappearing when filtering by rehire status.

**Independent Test**: In `AdminVolunteersPage.tsx`, filter departed volunteers by nationality 'CZ' and select "Don't Accept (Bad)" $\rightarrow$ verify all 4 matching volunteers remain visible.

### Implementation for User Story 1

- [x] T003 [P] [US1] Update `src/client/pages/AdminVolunteersPage.tsx` filtering logic to compare normalized volunteer rehire status against normalized filter option, so all matching volunteers remain visible

**Checkpoint**: User Story 1 complete - all matching volunteers remain in the list regardless of legacy format variations.

---

## Phase 3: User Story 2 - Standardize Rehire Badges Across Views (Priority: P2)

**Goal**: Standardize rehire badge rendering on volunteer cards and stay history modals to use normalized statuses and classes.

**Independent Test**: Inspect departed volunteer cards and stay reviews $\rightarrow$ verify all negative ratings display with red `.rehire-pill-no` badge and "Don't Accept" text.

### Implementation for User Story 2

- [x] T004 [P] [US2] Update rehire badge rendering in `src/client/pages/AdminVolunteersPage.tsx` and `src/client/components/StayHistoryModal.tsx` to use normalized statuses and canonical CSS classes (`.rehire-pill-accept`, `.rehire-pill-possible`, `.rehire-pill-no`)

**Checkpoint**: User Story 2 complete - rehire pills render consistently across all views.

---

## Phase 4: Polish & Validation

**Purpose**: End-to-end verification and regression prevention

- [x] T005 [P] Execute quickstart validation scenarios from `specs/035-fix-volunteer-filtering/quickstart.md`
- [x] T006 Run full automated test suite (`npm test`) and production build check (`npm run build`)
