import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ReadinessDossier } from '../src/components/readiness-dossier';
import {
  ApplicantProfile,
  EligibilityStatus,
  LifeGoalCategory,
  SingleSchemeEligibilityResult,
  SocialCategoryType,
  ValueState,
} from '@janpass/contracts';

describe('ReadinessDossier Component', () => {
  const mockProfile: ApplicantProfile = {
    profile_id: 'test_prof',
    created_at: '2026-08-22T19:00:00Z',
    updated_at: '2026-08-22T19:00:00Z',
    life_goal: LifeGoalCategory.MICRO_ENTERPRISE,
    identity: {
      social_category: { value: SocialCategoryType.SC, state: ValueState.KNOWN },
      age: { value: 28, state: ValueState.KNOWN },
      gender: { value: 'Male', state: ValueState.KNOWN },
      state: { value: 'Maharashtra', state: ValueState.KNOWN },
      district: { value: 'Nagpur', state: ValueState.KNOWN },
    },
    financial: {
      annual_family_income: { value: 220000, state: ValueState.KNOWN },
      proposed_project_cost: { value: 200000, state: ValueState.KNOWN },
      applicant_margin_contribution: { value: 20000, state: ValueState.KNOWN },
    },
    documents: {
      caste_certificate: 'AVAILABLE',
      income_certificate: 'AVAILABLE',
    },
  };

  const mockScheme: SingleSchemeEligibilityResult = {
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

  it('renders complete readiness dossier with profile, scheme, loan, and partner details', () => {
    render(<ReadinessDossier scheme={mockScheme} profile={mockProfile} onClose={vi.fn()} />);

    expect(screen.getByText('Beneficiary Application Readiness Dossier')).toBeInTheDocument();
    expect(screen.getByText('1. Applicant Profile Summary')).toBeInTheDocument();
    expect(screen.getByText('28 Yrs / Male')).toBeInTheDocument();
    expect(screen.getByText('Nagpur, Maharashtra')).toBeInTheDocument();
    expect(screen.getByText('Term Loan (TL) Scheme')).toBeInTheDocument();
    expect(screen.getByText('3. Indicative Concessional Financing Breakdown')).toBeInTheDocument();
    expect(screen.getByText('4. Mandatory Documents Preparation Checklist')).toBeInTheDocument();
    expect(screen.getByText('5. Submission Channel Partner & Branch Location')).toBeInTheDocument();
  });

  it('calls window.print when print button is clicked', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    render(<ReadinessDossier scheme={mockScheme} profile={mockProfile} onClose={vi.fn()} />);

    const printBtn = screen.getByText(/Print \/ Save PDF/i);
    fireEvent.click(printBtn);

    expect(printSpy).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(<ReadinessDossier scheme={mockScheme} profile={mockProfile} onClose={handleClose} />);

    const closeBtn = screen.getByText('Close');
    fireEvent.click(closeBtn);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
