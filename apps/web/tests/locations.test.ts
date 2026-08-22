import { describe, it, expect } from 'vitest';
import {
  INDIAN_STATES,
  INDIAN_UNION_TERRITORIES,
  ALL_INDIAN_LOCATIONS,
  ALL_INDIAN_STATE_AND_UT_NAMES,
  isValidIndianLocation,
  getLocationByName,
} from '@janpass/contracts';

describe('Canonical Indian Locations Contract', () => {
  it('contains exactly 28 States', () => {
    expect(INDIAN_STATES).toHaveLength(28);
    INDIAN_STATES.forEach((loc) => {
      expect(loc.type).toBe('STATE');
      expect(loc.name).toBeTruthy();
      expect(loc.code).toBeTruthy();
    });
  });

  it('contains exactly 8 Union Territories', () => {
    expect(INDIAN_UNION_TERRITORIES).toHaveLength(8);
    INDIAN_UNION_TERRITORIES.forEach((loc) => {
      expect(loc.type).toBe('UNION_TERRITORY');
      expect(loc.name).toBeTruthy();
      expect(loc.code).toBeTruthy();
    });
  });

  it('contains exactly 36 total Indian States and Union Territories', () => {
    expect(ALL_INDIAN_LOCATIONS).toHaveLength(36);
    expect(ALL_INDIAN_STATE_AND_UT_NAMES).toHaveLength(36);
  });

  it('includes all required specific States and UTs', () => {
    const requiredLocations = [
      'West Bengal',
      'Maharashtra',
      'Delhi',
      'Jammu and Kashmir',
      'Ladakh',
      'Puducherry',
      'Dadra and Nagar Haveli and Daman and Diu',
      'Andhra Pradesh',
      'Arunachal Pradesh',
      'Assam',
      'Bihar',
      'Chhattisgarh',
      'Goa',
      'Gujarat',
      'Haryana',
      'Himachal Pradesh',
      'Jharkhand',
      'Karnataka',
      'Kerala',
      'Madhya Pradesh',
      'Manipur',
      'Meghalaya',
      'Mizoram',
      'Nagaland',
      'Odisha',
      'Punjab',
      'Rajasthan',
      'Sikkim',
      'Tamil Nadu',
      'Telangana',
      'Tripura',
      'Uttar Pradesh',
      'Uttarakhand',
      'Andaman and Nicobar Islands',
      'Chandigarh',
      'Lakshadweep',
    ];

    expect(requiredLocations).toHaveLength(36);

    for (const name of requiredLocations) {
      expect(ALL_INDIAN_STATE_AND_UT_NAMES).toContain(name);
      expect(isValidIndianLocation(name)).toBe(true);
      expect(getLocationByName(name)).toBeDefined();
    }
  });

  it('distinguishes STATE vs UNION_TERRITORY correctly', () => {
    expect(getLocationByName('Maharashtra')?.type).toBe('STATE');
    expect(getLocationByName('West Bengal')?.type).toBe('STATE');
    expect(getLocationByName('Delhi')?.type).toBe('UNION_TERRITORY');
    expect(getLocationByName('Ladakh')?.type).toBe('UNION_TERRITORY');
    expect(getLocationByName('Jammu and Kashmir')?.type).toBe('UNION_TERRITORY');
    expect(getLocationByName('Puducherry')?.type).toBe('UNION_TERRITORY');
    expect(getLocationByName('Dadra and Nagar Haveli and Daman and Diu')?.type).toBe('UNION_TERRITORY');
  });
});
