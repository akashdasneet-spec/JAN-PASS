import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProfileForm } from '../src/components/profile-form';
import { ValueState, SocialCategoryType } from '@janpass/contracts';

describe('ProfileForm Component', () => {
  it('renders Step 1 (Personal Identity) on initial load', () => {
    render(<ProfileForm onSubmit={vi.fn()} isLoading={false} />);
    expect(screen.getByText('1. About You')).toBeInTheDocument();
    expect(screen.getByLabelText(/Age/i)).toBeInTheDocument();
  });

  it('validates age and shows error if age is less than 18', () => {
    render(<ProfileForm onSubmit={vi.fn()} isLoading={false} />);
    const ageInput = screen.getByLabelText(/Age/i);
    fireEvent.change(ageInput, { target: { value: '15' } });

    const nextBtn = screen.getByText(/Next Step/i);
    fireEvent.click(nextBtn);

    expect(screen.getByText(/Please enter a valid age between 18 and 90 years/i)).toBeInTheDocument();
  });

  it('navigates through steps and submits canonical ApplicantProfile with preserved KNOWN state', () => {
    const handleSubmit = vi.fn();
    render(<ProfileForm onSubmit={handleSubmit} isLoading={false} />);

    // Step 1 -> Step 2
    fireEvent.click(screen.getByText(/Next Step/i));
    expect(screen.getByText(/2. Location & District/i)).toBeInTheDocument();

    // Step 2 -> Step 3
    fireEvent.click(screen.getByText(/Next Step/i));
    expect(screen.getByText(/3. Financial Background/i)).toBeInTheDocument();

    // Step 3 -> Step 4
    fireEvent.click(screen.getByText(/Next Step/i));
    expect(screen.getByText(/4. Life Goal & Assistance Requirement/i)).toBeInTheDocument();

    // Submit form
    const submitBtn = screen.getByText(/Find My Eligible Schemes/i);
    fireEvent.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    const submittedProfile = handleSubmit.mock.calls[0][0];
    expect(submittedProfile.identity.social_category.value).toBe(SocialCategoryType.SC);
    expect(submittedProfile.financial.annual_family_income.state).toBe(ValueState.KNOWN);
  });

  it('preserves UNKNOWN state when user selects "I don\'t know"', () => {
    const handleSubmit = vi.fn();
    render(<ProfileForm onSubmit={handleSubmit} isLoading={false} />);

    // Step 1 -> 2 -> 3
    fireEvent.click(screen.getByText(/Next Step/i));
    fireEvent.click(screen.getByText(/Next Step/i));

    // Select unknown
    const unknownRadio = screen.getByLabelText(/I don't know my exact annual income yet/i);
    fireEvent.click(unknownRadio);

    // Step 3 -> 4
    fireEvent.click(screen.getByText(/Next Step/i));

    // Submit
    fireEvent.click(screen.getByText(/Find My Eligible Schemes/i));

    const submittedProfile = handleSubmit.mock.calls[0][0];
    expect(submittedProfile.financial.annual_family_income.state).toBe(ValueState.UNKNOWN);
    expect(submittedProfile.financial.annual_family_income.value).toBeNull();
  });
});
