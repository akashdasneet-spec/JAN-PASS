import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FinancialSimulator } from '../src/components/financial-simulator';
import { apiClient } from '../src/lib/api-client';

describe('FinancialSimulator Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  const mockFinancialResult = {
    calculation_id: 'calc_test',
    scheme_code: 'NSFDC-TL',
    calculation_type: 'INDICATIVE_CALCULATION',
    calculation_version: '2026.1.0',
    project_cost: 500000.0,
    eligible_loan_amount: 450000.0,
    applicant_contribution: 50000.0,
    margin_percentage: 10.0,
    base_interest_rate: 8.0,
    female_rebate_applied: 0.0,
    applied_interest_rate: 8.0,
    tenure_months: 84,
    moratorium_months: 6,
    estimated_monthly_emi: 7013.8,
    total_interest_payable: 139159.2,
    total_repayment_amount: 589159.2,
    assumptions: [],
    disclaimer: 'Indicative simulation',
    timestamp: '2026-08-22T19:00:00Z',
  };

  it('renders simulator header, inputs, and calls calculateFinancing', async () => {
    const calcSpy = vi.spyOn(apiClient, 'calculateFinancing').mockResolvedValue(mockFinancialResult as any);

    render(
      <FinancialSimulator
        schemeCode="NSFDC-TL"
        schemeId="sch_nsfdc_tl"
        initialProjectCost={500000}
      />
    );

    expect(screen.getByText('Concessional Loan & EMI Simulator')).toBeInTheDocument();
    expect(screen.getByLabelText(/Total Project \/ Course Cost/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(calcSpy).toHaveBeenCalled();
    });

    // Check rendered metric cards
    expect(screen.getByText('Eligible Loan (90%)')).toBeInTheDocument();
    expect(screen.getByText('Self Contribution (10%)')).toBeInTheDocument();
    expect(screen.getByText('8% p.a.')).toBeInTheDocument();
    expect(screen.getByText('6 Months')).toBeInTheDocument();
  });

  it('updates calculation when tenure or project cost changes', async () => {
    const calcSpy = vi.spyOn(apiClient, 'calculateFinancing').mockResolvedValue(mockFinancialResult as any);

    render(
      <FinancialSimulator
        schemeCode="NSFDC-TL"
        schemeId="sch_nsfdc_tl"
        initialProjectCost={500000}
      />
    );

    await waitFor(() => {
      expect(calcSpy).toHaveBeenCalledTimes(1);
    });

    const tenureSelect = screen.getByLabelText(/Repayment Tenure/i);
    fireEvent.change(tenureSelect, { target: { value: '5' } });

    await waitFor(() => {
      expect(calcSpy).toHaveBeenCalledTimes(2);
      expect(calcSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          override_tenure_years: 5,
        })
      );
    });
  });
});
