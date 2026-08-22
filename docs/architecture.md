# System Architecture & Tech Stack Blueprint

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. High-Level Architecture Overview

JAN-PASS utilizes a **Decoupled Architecture with Deterministic Core & AI Interpretation Layer**. The system guarantees that critical financial calculations, eligibility decisions, and partner routing are handled by strict, unit-tested deterministic engines, while natural language understanding and explanation are handled by LLM micro-agents.

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                               CLIENT LAYER (PWA)                                │
│   Next.js 14+ (App Router)  │  TypeScript  │  Tailwind CSS  │  shadcn/ui          │
│   Leaflet.js + OpenStreetMap │  Web Speech API  │  Client-side PDF Generator   │
└──────────────────────────────────────┬──────────────────────────────────────────┘
                                       │ REST / JSON API
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND & LOGIC LAYER                                 │
│                           Python 3.11+ / FastAPI                                │
│                                                                                 │
│  ┌───────────────────────────┐ ┌───────────────────────────┐ ┌────────────────┐ │
│  │ Deterministic Rules Engine│ │   Financial Simulator     │ │ GIS Partner    │ │
│  │ (Eligibility & ARS Score) │ │   (Concessional EMI Math) │ │ Router Engine  │ │
│  └─────────────┬─────────────┘ └─────────────┬─────────────┘ └───────┬────────┘ │
│                │                             │                       │          │
│                └─────────────────────────────┼───────────────────────┘          │
│                                              ▼                                  │
│                             ┌───────────────────────────────────┐               │
│                             │   AI Gateway (Gemini API Free)    │               │
│                             │   • Intent Extraction             │               │
│                             │   • Evidence Card Synthesizer     │               │
│                             │   • Multilingual Translation      │               │
│                             └───────────────────────────────────┘               │
└──────────────────────────────────────┬──────────────────────────────────────────┘
                                       │ SQLAlchemy ORM
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                DATA STORAGE LAYER                               │
│                         PostgreSQL (Supabase Free Tier)                         │
│                                                                                 │
│   • Schemes & Versioned Rules    • Authorized SCA/Bank GIS Records               │
│   • Document Requirements Schema • Audit Logs & Evidence Sources                │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Technology Stack Justification

| Layer | Chosen Technology | Rationale & Zero-Cost Compliance |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 14+ (React/TS)** | SSR/SSG capabilities for performance, built-in API routes, native PWA support via `@ducanh2912/next-pwa`. |
| **UI Component Library** | **Tailwind CSS + shadcn/ui** | Highly accessible (Radix UI primitives), accessible contrast ratios, zero runtime overhead, mobile-first design. |
| **Backend API** | **Python (FastAPI)** | High performance, async execution, Pydantic data validation, native integration with data science libraries and Gemini SDK. |
| **Database** | **PostgreSQL (Supabase)** | Robust relational schema support, free tier (500MB DB), JSONB support for dynamic rule specifications, built-in Row Level Security. |
| **Mapping Engine** | **Leaflet.js + OpenStreetMap** | 100% Free & Open Source ($0 cost), lightweight JS library, vector tile rendering, zero Google Maps API key dependency. |
| **AI LLM Engine** | **Google Gemini API (Flash/Pro)** | High speed, generous free tier rate limits (15 RPM / 1M TPM), excellent multilingual Hindi/Indian language comprehension. |
| **Deployment Infrastructure**| **Vercel (FE) + Render / Railway (BE)** | Free tier deployment with SSL certificates, continuous integration via GitHub. |

---

## 3. Key Operational Rules & Fallback Strategies

1. **AI Decoupling Principle:**  
   If Gemini API experiences rate limits, downtime, or timeouts, the client UI gracefully falls back to structured drop-down forms. The Rules Engine and Financial Engine continue to work at 100% efficiency.
2. **Data Integrity Principle:**  
   All scheme definitions are version-controlled in the database with `effective_date`, `verified_by`, and `source_url`. The LLM is never allowed to inject new scheme rules into the runtime state.
3. **Stateless Privacy Principle:**  
   No Personally Identifiable Information (PII) such as Aadhaar numbers or bank account numbers are required or stored in the database.
