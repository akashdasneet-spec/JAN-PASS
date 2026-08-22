/**
 * JAN-PASS Canonical Indian States and Union Territories Location Contract
 *
 * Covers all 28 States and all 8 Union Territories of India (Total: 36).
 * SIH Problem Statement 26092.
 */

export type LocationType = 'STATE' | 'UNION_TERRITORY';

export interface LocationEntry {
  name: string;
  code: string;
  type: LocationType;
}

export const INDIAN_STATES: readonly LocationEntry[] = [
  { name: 'Andhra Pradesh', code: 'AP', type: 'STATE' },
  { name: 'Arunachal Pradesh', code: 'AR', type: 'STATE' },
  { name: 'Assam', code: 'AS', type: 'STATE' },
  { name: 'Bihar', code: 'BR', type: 'STATE' },
  { name: 'Chhattisgarh', code: 'CG', type: 'STATE' },
  { name: 'Goa', code: 'GA', type: 'STATE' },
  { name: 'Gujarat', code: 'GJ', type: 'STATE' },
  { name: 'Haryana', code: 'HR', type: 'STATE' },
  { name: 'Himachal Pradesh', code: 'HP', type: 'STATE' },
  { name: 'Jharkhand', code: 'JH', type: 'STATE' },
  { name: 'Karnataka', code: 'KA', type: 'STATE' },
  { name: 'Kerala', code: 'KL', type: 'STATE' },
  { name: 'Madhya Pradesh', code: 'MP', type: 'STATE' },
  { name: 'Maharashtra', code: 'MH', type: 'STATE' },
  { name: 'Manipur', code: 'MN', type: 'STATE' },
  { name: 'Meghalaya', code: 'ML', type: 'STATE' },
  { name: 'Mizoram', code: 'MZ', type: 'STATE' },
  { name: 'Nagaland', code: 'NL', type: 'STATE' },
  { name: 'Odisha', code: 'OD', type: 'STATE' },
  { name: 'Punjab', code: 'PB', type: 'STATE' },
  { name: 'Rajasthan', code: 'RJ', type: 'STATE' },
  { name: 'Sikkim', code: 'SK', type: 'STATE' },
  { name: 'Tamil Nadu', code: 'TN', type: 'STATE' },
  { name: 'Telangana', code: 'TS', type: 'STATE' },
  { name: 'Tripura', code: 'TR', type: 'STATE' },
  { name: 'Uttar Pradesh', code: 'UP', type: 'STATE' },
  { name: 'Uttarakhand', code: 'UK', type: 'STATE' },
  { name: 'West Bengal', code: 'WB', type: 'STATE' },
] as const;

export const INDIAN_UNION_TERRITORIES: readonly LocationEntry[] = [
  { name: 'Andaman and Nicobar Islands', code: 'AN', type: 'UNION_TERRITORY' },
  { name: 'Chandigarh', code: 'CH', type: 'UNION_TERRITORY' },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', code: 'DH', type: 'UNION_TERRITORY' },
  { name: 'Delhi', code: 'DL', type: 'UNION_TERRITORY' },
  { name: 'Jammu and Kashmir', code: 'JK', type: 'UNION_TERRITORY' },
  { name: 'Ladakh', code: 'LA', type: 'UNION_TERRITORY' },
  { name: 'Lakshadweep', code: 'LD', type: 'UNION_TERRITORY' },
  { name: 'Puducherry', code: 'PY', type: 'UNION_TERRITORY' },
] as const;

export const ALL_INDIAN_LOCATIONS: readonly LocationEntry[] = [
  ...INDIAN_STATES,
  ...INDIAN_UNION_TERRITORIES,
] as const;

export const ALL_INDIAN_STATE_AND_UT_NAMES = ALL_INDIAN_LOCATIONS.map((loc) => loc.name);

export type IndianStateOrUT = (typeof ALL_INDIAN_LOCATIONS)[number]['name'];

/**
 * Validates if a given string is an official Indian State or UT name.
 */
export function isValidIndianLocation(name: string): boolean {
  return ALL_INDIAN_STATE_AND_UT_NAMES.includes(name as any);
}

/**
 * Resolves LocationEntry by name (case-insensitive).
 */
export function getLocationByName(name: string): LocationEntry | undefined {
  const normalized = name.trim().toLowerCase();
  return ALL_INDIAN_LOCATIONS.find((loc) => loc.name.toLowerCase() === normalized);
}
