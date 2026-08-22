# Eligibility Evaluation Result Contract (`EligibilityResult`)

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  

---

## 1. Non-Binary Overall Eligibility Status (`EligibilityStatus`)

The Rules Engine **NEVER** outputs a misleading binary decision when information is missing or uncertain. It supports 4 distinct status outcomes:

* `ELIGIBLE`: Profile satisfies 100% of mandatory scheme rules with verified/known inputs.
* `NOT_ELIGIBLE`: Profile explicitly violates one or more hard eligibility boundaries (e.g., Caste is NOT Scheduled Caste, or Income exceeds ceiling).
* `INSUFFICIENT_INFORMATION`: One or more mandatory fields are `UNKNOWN` or `NOT_PROVIDED`. The evaluation is paused, listing missing fields.
* `REQUIRES_VERIFICATION`: Baseline inputs match, but critical documents (e.g., Tehsildar Income Certificate) require physical verification.

---

## 2. Canonical Eligibility Result Schema Definition

```typescript
import { EvidenceClaim } from './scheme-contract';

export type EligibilityStatus = 
  | 'ELIGIBLE' 
  | 'NOT_ELIGIBLE' 
  | 'INSUFFICIENT_INFORMATION' 
  | 'REQUIRES_VERIFICATION';

export interface PassedRuleDetail {
  rule_id: string;
  target_field: string;
  field_value: any;
  evidence: EvidenceClaim;
}

export interface FailedRuleDetail {
  rule_id: string;
  target_field: string;
  field_value: any;
  failure_reason: string;
  evidence: EvidenceClaim;
}

export interface MissingInformationDetail {
  target_field: string;
  value_state: 'UNKNOWN' | 'NOT_PROVIDED';
  impact_description: string;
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
```

---

## 3. Tri-State Evaluation Logic Matrix

| Field Value State (`ValueState`) | Scheme Rule Condition | Evaluated Condition Result | Scheme Status Contribution |
| :--- | :--- | :--- | :--- |
| `KNOWN` (Matches condition) | `income <= 500000` | `PASSED` | Contributes to `ELIGIBLE` |
| `KNOWN` (Violates condition) | `income > 500000` | `FAILED` | Triggers `NOT_ELIGIBLE` |
| `UNKNOWN` | `income` unsure | `UNKNOWN_RESULT` | Triggers `INSUFFICIENT_INFORMATION` |
| `NOT_PROVIDED` | `income` missing | `MISSING_RESULT` | Triggers `INSUFFICIENT_INFORMATION` |
| `REQUIRES_VERIFICATION` | `income` needs cert | `PENDING_VERIFICATION`| Triggers `REQUIRES_VERIFICATION` |

---

## 4. Example Canonical Result Payload (JSON)

```json
{
  "scheme_id": "sch_nsfdc_tl_01",
  "scheme_code": "NSFDC-TL",
  "status": "REQUIRES_VERIFICATION",
  "rule_set_version": "2026.1.0",
  "passed_rules": [
    {
      "rule_id": "rule_caste_01",
      "target_field": "identity.social_category.value",
      "field_value": "SC",
      "evidence": {
        "evidence_id": "ev_nsfdc_01",
        "source_title": "NSFDC Guidelines 2026",
        "source_url": "https://nsfdc.nic.in",
        "source_reference": "Section 2.1",
        "claim_text": "Applicant must belong to Scheduled Caste community."
      }
    }
  ],
  "failed_rules": [],
  "missing_information": [],
  "verification_requirements": [
    "State Tehsildar Income Certificate required to verify annual family income of ₹2,40,000."
  ],
  "evidence_claims": [
    {
      "evidence_id": "ev_nsfdc_02",
      "source_title": "NSFDC Term Loan Guidelines",
      "source_url": "https://nsfdc.nic.in/en/term-loan-scheme",
      "source_reference": "Section 3.1",
      "claim_text": "Annual family income ceiling is ₹5,00,000 p.a."
    }
  ],
  "evaluation_timestamp": "2026-08-22T19:08:00Z"
}
```
