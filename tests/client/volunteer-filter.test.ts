import { describe, it, expect } from 'vitest';
import { normalizeRehireStatus } from '../../src/client/utils/volunteer-utils.js';

describe('Volunteer Rehire Status Normalization', () => {
  it('normalizes negative rehire status variants to "Don\'t Accept"', () => {
    expect(normalizeRehireStatus("Don't Accept")).toBe("Don't Accept");
    expect(normalizeRehireStatus("Do Not Accept")).toBe("Don't Accept");
    expect(normalizeRehireStatus("dont accept")).toBe("Don't Accept");
    expect(normalizeRehireStatus("do not accept")).toBe("Don't Accept");
    expect(normalizeRehireStatus("NO")).toBe("Don't Accept");
    expect(normalizeRehireStatus("no")).toBe("Don't Accept");
    expect(normalizeRehireStatus("Not Accept")).toBe("Don't Accept");
  });

  it('normalizes positive rehire status variants to "Accept"', () => {
    expect(normalizeRehireStatus("Accept")).toBe("Accept");
    expect(normalizeRehireStatus("accept")).toBe("Accept");
    expect(normalizeRehireStatus("YES")).toBe("Accept");
    expect(normalizeRehireStatus("yes")).toBe("Accept");
  });

  it('normalizes conditional rehire status variants to "Possible"', () => {
    expect(normalizeRehireStatus("Possible")).toBe("Possible");
    expect(normalizeRehireStatus("possible")).toBe("Possible");
    expect(normalizeRehireStatus("CONDITIONAL")).toBe("Possible");
    expect(normalizeRehireStatus("conditional")).toBe("Possible");
  });

  it('returns null for null, undefined, or empty values', () => {
    expect(normalizeRehireStatus(null)).toBeNull();
    expect(normalizeRehireStatus(undefined)).toBeNull();
    expect(normalizeRehireStatus('')).toBeNull();
    expect(normalizeRehireStatus('   ')).toBeNull();
  });

  it('correctly matches all CZ departed volunteers in backup dataset', () => {
    // Exact dataset from rostertool-backup-2026-11-30T23-37-11-314Z.sqlite
    const czVolunteers = [
      { id: '1', fullName: 'Kateřina Feixova', nationality: 'CZ', latestRehireStatus: 'Do Not Accept', futureAcceptance: 'Do Not Accept' },
      { id: '2', fullName: 'Eliška Nesvadbová', nationality: 'CZ', latestRehireStatus: "Don't Accept", futureAcceptance: 'NO' },
      { id: '3', fullName: 'Valentina Vittoria Loru', nationality: 'CZ', latestRehireStatus: "Don't Accept", futureAcceptance: 'NO' },
      { id: '4', fullName: 'Albert Tomanek', nationality: 'CZ', latestRehireStatus: "Don't Accept", futureAcceptance: 'NO' },
    ];

    const filterTarget = normalizeRehireStatus("Don't Accept");

    const filtered = czVolunteers.filter(v => {
      const rawRehire = v.latestRehireStatus || v.futureAcceptance;
      const normalized = normalizeRehireStatus(rawRehire);
      return normalized === filterTarget;
    });

    // All 4 volunteers MUST be retained
    expect(filtered.length).toBe(4);
    expect(filtered.map(v => v.fullName)).toEqual([
      'Kateřina Feixova',
      'Eliška Nesvadbová',
      'Valentina Vittoria Loru',
      'Albert Tomanek'
    ]);
  });
});
