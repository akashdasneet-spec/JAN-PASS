# Architecture Review & Product Challenge Report

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Objective Assessment & Self-Challenge

Before proceeding with implementation, the proposed JAN-PASS concept is rigorously challenged across 11 critical architectural dimensions:

### 1. What is genuinely strong about JAN-PASS?
* **Deterministic Financial & Rules Core:** Isolating LLM from financial eligibility, loan math, interest rates, and government rules eliminates legal risk and AI hallucinations.
* **Application Readiness Score (ARS):** Moving away from misleading "loan approval scores" to an explainable readiness index (Eligibility + Documents + Financials + Partner Proximity) provides real utility.
* **Official Evidence Cards:** Direct URL citations (`nsfdc.nic.in`) for every rule match establish immediate credibility for users and channel partners.
* **Zero-Cost Feasibility:** Tech stack (Next.js, FastAPI, Supabase, Leaflet, Gemini Free Tier) strictly fulfills the ₹0 budget constraint.

### 2. What is weak?
* **Lack of Real-Time SCA Fund Quota Data:** We cannot know if a specific district branch of a State Channelising Agency has exhausted its quarterly fund allocation without manual inquiry.
* **No Outbound Direct Writing to Government Portals:** JAN-PASS prepares applicants for submission but cannot automatically inject applications into internal government databases without official APIs/MoUs.

### 3. What is technically risky?
* **Gemini API Free Rate Limits (15 RPM):** Concurrent user bursts during demo evaluation could hit 429 rate limits if server-side caching and fallback mode are not properly implemented.

### 4. What data cannot be reliably obtained?
* **Real-time SCA Fund Utilization & NPA Status:** `NOT_PUBLICLY_AVAILABLE`.
* **Individual Beneficiary CIBIL / Prior Default Records:** `NOT_PUBLICLY_AVAILABLE` due to RBI and DPDP privacy laws.

### 5. Which proposed features should be removed?
* **REMOVE:** Real-time bank credit score lookup (Unobtainable & violates privacy).
* **REMOVE:** Native Android APK compilation for Phase 1 (Web PWA is sufficient and faster to iterate).
* **REMOVE:** Direct government database submission claims (Misleading).

### 6. Which features are essential?
* **ESSENTIAL:** Concessional Financial Simulator (EMI + 90% NSFDC Share + 10% Margin + Moratorium).
* **ESSENTIAL:** Deterministic Rules Engine for core NSFDC schemes (Term Loan, MCF, MSY, ELS).
* **ESSENTIAL:** Leaflet GIS Nodal Channel Partner Router with clear freshness badges.
* **ESSENTIAL:** Exportable PDF Application Readiness Dossier.

### 7. What would an SIH Judge criticize?
* *"Is your AI just guessing eligibility?"*  
  $\rightarrow$ **Defense:** Show `docs/rules-engine.md` proving 100% deterministic code execution.
* *"How do you handle real-time bank quota?"*  
  $\rightarrow$ **Defense:** Point to explicit `VERIFIED_OFFICIAL` vs `PHYSICAL_VERIFICATION_REQUIRED` badges.

### 8. What would an Industry Engineer criticize?
* *"Why build a separate backend when Next.js API routes exist?"*  
  $\rightarrow$ **Defense:** FastAPI allows modular Python rules engine reusability, easy data science integration, and independent scaling.

### 9. What would make this look like a generic AI project?
* Wrapping a simple prompt around ChatGPT and letting it output loan advice without deterministic rules or spatial map routing.

### 10. What would make it look genuinely innovative?
* The **Application Readiness Score (ARS)**, evidence-backed matching cards, reducing-balance concessional financial math with female rebates, and spatial Leaflet routing to district SCAs.

### 11. What should we change before implementation?
* Pre-seed all district SCA addresses into spatial seed database tables rather than relying on live geocoding during user sessions.

---

## 2. Final Architectural Verdict

$$\mathbf{\text{RECOMMENDATION: GO WITH MODIFICATIONS (GO / MODIFY)}}$$

**Key Actionable Modifications for Implementation Phase:**
1. Maintain strict MVP boundary (5 core NSFDC schemes).
2. Seed pre-geocoded spatial database for district SCAs.
3. Enforce instant fallback to Pure Form Mode whenever AI is unavailable.

---

## 3. Stage 2 Critical Self-Review Audit Matrix

| Self-Audit Challenge Question | System Architecture Defense & Verification | Result |
| :--- | :--- | :--- |
| **1. Can eligibility be evaluated without Gemini?** | Yes. Deterministic rules engine evaluates `SchemeRuleSet` JSON definitions independently of Gemini API calls. | **PASSED** |
| **2. Can system work if Gemini disappears completely?** | Yes. Pure Form Mode renders React forms; rules, financial, ARS, and GIS engines operate at 100% efficiency. | **PASSED** |
| **3. Can every eligibility decision be traced to a rule version?** | Yes. Every `SingleSchemeEligibilityResult` payload carries `rule_set_version` metadata (e.g. `2026.1.0`). | **PASSED** |
| **4. Can every claim be traced to an official source?** | Yes. Every passed/failed rule links to an explicit `EvidenceClaim` citing official `nsfdc.nic.in` URL and clause. | **PASSED** |
| **5. Can a rule change without rewriting code?** | Yes. Scheme rules are stored as database/JSON configurations (`SchemeRuleSet`), not hardcoded code logic. | **PASSED** |
| **6. Can unknown info be distinguished from false info?** | Yes. `ValueWrapper<T>` tracks `ValueState` (`KNOWN`, `UNKNOWN`, `NOT_PROVIDED`, `NOT_APPLICABLE`, `REQUIRES_VERIFICATION`). | **PASSED** |
| **7. Can frontend accidentally override backend eligibility?** | No. Server-side API `/api/v1/schemes/evaluate` is the sole authority for eligibility evaluation. | **PASSED** |
| **8. Can financial calculations be reproduced?** | Yes. `FinancialResult` contains `calculation_version`, inputs, reducing EMI math, and is 100% deterministic. | **PASSED** |
| **9. Can ARS score be reproduced?** | Yes. `ARSResult` contains `calculation_version`, subscores, configurable weights, and is 100% deterministic. | **PASSED** |
| **10. Can unnecessary PII enter the system?** | No. Zero-PII schema strictly excludes Aadhaar, PAN, Bank accounts, names, passwords, and phone numbers. | **PASSED** |
| **11. Can stale partner info be mistaken for live quota?** | No. Spatial nodes carry explicit status badges (`VERIFIED_OFFICIAL`, `BRANCH_PHYSICAL_VERIFICATION_REQUIRED`, `STALE_DATA`). | **PASSED** |
| **12. Can core product run using only deterministic logic?** | Yes. The complete journey (Intent -> Profile -> Rules -> Financial -> ARS -> GIS Map -> Dossier) runs 100% deterministically. | **PASSED** |
