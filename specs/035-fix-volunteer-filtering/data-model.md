# Data Model: Volunteer Filter Normalization and Robust Rehire Status Matching

**Feature**: `035-fix-volunteer-filtering`
**Date**: 2026-10-27
**Status**: Completed

## Canonical Rehire Status Model

```ts
export type CanonicalRehireStatus = 'Accept' | 'Possible' | "Don't Accept";

export function normalizeRehireStatus(status?: string | null): CanonicalRehireStatus | null {
  if (!status) return null;
  const s = status.trim().toLowerCase();

  // Negative / Bad
  if (
    s === "don't accept" ||
    s === "do not accept" ||
    s === 'dont accept' ||
    s === 'no' ||
    s === 'not accept' ||
    s.includes("don't") ||
    s.includes('do not')
  ) {
    return "Don't Accept";
  }

  // Positive / Good
  if (s === 'accept' || s === 'yes' || s === 'true') {
    return 'Accept';
  }

  // Neutral / Conditional
  if (s === 'possible' || s === 'conditional' || s === 'maybe') {
    return 'Possible';
  }

  return null;
}
```

## Mapping Matrix

| Raw Stored Value | Canonical Status | CSS Class | Badge Text |
|---|---|---|---|
| `'Don\'t Accept'` | `"Don't Accept"` | `.rehire-pill-no` | `"Don't Accept"` |
| `'Do Not Accept'` | `"Don't Accept"` | `.rehire-pill-no` | `"Don't Accept"` |
| `'NO'` | `"Don't Accept"` | `.rehire-pill-no` | `"Don't Accept"` |
| `'Accept'` | `"Accept"` | `.rehire-pill-accept` | `"Accept"` |
| `'YES'` | `"Accept"` | `.rehire-pill-accept` | `"Accept"` |
| `'Possible'` | `"Possible"` | `.rehire-pill-possible` | `"Possible"` |
| `'CONDITIONAL'` | `"Possible"` | `.rehire-pill-possible` | `"Possible"` |
