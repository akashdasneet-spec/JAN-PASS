# Comprehensive Risk Register & Mitigation Matrix

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Risk Evaluation & Categorization

Every technical, operational, and domain risk is evaluated on Probability (1-5) and Impact (1-5), producing a **Risk Score ($P \times I$)**.

```
Probability (P): 1 (Unlikely) ───► 5 (Almost Certain)
Impact (I):      1 (Negligible) ───► 5 (Catastrophic)
Risk Score:      1-6 (Low) | 8-12 (Medium) | 15-25 (High/Critical)
```

---

## 2. Risk Register Table

| ID | Risk Description | Category | Prob (P) | Imp (I) | Score | Primary Mitigation Strategy | Fallback Protocol |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **R01** | **LLM Hallucinates Non-existent Scheme Rules or Loan Terms** | AI / Safety | 4 | 5 | **20 (High)** | Deterministic Rules Engine controls 100% of scheme matching and financial math. LLM receives raw JSON output and can only reformat it. | System strips LLM output if it disagrees with rule engine JSON schema. |
| **R02** | **Government Scheme Parameters Change (Outdated Data)** | Data | 3 | 4 | **12 (Med)** | Versioned DB schema with `effective_date`, source URL links, and quarterly source review logs. | Display `DATA_FRESHNESS` badge on UI warning users to confirm with official SCA portal. |
| **R03** | **Real-Time SCA Fund Quota Data Unavailable** | Data | 5 | 3 | **15 (High)** | Do NOT invent quota figures. Explicitly label partner nodes as `VERIFIED_LOCATION` with a notice to verify quota physically. | Route applicant to backup Public Sector Bank (PSB) nodal branch in the same district. |
| **R04** | **Gemini AI API Key Exhaustion / Rate Limit (429 Error)** | Infrastructure| 4 | 3 | **12 (Med)** | Implement server-side response caching (Redis/In-Memory) for common queries; use exponential backoff. | Instant fallback to Pure Form Mode (Dropdowns & Checkboxes) with zero AI dependency. |
| **R05** | **User Over-interprets ARS Score as Government Loan Approval** | UX / Legal | 4 | 4 | **16 (High)** | Prominent disclaimers on every card: "Application Readiness Score is a discovery indicator, NOT an official government loan approval." | Require user checkbox acknowledgment before PDF dossier export. |
| **R06** | **Leaflet / OpenStreetMap Geocoding Fails (Nominatim Rate Limit)** | GIS / Maps | 3 | 2 | **6 (Low)** | Pre-geocode state and district headquarters coordinates into static database seed tables. | Fallback to manual State & District dropdown selector if map fails. |
| **R07** | **Free Tier Database (Supabase) Inactivity Pause** | Infra / Hosting | 2 | 3 | **6 (Low)** | Setup a lightweight cron heartbeat trigger to ping DB once daily. | Database backup dump committed in repository to allow 5-minute redeployment. |
| **R08** | **Scope Explosion & Missed Deadline (Sept 20, 2026)** | Project Mgt | 3 | 5 | **15 (High)** | Enforce strict MVP scope freeze (Must-Have vs. Should-Have vs. Future). Focus on core 5 NSFDC schemes first. | Defer native Android build and PWA offline audio features to Phase 2. |

---

## 3. High-Priority Mitigation Workflows

### Mitigation Protocol for R01 (Hallucination Prevention)
```
[ User Input ] ──► [ Intent Extractor (AI) ] ──► [ Structured Profile JSON ]
                                                        │
                                                        ▼
                                         [ Deterministic Rules Engine ] (100% Code)
                                                        │
                                                        ▼
                                         [ Matched Schemes JSON ]
                                                        │
                                                        ▼
                                         [ AI Explanation Synthesizer ]
                                           (Constrained by System Prompt)
```
If the AI Synthesizer output contains numbers inconsistent with the Matched Schemes JSON, the API gateway discards the AI string and outputs a fallback template string.
