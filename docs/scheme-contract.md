# Scheme, Rule Set & Evidence Contract Specification

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  

---

## 1. Scheme Entity Contract (`Scheme`)

Schemes represent official government financial and educational credit products. Scheme parameters are **never hardcoded in application logic**; they are loaded as versioned data contracts.

```typescript
export interface SchemeSourceReference {
  source_id: string;
  source_title: string;
  source_url: string;
  organization: string; // 'NSFDC' | 'MoSJE' | 'State SCA'
  section_reference: string; // e.g. 'Section 3.1'
  verified_at: string; // ISO 8601 date string
  confidence_status: 'VERIFIED_OFFICIAL' | 'REQUIRES_CONFIRMATION' | 'HISTORICAL';
}

export interface Scheme {
  scheme_id: string;
  scheme_code: string; // e.g. 'NSFDC-TL', 'NSFDC-MCF', 'NSFDC-MSY', 'NSFDC-ELS'
  official_name: string;
  category: 'Term Loan' | 'Micro Credit' | 'Women Micro Finance' | 'Education';
  target_beneficiary: string;
  description: string;
  is_active: boolean;
  effective_date: string;
  source: SchemeSourceReference;
  active_rule_set_version: string;
}
```

---

## 2. Rule Set Versioning Contract (`SchemeRuleSet`)

Every evaluation is reproducible and auditable. Every decision retains metadata linking it to the exact rule set version and official source.

```typescript
export type RuleOperator = 
  | 'EQUALS' 
  | 'LESS_THAN_OR_EQUAL' 
  | 'GREATER_THAN_OR_EQUAL' 
  | 'BETWEEN' 
  | 'IN_ARRAY';

export interface SchemeRule {
  rule_id: string;
  target_field: string; // Maps to path in ApplicantProfile (e.g. 'identity.social_category.value')
  operator: RuleOperator;
  expected_value: any; // e.g. 'SC' or 500000 or [140001, 5000000]
  failure_reason: string;
  is_mandatory: boolean;
}

export interface SchemeRuleSet {
  rule_set_id: string;
  scheme_id: string;
  rule_set_version: string; // Semantic versioning, e.g., '2026.1.0'
  effective_from: string;   // ISO Date
  effective_until: string | null;
  source_id: string;
  source_verified_at: string;
  rules: SchemeRule[];
}
```

---

## 3. Evidence Claim Contract (`Evidence`)

Every claim made by JAN-PASS ("You matched Term Loan because your income is $\le$ ₹5,00,000") is backed by an explicit `Evidence` object linking to official government documents.

```typescript
export interface EvidenceClaim {
  evidence_id: string;
  scheme_id: string;
  source_type: 'GOVERNMENT_GAZETTE' | 'OFFICIAL_COMPENDIUM' | 'OFFICIAL_WEBSITE' | 'CIRCULAR';
  source_title: string;
  source_url: string;
  source_reference: string; // Clause / Section reference
  verified_at: string;
  effective_from: string;
  claim_text: string;       // Exact legal or policy rule text
}
```

---

## 4. Financial Parameter Contract (`FinancialParameter`)

Defines financial limits and concessional rates for each scheme as data:

```typescript
export interface FinancialParameter {
  parameter_id: string;
  scheme_id: string;
  min_project_cost: number;
  max_project_cost: number;
  max_loan_percentage: number;      // e.g. 90.00%
  base_interest_rate: number;        // Annual % (e.g., 8.00% or 6.50%)
  female_rebate_percentage: number;  // e.g. 0.50% for female students
  max_tenure_years: number;          // e.g. 7 years
  default_moratorium_months: number; // e.g. 6 months
  parameter_version: string;
}
```

---

## 5. Auditability Guarantee

When an applicant receives a scheme evaluation result, the system returns:
* The exact `rule_set_version` executed (e.g. `NSFDC-TL-2026.1.0`).
* The exact `EvidenceClaim` objects backing passed/failed conditions.
* Zero hardcoded logic: If NSFDC raises the income ceiling from ₹5 Lakh to ₹6 Lakh, only the `SchemeRuleSet` database row is updated.
