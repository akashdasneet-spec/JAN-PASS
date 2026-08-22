# JAN-PASS Domain Model Architecture

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  
**Target:** SIH Problem Statement 26092  

---

## 1. Executive Summary & Domain Boundaries

The **JAN-PASS Canonical Domain Model** defines the single source of truth for all data contracts across frontend forms, conversational AI, backend micro-services, database storage, rules engine, financial simulator, ARS scoring engine, partner locator, and export modules.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                                 CANONICAL DOMAIN BOUNDARY                        │
│                                                                                  │
│    Conversational AI (Gemini)                   Frontend Forms / PWA             │
│    (Candidate Extraction)                       (Structured Inputs)              │
│                 │                                         │                      │
│                 └───────────────────┬─────────────────────┘                      │
│                                     ▼                                            │
│                       ┌───────────────────────────┐                              │
│                       │     ApplicantProfile      │                              │
│                       │   (Strict Data Schema)    │                              │
│                       └─────────────┬─────────────┘                              │
│                                     │                                            │
│            ┌────────────────────────┼────────────────────────┐                   │
│            ▼                        ▼                        ▼                   │
│  ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐          │
│  │  Rules Engine    │     │ Financial Engine │     │ ARS Calculator   │          │
│  │ (Deterministic)  │     │ (Deterministic)  │     │ (Deterministic)  │          │
│  └─────────┬────────┘     └────────┬─────────┘     └────────┬─────────┘          │
│            │                       │                        │                    │
│            └───────────────────────┼────────────────────────┘                    │
│                                    ▼                                             │
│                       ┌───────────────────────────┐                              │
│                       │    Canonical Evaluation   │                              │
│                       │    Dossier / Contracts    │                              │
│                       └───────────────────────────┘                              │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### Core Non-Negotiable Contract Principles
1. **Single Source of Truth:** All components consume the canonical `ApplicantProfile` type. No module may define its own ad-hoc applicant schema.
2. **Tri-State Value Wrapper:** All optional or uncertain fields use a canonical `ValueWrapper<T>` (`KNOWN`, `UNKNOWN`, `NOT_PROVIDED`, `NOT_APPLICABLE`, `REQUIRES_VERIFICATION`). Uncertainty is never coerced into arbitrary default numbers.
3. **Deterministic Evaluation Primacy:** Eligibility, financial calculations, ARS scoring, and partner spatial distance are 100% deterministic functions of versioned configuration data.
4. **Complete AI Boundary Isolation:** Gemini AI receives validated candidate inputs and reformats deterministic engine outputs. Gemini is forbidden from returning authoritative eligibility or financial decisions.

---

## 2. Domain Entity Relationship Diagram

```
                             ┌──────────────────────────────┐
                             │       EvidenceSource         │
                             ├──────────────────────────────┤
                             │ id, source_title, url, date  │
                             └──────────────┬───────────────┘
                                            │ 1
                                            │
                                            │ *
 ┌──────────────────────────┐        ┌──────┴───────────────┐        ┌──────────────────────────┐
 │     ApplicantProfile     │        │     SchemeRuleSet    │        │          Scheme          │
 ├──────────────────────────┤        ├──────────────────────┤        ├──────────────────────────┤
 │ id, location, financial, │        │ id, rule_set_version,│ *    1 │ id, scheme_code, name,   │
 │ goal, education, business│        │ effective_dates      ├────────┤ target_beneficiary       │
 └────────────┬─────────────┘        └──────┬───────────────┘        └──────────┬───────────────┘
              │                             │                                   │
              │                             │ 1                                 │ 1
              │                             │                                   │
              │                             │ *                                 │ *
              │                      ┌──────┴───────────────┐        ┌──────────┴───────────┐
              │                      │      SchemeRule      │        │   FinancialParameter │
              │                      ├──────────────────────┤        ├──────────────────────┤
              │                      │ field, operator, val,│        │ loan_pct, interest,  │
              │                      │ failure_reason       │        │ tenure, moratorium   │
              │                      └──────────────────────┘        └──────────────────────┘
              │
              ▼
 ┌──────────────────────────┐        ┌──────────────────────┐        ┌──────────────────────────┐
 │    EligibilityResult     │        │   FinancialResult    │        │        ARSResult         │
 ├──────────────────────────┤        ├──────────────────────┤        ├──────────────────────────┤
 │ status, passed_rules,    │        │ loan_principal, emi, │        │ final_score, subscores,  │
 │ failed_rules, missing_val│        │ margin, moratorium   │        │ explanation_reasons      │
 └──────────────────────────┘        └──────────────────────┘        └──────────────────────────┘
```

---

## 3. Data Contract Documentation Map

| Contract Name | File Location | Purpose & Primary Entities |
| :--- | :--- | :--- |
| **Canonical Applicant Profile** | [`docs/canonical-profile.md`](file:///c:/Development/SIH%20self%20work/docs/canonical-profile.md) | Single input schema, field justification matrix, value state wrappers, zero PII rules. |
| **Scheme & Versioned Rules** | [`docs/scheme-contract.md`](file:///c:/Development/SIH%20self%20work/docs/scheme-contract.md) | Scheme entity, SchemeRuleSet versioning, Evidence claims, Document requirements schema. |
| **Eligibility Result** | [`docs/eligibility-result-contract.md`](file:///c:/Development/SIH%20self%20work/docs/eligibility-result-contract.md) | Canonical output for rules engine (`ELIGIBLE`, `NOT_ELIGIBLE`, `INSUFFICIENT_INFORMATION`, `REQUIRES_VERIFICATION`). |
| **Financial Simulator Contract**| [`docs/financial-contract.md`](file:///c:/Development/SIH%20self%20work/docs/financial-contract.md) | Concessional loan math contract, EMI formulas, female rebate, moratorium schedules. |
| **Application Readiness Score**| [`docs/ars-contract.md`](file:///c:/Development/SIH%20self%20work/docs/ars-contract.md) | 0-100 ARS composite calculation contract and component weights. |
| **AI Integration Contract** | [`docs/ai-contract.md`](file:///c:/Development/SIH%20self%20work/docs/ai-contract.md) | Gemini input/output JSON schemas, strict boundary validation, pure-form fallback rules. |
| **API Boundary Specifications**| [`docs/api-contract.md`](file:///c:/Development/SIH%20self%20work/docs/api-contract.md) | REST API endpoint contracts, request/response schemas, error handling standards. |

---

## 4. Code Contract Artifacts Created

To ensure full execution alignment between documentation and code, canonical contracts are published in dual-language implementation packages:

* **TypeScript Definitions & Zod Schemas:** `packages/contracts/src/`
* **Python Pydantic Schemas:** `services/api/app/schemas/`

Both packages share 100% structural parity and enforce contract validation across client and server boundaries.
