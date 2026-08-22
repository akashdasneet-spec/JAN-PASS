# Official Sources & Verified Fact Register

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Target Beneficiaries:** Scheduled Caste (SC) Entrepreneurs & Students (SIH Problem Statement 26092)  
**Last Updated:** August 2026  

---

## 1. Primary Official Sources Log

| Source Title | Source Organization | Source URL | Retrieval Date | Key Content / Domain Covered | Data Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **NSFDC Official Portal & Schemes** | National Scheduled Castes Finance & Development Corporation (MoSJE) | `https://nsfdc.nic.in` | Aug 22, 2026 | Eligibility rules, income ceilings, scheme categories (Term Loan, MCF, ELS, MSY, MKY), interest rates, repayment tenure. | `VERIFIED_OFFICIAL` |
| **PM-SURAJ Digital Portal** | Ministry of Social Justice & Empowerment (Govt. of India) | `https://pmsuraj.dosje.gov.in` | Aug 22, 2026 | Single-window digital loan application interface, credit assistance up to ₹15 Lakhs, direct beneficiary bank account credit flow. | `VERIFIED_OFFICIAL` |
| **Department of Social Justice & Empowerment (DoSJE)** | Ministry of Social Justice & Empowerment | `https://socialjustice.gov.in` | Aug 22, 2026 | National policies, channelising network governance, annual budget allocations, apex corporation oversight. | `VERIFIED_OFFICIAL` |
| **Venture Capital Fund for SCs (VCF-SC)** | IFCI Ltd / MoSJE | `https://vcfsc.in` | Aug 22, 2026 | Equity/Debt funding for SC entrepreneurs for projects above ₹20 Lakhs up to ₹15 Crores. | `VERIFIED_OFFICIAL` |
| **State Channelising Agencies (SCAs) Directory** | NSFDC Network | `https://nsfdc.nic.in/en/channelizing-agencies` | Aug 22, 2026 | List of State Corporations (e.g., Mahamandal, MPBCDC, etc.), Public Sector Banks (PSBs), RRBs, and Microfinance partners. | `VERIFIED_OFFICIAL` |

---

## 2. Verified Official Facts

### Fact 1: Income Eligibility Ceiling
* **Exact Fact:** The annual family income ceiling for NSFDC financial assistance schemes is set to **₹5.00 Lakh per annum** (revised ceiling effective 2026/recent policy guidelines). For certain specialized/historical micro-schemes, legacy benchmarks (e.g., ₹3.00 Lakh or Double the Poverty Line) were used, but standard credit eligibility tops at ₹5.00 Lakh p.a.
* **Source:** NSFDC Official Policy & Scheme Compendium (`https://nsfdc.nic.in`).
* **System Impact:** Income rule condition in deterministic engine: `applicant_annual_family_income <= 500000`.

### Fact 2: Term Loan (TL) Scheme Parameters
* **Exact Fact:** Projects costing > ₹1.40 Lakh up to ₹50.00 Lakh. NSFDC provides up to 90% loan assistance (max loan ₹45.00 Lakh). SCA interest rate from NSFDC is 4% p.a., and interest rate charged to beneficiary is **8% p.a.** Repayment period up to **7 years** including a moratorium of 6 months.
* **Source:** NSFDC Scheme Guidelines — Term Loan.
* **System Impact:** Used for loan calculation and rule matching for core business expansion.

### Fact 3: Micro Credit Finance (MCF) Parameters
* **Exact Fact:** Project cost limit up to ₹1.40 Lakh. Max loan unit cost up to ₹1.25 Lakh (up to 90% of project cost). Interest rate charged to beneficiary is **6.5% p.a.** Repayment period up to **3 years** with a 3-month moratorium.
* **Source:** NSFDC Scheme Guidelines — Micro Credit Finance.
* **System Impact:** Used for micro-entrepreneurs and nano-businesses.

### Fact 4: Mahila Samriddhi Yojana (MSY) Parameters
* **Exact Fact:** Exclusive micro-finance scheme for SC women entrepreneurs. Loan limit up to ₹1.25 Lakh. Beneficiary interest rate is **4% p.a.** Repayment period up to **3 years**.
* **Source:** NSFDC Scheme Guidelines — MSY.
* **System Impact:** Specialized high-rebate matching rule for female SC applicants.

### Fact 5: Educational Loan Scheme (ELS) Parameters
* **Exact Fact:** For professional/technical full-time courses. Max loan ₹30.00 Lakh (India) and ₹40.00 Lakh (Abroad). Interest rate is **4% p.a.** with a **0.5% interest rebate for female students** (effective 3.5% p.a.). Repayment up to **15 years** after moratorium (Course Duration + 6 months to 1 year).
* **Source:** NSFDC Scheme Guidelines — ELS.
* **System Impact:** Used for educational loan matching module.

### Fact 6: Credit Channelization Structure
* **Exact Fact:** NSFDC **does not** disburse loans directly to individual beneficiaries. Credit is channelled exclusively through **State Channelising Agencies (SCAs)**, nominated Public Sector Banks (PSBs), Regional Rural Banks (RRBs), and authorized NBFC-MFIs.
* **Source:** MoSJE / NSFDC Operating Charter.
* **System Impact:** Routing logic must direct users to Channel Partners (SCAs/Banks), NOT claim direct online approval by NSFDC or JAN-PASS.

---

## 3. Unknowns & Unverifiable Data (Reality Check)

1. **Real-time Channel Partner Fund Utilization / Available Quota:**  
   * *Status:* `NOT_PUBLICLY_AVAILABLE`  
   * *Fact:* SCAs receive annual fund allocations. Whether a specific district branch of a State Channelising Agency has exhausted its allocated quota for the current quarter is NOT published via any public API.
2. **Individual Beneficiary NPA / Credit Overdue Status:**  
   * *Status:* `NOT_PUBLICLY_AVAILABLE`  
   * *Fact:* CIBIL/CRIF rating or prior government loan default status is strictly confidential under RBI guidelines and DPDP Act 2023.
3. **Live Application Status API for External Portals:**  
   * *Status:* `NOT_PUBLICLY_AVAILABLE`  
   * *Fact:* PM-SURAJ handles internal application tracking, but there is no public open OAuth/REST API endpoint for third-party client integration without explicit government MoUs.

---

## 4. Policy for Data Usage in JAN-PASS

* **Rule 1:** Only official facts verified from `nsfdc.nic.in` or `pmsuraj.dosje.gov.in` are coded into the JSON rulesets.
* **Rule 2:** All dynamic data missing public APIs must be represented with clear fallback statuses (`STALE`, `UNAVAILABLE`, `REQUIRES_PHYSICAL_VERIFICATION`).
* **Rule 3:** No generative AI component will ever be given authority to modify or hallucinate scheme parameters or channel partner status.
