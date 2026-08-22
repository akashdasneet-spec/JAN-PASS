/**
 * JAN-PASS Canonical Financial Simulator Result Contract
 */

export interface FinancialCalculationInput {
  scheme_id: string;
  scheme_code: string;
  project_cost: number;
  is_female_applicant: boolean;
  override_tenure_years?: number;
  override_moratorium_months?: number;
}

export interface FinancialResult {
  calculation_id: string;
  scheme_code: string;
  calculation_type: 'INDICATIVE_CALCULATION';
  calculation_version: string;
  
  project_cost: number;
  eligible_loan_amount: number;
  applicant_contribution: number;
  margin_percentage: number;
  
  base_interest_rate: number;
  female_rebate_applied: number;
  applied_interest_rate: number;
  tenure_months: number;
  moratorium_months: number;
  
  estimated_monthly_emi: number;
  total_interest_payable: number;
  total_repayment_amount: number;
  
  assumptions: string[];
  disclaimer: string;
  timestamp: string;
}
