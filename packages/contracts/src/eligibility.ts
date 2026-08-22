/**
 * JAN-PASS Canonical Eligibility Evaluation Result Contract
 */

import { EvidenceClaim } from './scheme';

export const EligibilityStatus = {
  ELIGIBLE: 'ELIGIBLE',
  NOT_ELIGIBLE: 'NOT_ELIGIBLE',
  INSUFFICIENT_INFORMATION: 'INSUFFICIENT_INFORMATION',
  REQUIRES_VERIFICATION: 'REQUIRES_VERIFICATION',
} as const;
export type EligibilityStatus = (typeof EligibilityStatus)[keyof typeof EligibilityStatus];

export interface PassedRuleDetail {
  rule_id: string;
  target_field: string;
  field_value?: any;
  evidence?: EvidenceClaim;
  passed?: boolean;
}

export interface FailedRuleDetail {
  rule_id: string;
  target_field: string;
  field_value?: any;
  failure_reason: string;
  evidence?: EvidenceClaim;
}

export interface MissingInformationDetail {
  target_field: string;
  value_state: 'UNKNOWN' | 'NOT_PROVIDED' | string;
  impact_description?: string;
  suggested_action: string;
}

export interface SingleSchemeEligibilityResult {
  scheme_id: string;
  scheme_code: string;
  status: EligibilityStatus;
  rule_set_version: string;
  passed_rules: PassedRuleDetail[];
  failed_rules: FailedRuleDetail[];
  missing_information: MissingInformationDetail[];
  verification_requirements: string[];
  evidence_claims: EvidenceClaim[];
  evaluation_timestamp: string;
}

export interface EvaluationBatchResult {
  evaluation_id: string;
  profile_id: string;
  evaluated_schemes_count: number;
  matched_schemes: SingleSchemeEligibilityResult[];
  timestamp: string;
}
