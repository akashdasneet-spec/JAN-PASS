import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProfileForm } from '../src/components/profile-form';
import { ValueState, SocialCategoryType } from '@janpass/contracts';

describe('ProfileForm Component', () => {
  it('renders Step 1 (Personal Identity) on initial load', () => {
    render(<ProfileForm onSubmit={vi.fn()} isLoading={false} />);
    expect(screen.getByText('About You')).toBeInTheDocument();
    expect(screen.getByLabelText(/Age/i)).toBeInTheDocument();
  });

  it('validates age and shows error if age is less than 18', () => {
    render(<ProfileForm onSubmit={vi.fn()} isLoading={false} />);
    const ageInput = screen.getByLabelText(/Age/i);
    fireEvent.change(ageInput, { target: { value: '15' } });

    const nextBtn = screen.getByText(/Next Step/i);
    fireEvent.click(nextBtn);

    expect(screen.getByText(/Age must be between 18 and 90 years/i)).toBeInTheDocument();
  });

  it('navigates through steps and submits canonical ApplicantProfile with preserved KNOWN state', () => {
    const handleSubmit = vi.fn();
    render(<ProfileForm onSubmit={handleSubmit} isLoading={false} />);

    // Step 1 -> Step 2
    fireEvent.click(screen.getByText(/Next Step/i));
    expect(screen.getByText(/Your Location/i)).toBeInTheDocument();

    // Step 2 -> Step 3
    fireEvent.click(screen.getByText(/Next Step/i));
    expect(screen.getByText(/Financial Background/i)).toBeInTheDocument();

    // Step 3 -> Step 4
    fireEvent.click(screen.getByText(/Next Step/i));
    expect(screen.getByText(/Life Goal & Project Cost/i)).toBeInTheDocument();

    // Submit form
    const submitBtn = screen.getByText(/Check Eligible Schemes/i);
    fireEvent.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    const submittedProfile = handleSubmit.mock.calls[0][0];
    expect(submittedProfile.identity.social_category.value).toBe(SocialCategoryType.SC);
    expect(submittedProfile.financial.annual_family_income.state).toBe(ValueState.KNOWN);
  });

  it('renders all 36 States and Union Territories in Step 2 dropdown and updates location accurately', () => {
    const handleSubmit = vi.fn();
    render(<ProfileForm onSubmit={handleSubmit} isLoading={false} />);

    // Step 1 -> Step 2
    fireEvent.click(screen.getByText(/Next Step/i));

    const stateSelect = screen.getByLabelText(/State \/ Union Territory/i) as HTMLSelectElement;
    expect(stateSelect).toBeInTheDocument();

    // Check option count = 36
    const options = Array.from(stateSelect.querySelectorAll('option'));
    expect(options).toHaveLength(36);

    // Select West Bengal
    fireEvent.change(stateSelect, { target: { value: 'West Bengal' } });
    const districtInput = screen.getByLabelText(/District Name/i);
    fireEvent.change(districtInput, { target: { value: 'Kolkata' } });

    // Step 2 -> 3 -> 4
    fireEvent.click(screen.getByText(/Next Step/i));
    fireEvent.click(screen.getByText(/Next Step/i));

    // Submit
    const submitBtn = screen.getByText(/Check Eligible Schemes/i);
    fireEvent.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    const submittedProfile = handleSubmit.mock.calls[0][0];
    expect(submittedProfile.identity.state.value).toBe('West Bengal');
    expect(submittedProfile.identity.district.value).toBe('Kolkata');
    expect(submittedProfile.identity.state.state).toBe(ValueState.KNOWN);
  });

  it('preserves UNKNOWN state when user selects "I don\'t know"', () => {
    const handleSubmit = vi.fn();
    render(<ProfileForm onSubmit={handleSubmit} isLoading={false} />);

    // Step 1 -> 2 -> 3
    fireEvent.click(screen.getByText(/Next Step/i));
    fireEvent.click(screen.getByText(/Next Step/i));

    // Select unknown
    const unknownRadio = screen.getByText(/I don't know yet/i);
    fireEvent.click(unknownRadio);

    // Step 3 -> 4
    fireEvent.click(screen.getByText(/Next Step/i));

    // Submit
    const submitBtn = screen.getByText(/Check Eligible Schemes/i);
    fireEvent.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    const submittedProfile = handleSubmit.mock.calls[0][0];
    expect(submittedProfile.financial.annual_family_income.state).toBe(ValueState.UNKNOWN);
    expect(submittedProfile.financial.annual_family_income.value).toBeNull();
  });
});
