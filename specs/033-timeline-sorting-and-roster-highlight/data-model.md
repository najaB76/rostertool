# Data Model: Timeline Sorting, Weekly Roster Today Highlighting, and Departure Refresh

**Feature**: `033-timeline-sorting-and-roster-highlight`
**Date**: 2026-10-27
**Status**: Completed

## UI State Contracts

### Timeline Sorting State (`AdminTimelinePage.tsx`)
```ts
type TimelineSortOption = 'dates' | 'name' | 'country';
```

### Sorting Logic Specification

```ts
function sortTimelineGroup(group: any[], section: 'inHouse' | 'confirmed' | 'applied' | 'departed', sortOption: TimelineSortOption): any[] {
  return [...group].sort((a, b) => {
    if (sortOption === 'name') {
      const nameA = (a.preferredName || a.fullName || '').toLowerCase();
      const nameB = (b.preferredName || b.fullName || '').toLowerCase();
      return nameA.localeCompare(nameB);
    }

    if (sortOption === 'country') {
      const countryA = (a.nationality || '').toLowerCase();
      const countryB = (b.nationality || '').toLowerCase();
      return countryA.localeCompare(countryB);
    }

    // Default 'dates'
    if (section === 'inHouse') {
      // Sort by departureDate ascending (earliest turnover first; open-ended last)
      if (a.noEndDate && !b.noEndDate) return 1;
      if (!a.noEndDate && b.noEndDate) return -1;
      const dateA = a.departureDate || '9999-12-31';
      const dateB = b.departureDate || '9999-12-31';
      return dateA.localeCompare(dateB);
    }

    if (section === 'confirmed' || section === 'applied') {
      // Sort by arrivalDate ascending (earliest arrival first)
      const dateA = a.arrivalDate || '9999-12-31';
      const dateB = b.arrivalDate || '9999-12-31';
      return dateA.localeCompare(dateB);
    }

    if (section === 'departed') {
      // Sort by departureDate descending (most recent departure first)
      const dateA = a.departureDate || '0000-00-00';
      const dateB = b.departureDate || '0000-00-00';
      return dateB.localeCompare(dateA);
    }

    return 0;
  });
}
```

## CSS Classes

| Class | Target Element | Light Mode | Dark Mode |
|---|---|---|---|
| `.roster-day-header.today` | Current day column header | `#2563eb` bg, `#fff` text | `#1d4ed8` bg, `#fff` text |
| `.roster-day-header.today .today-badge` | Highlight badge | `#dbeafe` bg, `#1e40af` text | `#3b82f6` bg, `#ffffff` text |
