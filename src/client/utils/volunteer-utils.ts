export type CanonicalRehireStatus = 'Accept' | 'Possible' | "Don't Accept";

/**
 * Normalizes legacy and imported rehire status strings into canonical forms:
 * - "Accept": 'Accept', 'YES', 'Yes', 'accept'
 * - "Possible": 'Possible', 'CONDITIONAL', 'Conditional', 'maybe'
 * - "Don't Accept": "Don't Accept", 'Do Not Accept', 'dont accept', 'NO', 'no', 'not accept'
 */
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
