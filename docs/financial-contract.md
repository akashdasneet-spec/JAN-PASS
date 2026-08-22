# Financial Simulator Contract Specification (`FinancialResult`)

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  

---

## 1. Financial Calculation Isolation Principle

Financial calculations are performed by a **100% deterministic math engine**. No Generative AI or LLM API calls are executed during financial calculations. Every financial response is tagged as `INDICATIVE_CALCULATION` with an explicit `calculation_version`.

---

## 2. Canonical Financial Result Schema Definition

```typescript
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
  calculation_version: string; // e.g. '2026.1.0-REDUCING_EMI'
  
  // Cost & Principal Breakdown
  project_cost: number;
  eligible_loan_amount: number;   // NSFDC Loan Share (e.g. 90% of project cost)
  applicant_contribution: number; // Beneficiary Margin Money (e.g. 10% of project cost)
  margin_percentage: number;      // e.g. 10.0%
  
  // Terms & Concessional Rates
  base_interest_rate: number;      // Annual %
  female_rebate_applied: number;   // e.g. 0.5% or 0.0%
  applied_interest_rate: number;  // Net Annual %
  tenure_months: number;          // Total repayment period (excluding/including moratorium)
  moratorium_months: number;      // Grace period during setup
  
  // Repayment Projections
  estimated_monthly_emi: number;
  total_interest_payable: number;
  total_repayment_amount: number;
  
  // Assumptions & Metadata
  assumptions: string[];
  disclaimer: string;
  timestamp: string;
}
```

---

## 3. Mathematical Execution Contract

### 1. Loan Share & Margin Money Formula
$$\text{Loan Principal } (P) = \text{Project Cost } (C) \times \min\left(0.90, \frac{\text{Max Loan Ceiling}}{C}\right)$$

$$\text{Margin Money } (M) = C - P$$

### 2. Reducing Balance EMI Formula
For net annual interest rate $r$ (in %), $n = \text{tenure\_months}$:

$$i = \frac{r}{12 \times 100}$$

$$\text{Monthly EMI } (E) = P \times \left[ \frac{i \cdot (1 + i)^n}{(1 + i)^n - 1} \right]$$

### 3. Moratorium Handling Protocol
During Moratorium ($m$ months):
* **Principal Payment:** ₹0.00 / month.
* **Repayment Schedule:** EMI payments commence starting month $m + 1$.

---

## 4. Standard Financial Disclaimer Contract

Every financial result payload contains the mandatory legal disclaimer:

> `"This financial calculation is an indicative estimate based on official NSFDC concessional scheme guidelines (Version 2026.1.0). Actual sanctioned loan amounts, margin money requirements, and moratorium terms are finalized by the respective State Channelising Agency (SCA) or participating bank upon official document verification."`
