import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { SchemeResults } from '../src/components/scheme-results';
import {
  ApplicantProfile,
  EligibilityStatus,
  LifeGoalCategory,
  SingleSchemeEligibilityResult,
  SocialCategoryType,
  ValueState,
} from '@janpass/contracts';

describe('SchemeResults Component', () => {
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

  const mockResults: SingleSchemeEligibilityResult[] = [
    {
      scheme_id: 'sch_nsfdc_mcf',
      scheme_code: 'NSFDC-MCF',
      status: EligibilityStatus.ELIGIBLE,
      rule_set_version: '2026.1.0',
      passed_rules: [
        { rule_id: 'r1', target_field: 'identity.social_category', operator: 'EQUALS', passed: true },
      ],
      failed_rules: [],
      missing_information: [],
      verification_requirements: [],
      evidence_claims: [
        {
          evidence_id: 'ev_1',
          scheme_id: 'sch_nsfdc_mcf',
          source_type: 'OFFICIAL_WEBSITE',
          source_title: 'NSFDC Micro Credit Finance Guidelines',
          source_reference: 'Section 1.2',
          verified_at: '2026-08-22',
          effective_from: '2026-01-01',
          claim_text: 'Micro Credit Finance provides unit assistance up to ₹1.40 Lakh @ 6.5% p.a.',
        },
      ],
      evaluation_timestamp: '2026-08-22T19:00:00Z',
    },
    {
      scheme_id: 'sch_nsfdc_tl',
      scheme_code: 'NSFDC-TL',
      status: EligibilityStatus.INSUFFICIENT_INFORMATION,
      rule_set_version: '2026.1.0',
      passed_rules: [],
      failed_rules: [],
      missing_information: [
        {
          target_field: 'financial.annual_family_income',
          value_state: 'UNKNOWN',
          suggested_action: 'Please confirm annual family income.',
        },
      ],
      verification_requirements: [],
      evidence_claims: [],
      evaluation_timestamp: '2026-08-22T19:00:00Z',
    },
  ];

  it('renders eligible scheme card with evidence citation and badge', () => {
    render(<SchemeResults results={mockResults} profile={mockProfile} onReset={vi.fn()} />);

    expect(screen.getByText('Micro Credit Finance (MCF)')).toBeInTheDocument();
    expect(screen.getByText('Eligible')).toBeInTheDocument();
    expect(screen.getByText(/Micro Credit Finance provides unit assistance/i)).toBeInTheDocument();
    expect(screen.getByText(/Source: NSFDC Micro Credit Finance Guidelines/i)).toBeInTheDocument();
  });

  it('renders INSUFFICIENT_INFORMATION card with friendly trust message', () => {
    render(<SchemeResults results={mockResults} profile={mockProfile} onReset={vi.fn()} />);

    expect(screen.getByText('Term Loan (TL) Scheme')).toBeInTheDocument();
    expect(screen.getByText('More Information Needed')).toBeInTheDocument();
    expect(screen.getByText(/We need a little more information before we can determine eligibility/i)).toBeInTheDocument();
    expect(screen.getByText(/Please confirm annual family income/i)).toBeInTheDocument();
  });
});
