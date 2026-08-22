/**
 * JAN-PASS Canonical Scheme, Versioned Rules & Evidence Contract
 */

export interface SchemeSourceReference {
  source_id: string;
  source_title: string;
  source_url: string;
  organization: string;
  section_reference: string;
  verified_at: string;
  confidence_status: 'VERIFIED_OFFICIAL' | 'REQUIRES_CONFIRMATION' | 'HISTORICAL';
}

export type SchemeCategoryType = 'Term Loan' | 'Micro Credit' | 'Women Micro Finance' | 'Education';

export interface Scheme {
  scheme_id: string;
  scheme_code: string;
  official_name: string;
  category: SchemeCategoryType;
  target_beneficiary: string;
  description: string;
  is_active: boolean;
  effective_date: string;
  source: SchemeSourceReference;
  active_rule_set_version: string;
}

export type RuleOperator = 
  | 'EQUALS' 
  | 'NOT_EQUALS'
  | 'LESS_THAN'
  | 'LESS_THAN_OR_EQUAL' 
  | 'GREATER_THAN'
  | 'GREATER_THAN_OR_EQUAL' 
  | 'BETWEEN' 
  | 'IN_ARRAY'
  | 'NOT_IN_ARRAY'
  | 'AND'
  | 'OR'
  | 'NOT';

export interface SchemeRule {
  rule_id: string;
  target_field?: string;
  operator?: RuleOperator;
  expected_value?: any;
  failure_reason: string;
  is_mandatory: boolean;
  logical_operator?: RuleOperator;
  nested_rules?: SchemeRule[];
}

export interface SchemeRuleSet {
  rule_set_id: string;
  scheme_id: string;
  rule_set_version: string;
  effective_from: string;
  effective_until: string | null;
  source_id: string;
  source_verified_at: string;
  rules: SchemeRule[];
}

export interface EvidenceClaim {
  evidence_id: string;
  scheme_id: string;
  source_type: 'GOVERNMENT_GAZETTE' | 'OFFICIAL_COMPENDIUM' | 'OFFICIAL_WEBSITE' | 'CIRCULAR';
  source_title: string;
  source_url: string;
  source_reference: string;
  verified_at: string;
  effective_from: string;
  claim_text: string;
}

export interface FinancialParameter {
  parameter_id: string;
  scheme_id: string;
  min_project_cost: number;
  max_project_cost: number;
  max_loan_percentage: number;
  base_interest_rate: number;
  female_rebate_percentage: number;
  max_tenure_years: number;
  default_moratorium_months: number;
  parameter_version: string;
}
