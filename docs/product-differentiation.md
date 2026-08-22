# Product Differentiation & Key Innovations

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Core Differentiating Pillars

### 1. Application Readiness Score (ARS)
Instead of a deceptive or illegal "Loan Approval Guarantee", JAN-PASS computes an **explainable 0-100 Application Readiness Index** based on 4 deterministic sub-scores:

$$\text{ARS} = w_1 \cdot S_{\text{eligibility}} + w_2 \cdot S_{\text{document}} + w_3 \cdot S_{\text{financial}} + w_4 \cdot S_{\text{routing}}$$

* **Eligibility Fit ($S_{\text{eligibility}}$ - 35%):** Income, caste certificate validity, age, project activity alignment.
* **Document Readiness ($S_{\text{document}}$ - 30%):** Availability of mandatory documents (Caste Cert, Income Cert, Project Report, Bank Passbook, Aadhaar).
* **Financial Feasibility ($S_{\text{financial}}$ - 20%):** Project cost within scheme ceiling, applicant margin contribution ability, manageable EMI vs. projected monthly income.
* **Partner Routing Availability ($S_{\text{partner}}$ - 15%):** Proximity of authorized State Channelising Agency (SCA) or participating bank branch in applicant's district.

---

### 2. Verified Evidence Cards ("Proof of Source")
Every match result includes an expandable **Evidence Card** citing the exact official government document clause:

> **Term Loan Scheme (NSFDC)**  
> 📜 *Source:* NSFDC Scheme Guidelines 2026, Section 3.1  
> 🔗 *URL:* `https://nsfdc.nic.in/en/term-loan-scheme`  
> 📅 *Verification Date:* Aug 22, 2026  
> 💡 *Why matched:* Annual income (₹2,40,000) $\le$ ₹5,00,000 ceiling; Project cost (₹5,00,000) is within ₹1.40L - ₹50.00L bracket.

---

### 3. Life-Goal-Based Conversational Onboarding
Rather than asking users to navigate confusing form fields ("Select Sub-Scheme Code 402-B"), JAN-PASS uses simple, goal-oriented intent prompts:

* *"I want to open a small grocery shop in my village."* $\rightarrow$ Triggers Micro Credit Finance (MCF) / Mahila Samriddhi Yojana (if female).
* *"I am an SC student admitted to B.Tech / MBA."* $\rightarrow$ Triggers Educational Loan Scheme (ELS - India).
* *"I want to expand my leather goods manufacturing unit."* $\rightarrow$ Triggers NSFDC Term Loan (TL) Scheme.

---

### 4. Concessional Financial Simulator & Moratorium Visualizer
Visualizes the exact financial breakdown that commercial loan apps obscure:
* **Total Project Cost:** ₹3,00,000
* **NSFDC Loan (90%):** ₹2,70,000 @ 8% p.a.
* **Beneficiary Margin (10%):** ₹30,00,0 (Self-contribution)
* **Moratorium Period:** 6 months (Zero principal payment during setup phase)
* **Monthly EMI:** ₹4,468 for 5 years after moratorium.

---

### 5. Geo-Spatial Channel Partner Router with Data Freshness Badges
Maps authorized State Channelising Agencies (SCAs), PSBs, and RRBs with explicit status badges:

* `[VERIFIED_OFFICIAL]` Official State HQ or District Office location confirmed via government directory.
* `[DATA_FRESHNESS: HIGH]` Verified against August 2026 official records.
* `[STATUS: BRANCH_PHYSICAL_VERIFICATION_REQUIRED]` Explicitly warns user to confirm quota availability at the physical branch.
