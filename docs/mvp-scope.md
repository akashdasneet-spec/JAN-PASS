# MVP Scope & Feature Prioritization Matrix

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Target Delivery Date:** September 20, 2026 (SIH Ready)  

---

## 1. Scope Categorization Principles

To guarantee delivery of a high-quality, production-ready system within the ₹0 budget and Sept 2026 deadline, features are strictly triaged into three buckets:

```
┌─────────────────────────────────────────────────────────────┐
│                    MUST HAVE (MVP - Phase 1)                │
│  • Core Scheme Recommender (NSFDC Schemes DB)                │
│  • Deterministic Eligibility Engine (JSON Rules)            │
│  • Concessional Financial Engine (EMI + Moratorium Math)    │
│  • Application Readiness Indicator (0-100 ARS)              │
│  • Document Readiness Checklist & Project Summary Generator  │
│  • Leaflet/OSM Channel Partner Locator (SCAs & PSBs)        │
│  • Conversational Multilingual AI Profile Assistance        │
│  • PDF Readiness Dossier Generator                           │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                   SHOULD HAVE (Phase 2)                     │
│  • PWA Offline Caching & Install Prompt                      │
│  • Voice Input / Speech-to-Text (STT) Integration           │
│  • Regional Language Audio Playback (TTS)                   │
│  • Multi-Scheme Side-by-Side Comparison Tool                │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                    FUTURE / OUT OF SCOPE                    │
│  • Direct Government Portal Database Write Integration      │
│  • Real-time Bank Credit Bureau / CIBIL Pull                │
│  • Native Android APK (Capacitor/React Native)               │
│  • Blockchain-based Certificate Verification                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Detailed Feature Classification

### 1. MUST HAVE (Required for SIH 26092 Submission)
1. **Official Schemes Database:** NSFDC Term Loan (TL), Micro Credit Finance (MCF), Mahila Samriddhi Yojana (MSY), Mahila Kisan Yojana (MKY), Educational Loan Scheme (ELS).
2. **Deterministic Rules Engine:** Auditable TypeScript/Python rules matching income ($\le$ ₹5L), age, caste, project cost, gender, and education.
3. **Concessional Financial Simulator:** Math engine computing NSFDC loan share (up to 90%), margin money (10%), interest (4%-8%), moratorium schedule (3-12 months), and monthly EMI.
4. **Application Readiness Indicator:** Algorithmic composite score ($S_{\text{eligibility}} + S_{\text{document}} + S_{\text{financial}} + S_{\text{partner}}$).
5. **Channel Partner GIS Router:** OpenStreetMap + Leaflet interactive map displaying State Channelising Agencies (SCAs) and bank branches filtered by state/district with fallback badges.
6. **AI Explanation & Profile Assistant:** Gemini API integration for natural language intent extraction and plain-language match explanations with evidence links.
7. **Exportable Readiness Dossier:** Client-side HTML/PDF generation for beneficiaries to print or take to SCA offices.

### 2. SHOULD HAVE (Post-Core Stabilization)
1. **Web PWA Manifest & Service Worker:** Offline capability for matching results and cached financial calculations.
2. **Web Speech API Voice Assistance:** Microphone button enabling spoken profile entry in Hindi and English.
3. **Scheme Comparison Matrix:** Side-by-side comparison of MCF vs. MSY vs. Term Loan.

### 3. FUTURE / EXPLICITLY OUT OF SCOPE
1. **Direct Application Submission APIs:** We will NOT attempt to build synthetic endpoints claiming to disburse loans or write directly to internal government mainframes.
2. **Paid Mapping APIs:** No Google Maps Paid APIs ($0 budget rule). Leaflet + OpenStreetMap + Nominatim geocoding strictly enforced.
3. **Complex Microservices:** Monolithic modular architecture (Next.js + FastAPI) to ensure rapid development and low operational overhead.
