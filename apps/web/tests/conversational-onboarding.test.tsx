import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ConversationalOnboarding } from '../src/components/conversational-onboarding';
import { apiClient } from '../src/lib/api-client';
import {
  ApplicantProfile,
  LifeGoalCategory,
  SocialCategoryType,
  ValueState,
} from '@janpass/contracts';

describe('ConversationalOnboarding Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  const mockExtractedResponse = {
    is_deterministic_fallback: true,
    extracted_profile: {
      profile_id: 'prof_ai_123',
      created_at: '2026-08-22T19:00:00Z',
      updated_at: '2026-08-22T19:00:00Z',
      life_goal: LifeGoalCategory.MICRO_ENTERPRISE,
      identity: {
        social_category: { value: SocialCategoryType.SC, state: ValueState.KNOWN },
        age: { value: 24, state: ValueState.KNOWN },
        gender: { value: 'Male', state: ValueState.KNOWN },
        state: { value: 'Maharashtra', state: ValueState.KNOWN },
        district: { value: 'Nagpur', state: ValueState.KNOWN },
      },
      financial: {
        annual_family_income: { value: 180000.0, state: ValueState.KNOWN },
        proposed_project_cost: { value: 100000.0, state: ValueState.KNOWN },
        applicant_margin_contribution: { value: 10000.0, state: ValueState.KNOWN },
      },
      documents: {},
    } as ApplicantProfile,
    ai_summary: 'Extracted profile for Male applicant from Nagpur, Maharashtra. Target: Micro-Enterprise (₹1,00,000).',
    uncertain_fields: [],
  };

  it('renders welcome message and sample prompts', () => {
    render(<ConversationalOnboarding onSubmit={vi.fn()} isLoading={false} />);

    expect(screen.getByText(/Namaste! I am the JAN-PASS AI Assistant/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Type here in Hindi, Hinglish, or English/i)).toBeInTheDocument();
  });

  it('extracts profile on prompt click and displays extracted profile card', async () => {
    const extractSpy = vi
      .spyOn(apiClient, 'extractProfileFromMessage')
      .mockResolvedValue(mockExtractedResponse);

    const handleSubmit = vi.fn();
    render(<ConversationalOnboarding onSubmit={handleSubmit} isLoading={false} />);

    const sampleBtn = screen.getByText(/Mera naam Ramesh hai/i);
    fireEvent.click(sampleBtn);

    await waitFor(() => {
      expect(extractSpy).toHaveBeenCalled();
    });

    // Check rendered extracted summary
    expect(screen.getByText('Extracted Canonical ApplicantProfile')).toBeInTheDocument();
    expect(screen.getByText('Ready for Rules Engine')).toBeInTheDocument();
    expect(screen.getByText('24 Yrs / Male')).toBeInTheDocument();
    expect(screen.getByText('Nagpur, Maharashtra')).toBeInTheDocument();

    // Click proceed button
    const proceedBtn = screen.getByText('Find My Eligible Schemes');
    fireEvent.click(proceedBtn);

    expect(handleSubmit).toHaveBeenCalledWith(mockExtractedResponse.extracted_profile);
  });
});
