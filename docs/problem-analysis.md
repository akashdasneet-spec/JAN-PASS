# Problem Analysis & Ecosystem Reality Check

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**SIH Problem Statement ID:** 26092  
**Organization:** Ministry of Social Justice and Empowerment (Department of Social Justice and Empowerment)  

---

## 1. Ecosystem Context & User Challenges

The Department of Social Justice and Empowerment operates concessional financial assistance schemes via apex corporations like **NSFDC** (National Scheduled Castes Finance & Development Corporation). However, target beneficiaries (primarily Scheduled Caste entrepreneurs, women, youth, and students) face severe systemic friction:

```
[ Beneficiary ] 
      │
      ├──> 1. Information Fragmentation (Doesn't know which NSFDC scheme fits their trade/education)
      ├──> 2. Financial Illiteracy (Confused by Moratorium, EMI, Project Cost vs Loan Limit)
      ├──> 3. Document Unreadiness (Lacks caste cert format, project report, income cert, land 7/12)
      ├──> 4. Channel Partner Discovery Failure (Doesn't know where local SCA/RRB/PSB branch is)
      └──> 5. Application Misrouting & Delays (Applies to wrong agency or wrong scheme -> Rejected)
```

---

## 2. Requirement Classification Matrix

To build a truthful and defensible platform, all capabilities are categorized into four distinct buckets:

### A. Explicit Requirements (Mandated by SIH PS 26092)
1. **Smart Scheme Recommender:** Match SC applicants to concessional financial/educational schemes based on eligibility.
2. **Financial Calculator:** Calculate loan amount, subsidy/margin money, interest rate (concessional), repayment tenure, EMI, and moratorium.
3. **Geo-Spatial Channel Partner Locator & Router:** Locate authorized Channel Partners (SCAs, RRBs, PSBs) and direct beneficiaries to the appropriate application route.

### B. Reasonable Inferred Requirements (Necessary for Real World Utility)
1. **Application Readiness Indicator:** Rather than a misleading "Approval Score", provide an explainable checklist score (Eligibility Fit + Document Completeness + Project Viability + Routing Clarity).
2. **Multilingual & Low-Literacy Interface:** Support voice/text natural language interaction in regional Indian languages (Hindi, Marathi, Tamil, Telugu, etc.) with simple audio synthesis.
3. **Verified Evidence Cards:** Show explicit citations ("Source: NSFDC Term Loan Guidelines Section 4.2") for every match parameter to build user and bank trust.
4. **Offline / PWA Resilience:** Work under low-bandwidth rural conditions with local storage of matched results and offline calculation caching.

### C. Explicit Assumptions (Technical & Operational Baseline)
1. **Government Portal Non-Integration for Writing:** JAN-PASS acts as an *application readiness & discovery platform*. It prepares the applicant to submit on PM-SURAJ or physically visit an SCA branch; it does NOT directly write to internal government databases without an official API token.
2. **Deterministic Rules Engine Primacy:** Eligibility criteria are static/versioned rules maintained in structured JSON/SQL tables. The LLM handles natural language query understanding, translation, and user-friendly explanation, but zero matching logic is computed by LLM generation.
3. **Zero Budget Constraint:** All infrastructure components (Next.js, FastAPI, PostgreSQL/Supabase, Leaflet, Gemini API free tier) must operate strictly within free tier limits (₹0 development budget).

### D. System Unknowns & Fallback Protocols
1. **Real-time Channel Partner Fund Availability:** No public API publishes whether SCA Branch X has exhausted its Q3 quota.  
   * *Fallback:* Display partner location and authorization status as `VERIFIED_PARTNER`, but explicitly state: `"Fund availability requires branch confirmation. Distance: 4.2 km."`
2. **Real-time Application Progress Tracking across SCAs:** Different SCAs use legacy offline registers or separate state portals.  
   * *Fallback:* Provide a self-guided physical/digital application milestone tracker within JAN-PASS for the user to mark steps (e.g., "Documents Submitted", "SCA Inspection Done", "Sanction Letter Issued").

---

## 3. Beneficiary & Stakeholder Impact Blueprint

```
+------------------------+-------------------------------------------------------------+
| Stakeholder            | Core Pain Point Solved by JAN-PASS                          |
+------------------------+-------------------------------------------------------------+
| SC Entrepreneur        | Replaces complex official jargon with a 2-minute voice profile |
|                        | and precise EMI/document readiness checklist.               |
| SC Student             | Clear distinction between domestic and overseas study loans,|
|                        | highlighting the 0.5% female interest rebate.               |
| SCA / Bank Officer     | Receives pre-screened, document-ready applicants with       |
|                        | generated Project Summaries, reducing rejection rates.      |
| MoSJE / SIH Judges     | High-fidelity, zero-cost, auditable, evidence-backed        |
|                        | architecture preventing AI hallucinations.                  |
+------------------------+-------------------------------------------------------------+
```
