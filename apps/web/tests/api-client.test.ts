import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiClient, ApiError } from '../src/lib/api-client';
import { ApplicantProfile, LifeGoalCategory, SocialCategoryType, ValueState } from '@janpass/contracts';

describe('API Client', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  const mockProfile: ApplicantProfile = {
    profile_id: 'test_prof',
    created_at: '2026-08-22T19:00:00Z',
    updated_at: '2026-08-22T19:00:00Z',
    life_goal: LifeGoalCategory.MICRO_ENTERPRISE,
    identity: {
      social_category: { value: SocialCategoryType.SC, state: ValueState.KNOWN },
      age: { value: 25, state: ValueState.KNOWN },
      gender: { value: 'Male', state: ValueState.KNOWN },
      state: { value: 'Maharashtra', state: ValueState.KNOWN },
      district: { value: 'Nagpur', state: ValueState.KNOWN },
    },
    financial: {
      annual_family_income: { value: 200000, state: ValueState.KNOWN },
      proposed_project_cost: { value: 100000, state: ValueState.KNOWN },
      applicant_margin_contribution: { value: 10000, state: ValueState.KNOWN },
    },
    documents: {},
  };

  it('should successfully call evaluateSchemes and return matched schemes', async () => {
    const mockResponse = {
      is_deterministic: true,
      ai_assisted: false,
      profile_id: 'test_prof',
      evaluated_count: 5,
      matched_schemes: [
        {
          scheme_id: 'sch_nsfdc_mcf',
          scheme_code: 'NSFDC-MCF',
          status: 'ELIGIBLE',
          rule_set_version: '2026.1.0',
          passed_rules: [],
          failed_rules: [],
          missing_information: [],
          verification_requirements: [],
          evidence_claims: [],
          evaluation_timestamp: '2026-08-22T19:00:00Z',
        },
      ],
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await apiClient.evaluateSchemes(mockProfile);
    expect(result.is_deterministic).toBe(true);
    expect(result.matched_schemes.length).toBe(1);
    expect(result.matched_schemes[0].scheme_code).toBe('NSFDC-MCF');
  });

  it('should handle backend HTTP 422 validation errors with RFC 7807', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 422,
      json: async () => ({
        type: 'https://janpass.gov.in/errors/validation-error',
        title: 'Validation Error',
        status: 422,
        detail: 'The request body failed canonical schema validation.',
      }),
    });

    await expect(apiClient.evaluateSchemes(mockProfile)).rejects.toThrow(ApiError);
  });

  it('should gracefully handle network failure (503)', async () => {
    global.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(apiClient.evaluateSchemes(mockProfile)).rejects.toThrow(
      "We're unable to connect to the backend right now"
    );
  });
});
