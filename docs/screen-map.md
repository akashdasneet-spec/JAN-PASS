# Product Screen Map & User Experience Flow

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Application Screen Hierarchy

```
                                [ SCR-01: Landing Page ]
                                           │
                                           ▼
                            [ SCR-02: Intent Onboarding ]
                            (Voice / Chat / Fast Form)
                                           │
                                           ▼
                          [ SCR-03: Scheme Discovery List ]
                          (Filtered Matches & Readiness Scores)
                                           │
                    ┌──────────────────────┴──────────────────────┐
                    ▼                                             ▼
   [ SCR-04: Scheme Detail & Evidence ]          [ SCR-05: Financial Simulator ]
   (Official Source Citations)                   (EMI, Margin, Moratorium Math)
                    │                                             │
                    └──────────────────────┬──────────────────────┘
                                           │
                                           ▼
                        [ SCR-06: Document Readiness Checklist ]
                        (Checklist & Project Summary Generator)
                                           │
                                           ▼
                         [ SCR-07: Channel Partner GIS Router ]
                         (Leaflet Map of SCAs & PSB Nodal Branches)
                                           │
                                           ▼
                      [ SCR-08: Exportable Readiness Dossier ]
                      (1-Click PDF & Link to PM-SURAJ Portal)
```

---

## 2. Screen Functional Specifications

### SCR-01: Landing Page
* **Purpose:** Establish trust, state mission (SIH PS 26092 context), offer immediate entry point.
* **Key Components:** Hero banner, primary action button ("Find Eligible Schemes"), NSFDC official scheme highlights, offline PWA indicator.

### SCR-02: Intent Onboarding & Profile Assistant
* **Purpose:** Capture user intent and eligibility parameters (Income, Caste, Project Cost, Location, Gender).
* **Key Components:** Dual-mode interface — Conversational AI input box (Voice/Text) and Guided Form fallback.

### SCR-03: Scheme Discovery & Match Matrix
* **Purpose:** Display matched NSFDC schemes ranked by Application Readiness Score (ARS).
* **Key Components:** Scheme cards, ARS badges (e.g., 92%), quick stats (Max Loan, Interest Rate), "Why Matched" tooltip.

### SCR-04: Scheme Detail & Evidence Card
* **Purpose:** Provide deep-dive details and complete source transparency.
* **Key Components:** Full eligibility criteria checklist, official government source link (`nsfdc.nic.in`), target beneficiary specifications.

### SCR-05: Concessional Financial Simulator
* **Purpose:** Interactive financial calculation and repayment visualization.
* **Key Components:** Project Cost Slider, Margin Money Indicator, Interest Rate Display (with Female Rebate tag), Moratorium Timeline, Monthly EMI Card.

### SCR-06: Document Readiness Checklist
* **Purpose:** Audit required documents and generate missing Project Summaries.
* **Key Components:** Interactive document switches (Caste Cert, Income Cert, Project Report), missing document action steps, 1-click Project Summary Generator.

### SCR-07: Geo-Spatial Channel Partner Router
* **Purpose:** Direct beneficiary to local State Channelising Agency (SCA) or participating bank branch.
* **Key Components:** Leaflet.js interactive map, spatial distance list, partner status badges (`VERIFIED_OFFICIAL`, `STALE`), physical branch visit guidance.

### SCR-08: Application Readiness Dossier (Export)
* **Purpose:** Output standardized application summary for official submission.
* **Key Components:** Download PDF Dossier button, Print view, Direct outbound link to official PM-SURAJ application portal (`pmsuraj.dosje.gov.in`).

### SCR-09: Admin Data Verification Interface (Internal)
* **Purpose:** Maintain scheme definitions, update source URLs, and manage SCA branch records.
* **Key Components:** Version management table, data freshness auditor, rule editor.
