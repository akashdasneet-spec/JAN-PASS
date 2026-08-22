# JAN-PASS: AI-Driven Scheme Matching & Application Readiness Platform

**SIH Problem Statement ID:** 26092  
**Title:** AI-Driven Scheme Matching for Marginalized Entrepreneurs  
**Ministry:** Ministry of Social Justice and Empowerment (MoSJE) / National Scheduled Castes Finance and Development Corporation (NSFDC)  

---

## 🏛️ Executive Summary

**JAN-PASS** is an accessible, government-grade platform engineered to assist Scheduled Caste (SC) entrepreneurs and students in discovering, calculating, and preparing for official concessional loan schemes (e.g. NSFDC Term Loan, Micro Credit Finance, Mahila Samriddhi Yojana, Mahila Kisan Yojana, and Educational Loan Scheme).

Unlike generic AI chatbots that hallucinate interest rates or give unverified advice, JAN-PASS is built upon a **zero-authority architectural trust boundary**:
* **Deterministic Rules Engine**: Authoritative eligibility evaluation against verified government compendiums.
* **Concessional Financial Simulator**: Scheme-specific reducing balance EMI, 90% loan vs 10% margin breakdown, and female student interest rebate calculations.
* **Application Readiness Score (ARS)**: Deterministic 0–100 readiness index with 4-pillar subscores (Eligibility, Documents, Financial Feasibility, Branch Routing) and interactive document checklist.
* **Geo-Spatial Partner Locator**: Pure Python Haversine proximity routing to State Channelising Agency (SCA) district offices with data freshness badges.
* **Printable Application Readiness Dossier**: Clean, zero-dependency printable preparation dossier for branch visits.
* **Multilingual Conversational Onboarding**: AI natural language extraction (Hindi, Hinglish, English) constrained strictly to canonical profile population.

---

## 📐 System Architecture & Trust Boundary

```text
                                  ┌────────────────────────┐
                                  │   Untrusted User Input  │
                                  │ (Form / Hinglish Voice) │
                                  └───────────┬────────────┘
                                              │
                                              ▼
                                  ┌────────────────────────┐
                                  │ AI Extraction Pipeline │
                                  │ (Gemini / Offline NLP) │
                                  └───────────┬────────────┘
                                              │
                                              ▼
                                  ┌────────────────────────┐
                                  │ Strict Pydantic Schema │
                                  │   ApplicantProfile     │
                                  └───────────┬────────────┘
                                              │
              ┌───────────────────────────────┴───────────────────────────────┐
              │                                                               │
              ▼                                                               ▼
┌───────────────────────────┐                                   ┌───────────────────────────┐
│ Deterministic Rules Engine │                                   │    Financial Calculator   │
│   • 5 Core NSFDC Schemes  │                                   │ • 90% NSFDC / 10% Margin  │
│   • Evidence Claim Links  │                                   │ • Reducing Balance EMI    │
│   • Uncertainty Handling  │                                   │ • Moratorium Grace Period │
└─────────────┬─────────────┘                                   └─────────────┬─────────────┘
              │                                                               │
              └───────────────────────────────┬───────────────────────────────┘
                                              │
                                              ▼
                                ┌───────────────────────────┐
                                │   ARS & Routing Engines   │
                                │ • 0–100 Readiness Meter   │
                                │ • SCA District Proximity  │
                                │ • Printable Dossier       │
                                └───────────────────────────┘
```

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
* **Node.js** 18+ and **npm**
* **Python** 3.10+ and `pip`

### 1. Start the FastAPI Backend
```powershell
# From the project root directory
$env:PYTHONPATH="services/api"
.\.venv\Scripts\python -m uvicorn app.main:app --reload --port 8000
```
* Backend API runs at: `http://localhost:8000`
* Swagger Interactive Docs: `http://localhost:8000/docs`

### 2. Start the Next.js Frontend
```powershell
# In a new terminal window
npm --workspace=apps/web run dev
```
* Frontend Application runs at: `http://localhost:3000`

---

## 🧪 Automated Testing & Verification

The platform maintains **100% test pass rate across 85 automated unit and integration tests**:

```powershell
# Run all Frontend Tests (Vitest)
npm --workspace=apps/web run test

# Run all Backend Tests (PyTest)
$env:PYTHONPATH="services/api"
.\.venv\Scripts\python -m pytest services/api/tests/ -v

# Verify Next.js Production Build
npm --workspace=apps/web run build
```

---

## 📦 Monorepo Structure

```text
├── apps/
│   └── web/                   # Next.js 14 App Router Accessible Frontend
│       ├── src/app/           # Landing page & Onboarding routes
│       ├── src/components/    # ProfileForm, SchemeResults, FinancialSimulator, ARSScoreCard, PartnerLocator, ReadinessDossier
│       └── tests/             # 20 Vitest unit & component test suites
├── packages/
│   └── contracts/             # Canonical TypeScript schemas shared across services
├── services/
│   └── api/                   # FastAPI Python Deterministic Engine
│       ├── app/engine/        # Rules engine, Financial math, ARS scoring, Spatial router
│       ├── app/routers/       # REST API endpoints & AI extraction router
│       ├── app/seeds/         # Official NSFDC schemes and partner datasets
│       └── tests/             # 65 PyTest unit & persona integration tests
└── docs/                      # Comprehensive architecture, domain models, and SIH compendium
```

---

## ⚖️ Legal & Government Transparency Disclaimer
JAN-PASS is an indicative discovery and readiness preparation platform designed to help beneficiaries prepare their documentation before visiting official State Channelising Agency (SCA) district offices. Final loan approval and subsidy sanctions are determined by the respective State Channelising Agencies and Lending Banks in accordance with official norms.
