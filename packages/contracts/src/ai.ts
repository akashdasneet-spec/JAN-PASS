/**
 * JAN-PASS Canonical AI Integration & Boundary Isolation Contract
 */

import { SingleSchemeEligibilityResult } from './eligibility';
import { FinancialResult } from './financial';
import { ARSResult } from './ars';

export interface AIExtractProfileRequest {
  user_input_text: string;
  preferred_language: 'en' | 'hi' | 'mr' | 'ta' | 'te';
  session_id: string;
}

export interface CandidateApplicantProfile {
  life_goal?: 'education' | 'self_employment' | 'business_expansion' | 'micro_enterprise' | 'livelihood';
  age_estimated?: number;
  gender_estimated?: 'Male' | 'Female' | 'Transgender' | 'Other';
  caste_category_estimated?: 'SC' | 'ST' | 'OBC' | 'General';
  annual_family_income_estimated?: number;
  proposed_project_cost_estimated?: number;
  state_estimated?: string;
  district_estimated?: string;
  raw_user_input_snippet: string;
  confidence_score: number;
}

export interface AIExplainResultRequest {
  eligibility_result: SingleSchemeEligibilityResult;
  financial_result?: FinancialResult;
  ars_result?: ARSResult;
  target_language: 'en' | 'hi' | 'mr' | 'ta' | 'te';
}

export interface AIExplainResultResponse {
  scheme_code: string;
  localized_summary: string;
  why_matched_bullets: string[];
  actionable_next_steps: string[];
  official_evidence_citation: string;
  ai_disclaimer: string;
}
