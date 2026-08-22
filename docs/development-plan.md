# Vertical Slice Implementation Strategy & Plan

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Vertical Slice Engineering Principle

Rather than building all frontend pages first or building a detached AI prototype, development is structured into **fully functional vertical slices**. Each slice delivers an end-to-end working capability (Frontend UI + Backend Logic + Database + Tests).

```
  Slice 1: Core Matching ──► Slice 2: Math Engine ──► Slice 3: GIS Router ──► Slice 4: AI & PWA
  ┌───────────────────┐    ┌───────────────────┐    ┌───────────────────┐    ┌───────────────────┐
  │ Profile Form      │    │ Financial UI      │    │ Leaflet Map UI    │    │ Gemini AI Voice   │
  │ Matching Backend  │    │ Loan Math Engine  │    │ Spatial Query     │    │ PWA Manifest      │
  │ NSFDC DB Rules    │    │ Moratorium Calc   │    │ Partner Locations │    │ PDF Dossier       │
  └───────────────────┘    └───────────────────┘    └───────────────────┘    └───────────────────┘
```

---

## 2. Implementation Sequences

### Slice 1: Profile Entry & Deterministic Matching Engine (Core Foundation)
* **Goal:** Allow user to enter income, caste, project cost, age, and get accurate NSFDC scheme matches based on verified rules.
* **Frontend:** Next.js form with income slider, caste selector, project cost input, and scheme result cards.
* **Backend:** FastAPI endpoint `/api/v1/match` running TypeScript/Python deterministic rules engine against seeded PostgreSQL/Supabase NSFDC scheme database.
* **Testing:** PyTest unit tests verifying 100% automated test coverage of defined rule cases and verified boundary conditions.


### Slice 2: Concessional Financial Simulator
* **Goal:** Render dynamic loan math, margin money, interest rate, and moratorium visualization.
* **Frontend:** Interactive slider controls for project cost and moratorium duration, real-time EMI update card.
* **Backend:** Financial engine calculation module (`/api/v1/calculate`) handling reducing balance EMI, NSFDC 90% share, 10% margin, and female interest rebates.
* **Testing:** Math unit tests matching official NSFDC loan tables.

### Slice 3: Geo-Spatial Channel Partner Router
* **Goal:** Display nearest State Channelising Agencies (SCAs) and participating bank branches.
* **Frontend:** Leaflet.js map integration with custom markers and distance ranking cards.
* **Backend:** Proximity query endpoint (`/api/v1/partners`) executing Haversine distance spatial calculations.
* **Testing:** Spatial query unit tests and map rendering checks.

### Slice 4: AI Intent Assistant & Explanation Synthesizer
* **Goal:** Add natural language profile extraction and plain-language match explanations.
* **Backend:** Integration with Google Gemini API free tier using strict Pydantic JSON schema constraints.
* **Fallback:** Verify pure form mode triggers seamlessly when AI API key is omitted.

### Slice 5: Application Readiness Dossier & PWA Polish
* **Goal:** Enable PDF export of Application Readiness Dossier and PWA offline caching.
* **Frontend:** Client-side HTML-to-PDF compilation, `@ducanh2912/next-pwa` service worker configuration.
* **Testing:** Playwright E2E browser tests across desktop and mobile viewports.
