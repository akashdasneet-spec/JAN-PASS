# Application Readiness Score (ARS) Contract Specification (`ARSResult`)

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  

---

## 1. ARS Conceptual Definition & Non-Credit Disclaimers

The **Application Readiness Score (ARS)** is an algorithmic, explainable index (0 to 100) indicating how thoroughly an applicant has prepared their profile and documents for official submission.

### Mandatory ARS Disclaimers
* ARS is **NOT** a credit score (e.g. CIBIL score).
* ARS is **NOT** a government loan approval decision or approval probability.
* ARS is **NOT** a guarantee of financial disbursement.
* ARS is strictly an **Application Readiness Indicator** designed to reduce rejection rates at State Channelising Agency (SCA) offices.

---

## 2. Configurable Weights & Calculation Formula

The weights are stored as external configuration parameters rather than magic numbers scattered in code:

```typescript
export interface ARSWeightConfiguration {
  version: string; // e.g., '2026.1.0'
  w_eligibility: number; // 0.35 (35%)
  w_document: number;    // 0.30 (30%)
  w_financial: number;   // 0.20 (20%)
  w_routing: number;     // 0.15 (15%)
}
```

$$\text{ARS} = \text{Math.round}\left( 100 \times \left[ w_e \cdot \frac{S_e}{100} + w_d \cdot \frac{S_d}{100} + w_f \cdot \frac{S_f}{100} + w_r \cdot \frac{S_r}{100} \right] \right)$$

---

## 3. Component Subscore Specifications

### 1. Eligibility Subscore ($S_e$ - 35%)
* `100`: Profile satisfies 100% of mandatory scheme rules (`ELIGIBLE`).
* `50`: Profile baseline matches but `REQUIRES_VERIFICATION`.
* `25`: Profile has missing fields (`INSUFFICIENT_INFORMATION`).
* `0`: Profile explicitly violates a mandatory rule (`NOT_ELIGIBLE`).

### 2. Document Readiness Subscore ($S_d$ - 30%)
$$S_d = \frac{\text{Count of AVAILABLE Documents}}{\text{Count of MANDATORY Documents for Scheme}} \times 100$$

### 3. Financial Feasibility Subscore ($S_f$ - 20%)
Evaluates project cost bounds and margin contribution ability:
* `100`: Project cost within scheme ceiling + Applicant margin contribution confirmed (10%).
* `50`: Project cost within scheme ceiling + Margin contribution unconfirmed (`UNKNOWN`).
* `0`: Project cost exceeds maximum scheme limit.

### 4. Partner Routing Subscore ($S_r$ - 15%)
* `100`: Authorized SCA or PSB branch found in applicant's district with `VERIFIED_OFFICIAL` status.
* `60`: Authorized branch found in neighboring district or status `STALE_DATA`.
* `0`: No verified partner branch found in state.

---

## 4. Canonical ARS Result Schema Definition

```typescript
export interface ARSSubscoreDetail {
  raw_score: number;       // 0 to 100
  weight: number;          // e.g. 0.35
  weighted_score: number;  // raw_score * weight
  status: 'EXCELLENT' | 'GOOD' | 'NEEDS_WORK' | 'CRITICAL_MISSING';
  explanation: string;
}

export interface ARSResult {
  ars_id: string;
  scheme_code: string;
  final_ars_score: number; // Integer 0 to 100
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
```
