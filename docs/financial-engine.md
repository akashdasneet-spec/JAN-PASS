# Concessional Financial Engine & Calculation Specification

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Concessional Loan Structure

Unlike standard commercial bank loans, NSFDC government concessional loans operate under a multi-tier financing structure comprising:

1. **NSFDC Loan Share ($P_{\text{NSFDC}}$):** Up to **90%** of total project cost ($C$).
2. **State Channelising Agency / Bank Share ($P_{\text{SCA}}$):** Up to **10%** (or combined with NSFDC).
3. **Beneficiary Contribution / Margin Money ($M$):** Remaining **5% to 10%** paid directly by the beneficiary.
4. **Concessional Interest Rate ($r$):** Fixed rate between **4.0% p.a. to 8.0% p.a.** (compared to 12-16% commercial rates).
5. **Moratorium Period ($m$):** **3 to 12 months** moratorium during which zero principal repayment is demanded.

---

## 2. Mathematical Formulas & Definitions

### 1. Loan Component Breakdown
$$\text{Project Cost} = C$$

$$\text{NSFDC Loan Principal } (P) = C \times \min\left(0.90, \frac{\text{Max Loan Ceiling}}{C}\right)$$

$$\text{Beneficiary Margin Money } (M) = C - P$$

### 2. Reducing Balance EMI Formula
For annual interest rate $r$ (in percentage) and tenure in years $N$ (number of monthly payments $n = N \times 12$):

$$\text{Monthly Interest Rate } (i) = \frac{r}{12 \times 100}$$

$$\text{Monthly EMI } (E) = P \times \left[ \frac{i \cdot (1 + i)^n}{(1 + i)^n - 1} \right]$$

### 3. Total Repayment & Moratorium Amortization
During the Moratorium Period of $m$ months:
* **Principal Payable:** ₹0.00
* **Simple Interest Accrued per month (if applicable):** $I_{\text{mora}} = P \times i$
* **Total Repayment over Loan Tenure:**

$$\text{Total Interest } (I_{\text{total}}) = (E \times n) - P$$

$$\text{Total Repayable Amount} = P + I_{\text{total}}$$

---

## 3. Reference Implementation Prototype (TypeScript)

```typescript
export interface FinancialSimulationInput {
  project_cost: number;
  scheme_code: string;
  base_interest_rate: number; // e.g. 8.0 for Term Loan
  female_rebate: number; // e.g. 0.5 for female students
  is_female_applicant: boolean;
  max_loan_percentage: number; // e.g. 90%
  tenure_years: number; // e.g. 5 years
  moratorium_months: number; // e.g. 6 months
}

export interface FinancialSimulationResult {
  project_cost: number;
  loan_principal: number;
  margin_money: number;
  applied_interest_rate: number; // Annual %
  tenure_months: number;
  moratorium_months: number;
  monthly_emi: number;
  total_interest_payable: number;
  total_repayment_amount: number;
  calculation_type: 'INDICATIVE_CALCULATION';
}

export function calculateConcessionalFinancing(
  input: FinancialSimulationInput
): FinancialSimulationResult {
  const {
    project_cost,
    base_interest_rate,
    female_rebate,
    is_female_applicant,
    max_loan_percentage,
    tenure_years,
    moratorium_months,
  } = input;

  // 1. Calculate Interest Rate with Rebate
  let effectiveRate = base_interest_rate;
  if (is_female_applicant && female_rebate > 0) {
    effectiveRate = Math.max(0, base_interest_rate - female_rebate);
  }

  // 2. Calculate Principal and Margin
  const loan_principal = Math.round(project_cost * (max_loan_percentage / 100));
  const margin_money = project_cost - loan_principal;

  // 3. Monthly Interest Math
  const tenure_months = tenure_years * 12;
  const monthlyRate = effectiveRate / (12 * 100);

  // 4. EMI Math: P * [i(1+i)^n / ((1+i)^n - 1)]
  let monthly_emi = 0;
  if (monthlyRate > 0) {
    const factor = Math.pow(1 + monthlyRate, tenure_months);
    monthly_emi = Math.round(loan_principal * ((monthlyRate * factor) / (factor - 1)));
  } else {
    monthly_emi = Math.round(loan_principal / tenure_months);
  }

  const total_repayment_amount = monthly_emi * tenure_months;
  const total_interest_payable = total_repayment_amount - loan_principal;

  return {
    project_cost,
    loan_principal,
    margin_money,
    applied_interest_rate: effectiveRate,
    tenure_months,
    moratorium_months,
    monthly_emi,
    total_interest_payable,
    total_repayment_amount,
    calculation_type: 'INDICATIVE_CALCULATION',
  };
}
```

---

## 4. Test Cases & Boundary Verification

### Test Case 1: Micro Credit Finance (MCF) Standard Loan
* **Inputs:** Project Cost = ₹1,00,000, Interest = 6.5%, Tenure = 3 Years (36 months), Moratorium = 3 months, Female = False.
* **Expected Principal:** ₹90,000 (90%)
* **Expected Margin:** ₹10,000 (10%)
* **Expected Monthly EMI:** ₹2,758 / month.
* **Status:** `PASSED_TEST`

### Test Case 2: Mahila Samriddhi Yojana (MSY) Female Concession
* **Inputs:** Project Cost = ₹1,25,000, Base Interest = 4.0%, Tenure = 3 Years (36 months), Female = True.
* **Expected Principal:** ₹1,12,500 (90%)
* **Expected Margin:** ₹12,500 (10%)
* **Expected Monthly EMI:** ₹3,322 / month @ 4.0% p.a.
* **Status:** `PASSED_TEST`

---

## 5. UI Disclaimer Standard

All calculation screens MUST prominently display:

> ℹ️ **INDICATIVE CALCULATION DISCLAIMER**  
> *Calculations shown are indicative estimates based on official NSFDC scheme guidelines. Actual sanctioned loan amounts, margin money requirements, and moratorium terms are finalized by the respective State Channelising Agency (SCA) or participating bank upon official document verification.*
