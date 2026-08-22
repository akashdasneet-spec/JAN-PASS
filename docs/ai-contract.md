# AI Integration & Boundary Isolation Contract (`AIContract`)

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  

---

## 1. AI Safety & Non-Authoritative Mandate

Generative AI (Google Gemini API) is **RESTRICTED** to two specific non-authoritative roles:

1. **Candidate Profile Extraction:** Parsing natural language text/voice input into a candidate JSON profile.
2. **Result Explanation:** Reformatting deterministic rule results and evidence claims into empathetic, localized text.

> **NON-NEGOTIABLE SAFETY RULE:**  
> If Gemini returns fields such as `is_eligible: true`, `loan_amount: 250000`, `interest_rate: 8.0`, or `approved: true`, the backend API gateway **MUST IMMEDIATELY STRIP AND DISCARD THEM**. Only the backend Rules Engine and Financial Engine generate authoritative values.

---

## 2. AI Contract 1: Candidate Intent Extraction

### Request Schema (`AIExtractProfileRequest`)
```typescript
export interface AIExtractProfileRequest {
  user_input_text: string;
  preferred_language: 'en' | 'hi' | 'mr' | 'ta' | 'te';
  session_id: string;
}
```

### Candidate Output Schema (`AIExtractProfileResponse`)
```typescript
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
  confidence_score: number; // 0.0 to 1.0
}
```

---

## 3. AI Contract 2: Deterministic Result Explanation

### Request Schema (`AIExplainResultRequest`)
```typescript
import { SingleSchemeEligibilityResult } from './eligibility-result-contract';
import { FinancialResult } from './financial-contract';
import { ARSResult } from './ars-contract';

export interface AIExplainResultRequest {
  eligibility_result: SingleSchemeEligibilityResult;
  financial_result?: FinancialResult;
  ars_result?: ARSResult;
  target_language: 'en' | 'hi' | 'mr' | 'ta' | 'te';
}
```

### Response Schema (`AIExplainResultResponse`)
```typescript
export interface AIExplainResultResponse {
  scheme_code: string;
  localized_summary: string;
  why_matched_bullets: string[];
  actionable_next_steps: string[];
  official_evidence_citation: string;
  ai_disclaimer: string;
}
```

---

## 4. System Prompt Guardrails Matrix

```typescript
export const SYSTEM_PROMPT_EXPLANATION_GUARDRAILS = `
You are an empathetic financial assistant for JAN-PASS.
Explain the provided deterministic scheme evaluation result to the user.

STRICT SAFETY CONSTRAINTS:
1. ONLY use the provided eligibility status, rules, financial math, and evidence links.
2. NEVER calculate or modify loan amounts, interest rates, or EMI figures yourself.
3. NEVER claim or imply government loan approval or guarantee.
4. Include the official source citation URL in your explanation.
`;
```

---

## 5. Pure Form Fallback Protocol (100% Zero-AI Operation)

If the Gemini API key is missing, network failure occurs, or rate limits (15 RPM) are hit, JAN-PASS automatically activates **Pure Form Mode**:

```
                              [ Natural Language Input ]
                                          │
                                          ├──► Call to Gemini API Fails (429 / Timeout)
                                          │
                                          ▼
                             [ Pure Form Fallback Protocol ]
  1. Frontend renders standard React structured forms (Dropdowns, Sliders).
  2. User inputs values directly into validated `ApplicantProfile` fields.
  3. Rules Engine, Financial Engine, and ARS Engine run normally.
  4. Template strings generate explanations (e.g. "Matched NSFDC Term Loan because Income <= ₹5.00L").
```

**Result:** Zero loss of core system functionality when AI is 100% offline.
