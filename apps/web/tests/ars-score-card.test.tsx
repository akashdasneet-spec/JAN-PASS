import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ARSScoreCard } from '../src/components/ars-score-card';
import { apiClient } from '../src/lib/api-client';
import {
  ApplicantProfile,
  ARSResult,
  EligibilityStatus,
  LifeGoalCategory,
  SingleSchemeEligibilityResult,
  SocialCategoryType,
  ValueState,
} from '@janpass/contracts';

describe('ARSScoreCard Component', () => {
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
    documents: {
      caste_certificate: 'AVAILABLE',
      income_certificate: 'AVAILABLE',
    },
  };

  const mockEligResult: SingleSchemeEligibilityResult = {
    scheme_id: 'sch_nsfdc_tl',
    scheme_code: 'NSFDC-TL',
    status: EligibilityStatus.ELIGIBLE,
    rule_set_version: '2026.1.0',
    passed_rules: [],
    failed_rules: [],
    missing_information: [],
    verification_requirements: [],
    evidence_claims: [],
    evaluation_timestamp: '2026-08-22T19:00:00Z',
  };

  const mockARSResult: ARSResult = {
    ars_id: 'ars_123',
    scheme_code: 'NSFDC-TL',
    final_ars_score: 88,
    calculation_version: '2026.1.0-ARS_WEIGHTED',
    subscores: {
      eligibility: {
        raw_score: 100.0,
        weight: 0.35,
        weighted_score: 35.0,
        status: 'EXCELLENT',
        explanation: 'Profile satisfies verified criteria.',
      },
      document_readiness: {
        raw_score: 60.0,
        weight: 0.30,
        weighted_score: 18.0,
        status: 'GOOD',
        explanation: '3 of 5 documents ready.',
      },
      financial_feasibility: {
        raw_score: 100.0,
        weight: 0.20,
        weighted_score: 20.0,
        status: 'EXCELLENT',
        explanation: 'Margin money confirmed.',
      },
      partner_routing: {
        raw_score: 100.0,
        weight: 0.15,
        weighted_score: 15.0,
        status: 'EXCELLENT',
        explanation: 'Verified SCA branch in district.',
      },
    },
    key_readiness_gaps: ['Missing document: Bank Passbook First Page'],
    recommended_actions: ['Arrange valid copy of Bank Passbook First Page.'],
    disclaimer: 'ARS is an indicative readiness metric and NOT a credit score.',
    timestamp: '2026-08-22T19:00:00Z',
  };

  it('renders ARS score, subscore bars, and non-credit disclaimer', async () => {
    const arsSpy = vi.spyOn(apiClient, 'calculateARS').mockResolvedValue(mockARSResult);

    render(
      <ARSScoreCard
        eligibilityResult={mockEligResult}
        profile={mockProfile}
      />
    );

    expect(screen.getByText('Application Readiness Score (ARS) & Checklist')).toBeInTheDocument();

    await waitFor(() => {
      expect(arsSpy).toHaveBeenCalled();
    });

    expect(screen.getByText('88')).toBeInTheDocument();
    expect(screen.getByText('High Application Readiness')).toBeInTheDocument();
    expect(screen.getByText('Eligibility (35%)')).toBeInTheDocument();
    expect(screen.getByText('Documents (30%)')).toBeInTheDocument();
    expect(screen.getByText(/Missing document: Bank Passbook/i)).toBeInTheDocument();
    expect(screen.getByText(/ARS is an indicative readiness metric and NOT a credit score/i)).toBeInTheDocument();
  });

  it('re-calculates ARS when a document checkbox is toggled', async () => {
    const arsSpy = vi.spyOn(apiClient, 'calculateARS').mockResolvedValue(mockARSResult);

    render(
      <ARSScoreCard
        eligibilityResult={mockEligResult}
        profile={mockProfile}
      />
    );

    await waitFor(() => {
      expect(arsSpy).toHaveBeenCalledTimes(1);
    });

    const docCheckbox = screen.getByLabelText(/Bank Passbook/i);
    fireEvent.click(docCheckbox);

    await waitFor(() => {
      expect(arsSpy).toHaveBeenCalledTimes(2);
      expect(arsSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          profile: expect.objectContaining({
            documents: expect.objectContaining({
              bank_passbook_first_page: 'AVAILABLE',
            }),
          }),
        })
      );
    });
  });
});
