# Milestone Roadmap & Timeline (Target: September 20, 2026)

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Current Date:** August 22, 2026  
**Target Delivery Date:** September 20, 2026 (29 Days Available)  

---

## 1. Milestone Timeline Overview

```
[ Aug 22 - Aug 25 ] ──► Milestone 1: Architecture Freeze & Verified Seed DB
[ Aug 26 - Sep 01 ] ──► Milestone 2: Core Vertical Slice 1 (Deterministic Rules Engine & Matching UI)
[ Sep 02 - Sep 06 ] ──► Milestone 3: Core Vertical Slice 2 & 3 (Financial Simulator & GIS Router)
[ Sep 07 - Sep 11 ] ──► Milestone 4: Core Vertical Slice 4 & 5 (AI Integration & PDF Dossier)
[ Sep 12 - Sep 15 ] ──► Milestone 5: Full QA, E2E Testing, WCAG AA Accessibility Audit
[ Sep 16 - Sep 20 ] ──► Milestone 6: SIH Presentation Materials, Video Walkthrough & Deployment
```

---

## 2. Milestone Deliverables Breakdown

### Milestone 1: Architecture Freeze & Seed Database (Aug 22 - Aug 25)
* [x] Complete 24 architectural design documents under `docs/`.
* [ ] Setup Next.js + FastAPI + PostgreSQL (Supabase) project repository.
* [ ] Seed official verified NSFDC schemes JSON data (TL, MCF, MSY, MKY, ELS).

### Milestone 2: Vertical Slice 1 — Matching Engine (Aug 26 - Sep 01)
* [ ] Implement pure TypeScript/Python deterministic rules engine.
* [ ] Build Next.js profile entry UI and scheme discovery cards.
* [ ] Pass 100% unit test coverage for scheme matching logic.

### Milestone 3: Vertical Slice 2 & 3 — Math & GIS (Sep 02 - Sep 06)
* [ ] Implement Concessional Financial Engine (loan principal, margin money, 4-8% interest, moratorium, reducing EMI).
* [ ] Integrate Leaflet.js + OpenStreetMap with Haversine distance ranking for State Channelising Agencies (SCAs).

### Milestone 4: Vertical Slice 4 & 5 — AI & Dossier (Sep 07 - Sep 11)
* [ ] Integrate Gemini API for natural language profile extraction and evidence explanations.
* [ ] Build Application Readiness Score (ARS) calculation and Document Readiness Checklist.
* [ ] Implement 1-click PDF Application Readiness Dossier export.

### Milestone 5: Quality Assurance & Polish (Sep 12 - Sep 15)
* [ ] Playwright E2E browser test runs across mobile/desktop.
* [ ] Accessibility (WCAG 2.1 AA) contrast and ARIA label verification.
* [ ] Verify seamless offline/AI-failure fallback.

### Milestone 6: SIH Readiness & Deployment (Sep 16 - Sep 20)
* [ ] Production deployment on Vercel + Render.
* [ ] Record 3-minute high-fidelity video walkthrough for SIH evaluation.
* [ ] Prepare SIH slide deck and project documentation dossier.
