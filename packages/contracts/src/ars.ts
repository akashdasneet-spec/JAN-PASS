/**
 * JAN-PASS Canonical Application Readiness Score (ARS) Contract
 */

export interface ARSWeightConfiguration {
  version: string;
  w_eligibility: number;
  w_document: number;
  w_financial: number;
  w_routing: number;
}

export interface ARSSubscoreDetail {
  raw_score: number;
  weight: number;
  weighted_score: number;
  status: 'EXCELLENT' | 'GOOD' | 'NEEDS_WORK' | 'CRITICAL_MISSING';
  explanation: string;
}

export interface ARSResult {
  ars_id: string;
  scheme_code: string;
  final_ars_score: number;
  calculation_version: string;
  
  subscores: {
    eligibility: ARSSubscoreDetail;
    document_readiness: ARSSubscoreDetail;
    financial_feasibility: ARSSubscoreDetail;
    partner_routing: ARSSubscoreDetail;
  };
  
  key_readiness_gaps: string[];
  recommended_actions: string[];
  disclaimer: string;
  timestamp: string;
}
