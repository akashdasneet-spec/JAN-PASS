# Privacy, Security & Compliance Architecture

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Zero-PII Data Minimization Policy

To comply with the **Digital Personal Data Protection (DPDP) Act 2023** and eliminate privacy risks for marginalized citizens, JAN-PASS operates under a strict **Zero-PII Storage Policy**:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              DATA MINIMIZATION PRINCIPLE                               │
│                                                                                        │
│   WE DO NOT COLLECT / STORE:                     WE ONLY PROCESS (IN-MEMORY / ANONYMOUS):│
│   ✗ Full Name / Relative Names                   ✓ Annual Income Band                  │
│   ✗ Aadhaar / PAN / Caste Cert Numbers           ✓ Age & Gender                        │
│   ✗ Bank Account / IFSC Details                  ✓ Target Business Category            │
│   ✗ Exact Residential Street Address             ✓ State & District Name               │
│   ✗ Mobile Phone Numbers                         ✓ Self-Declared Caste Status (Yes/No)  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Threat Vector & Security Mitigation Matrix

| Security Threat Vector | Risk Level | JAN-PASS Defense Mechanism |
| :--- | :--- | :--- |
| **LLM Prompt Injection & Untrusted AI Outputs** | High | **Architectural Trust Boundary & Strict Schema Validation:** User text and AI output are treated as 100% untrusted. All AI candidate extractions pass strict Pydantic/Zod validation (allowed fields, enums, numeric bounds, string length, unexpected fields). Delimiter stripping alone is NOT relied upon. AI has zero authority over eligibility, rates, or loan terms. |
| **API Key Leakage** | High | Gemini API keys stored strictly in server-side `.env` variables (`GEMINI_API_KEY`); zero exposure in client-side JS bundles. |
| **DDoS / API Abuse** | Medium | FastAPI Rate-Limiter (`slowapi`) enforcing 10 requests/minute per IP on AI routes, 60 requests/minute on matching engine. |
| **Cross-Site Scripting (XSS)**| Medium | Next.js automatic React string escaping; Content Security Policy (CSP) headers restricting script execution sources. |
| **SQL Injection** | Low | SQLAlchemy ORM parameterized queries; zero raw SQL string concatenations. |
| **CORS Exploitation** | Low | CORS headers locked down exclusively to authorized production frontend domain. |

---

## 3. Architectural Trust Boundary & Validation Pipeline

To protect against prompt injection, malicious payloads, and hallucinated fields, JAN-PASS enforces a strict architectural trust boundary:

```
Untrusted User Text / Voice Input
              │
              ▼
    AI Extraction (Gemini)
              │
              ▼
   Strict Schema Validation
 (Field bounds, enums, length,
  unexpected field rejection)
              │
              ▼
  Normalized ApplicantProfile
              │
              ▼
  Deterministic Rules Engine
(Sole authority for eligibility)
```

### Backend Untrusted Input Validation Checks
1. **Allowed Fields Only:** Any extra or unexpected JSON key returned by AI is immediately stripped.
2. **Structure & Type Enforcement:** All fields must match `ValueWrapper<T>` structures.
3. **Enum & Bound Limits:** Caste, Gender, and LifeGoal must strictly match defined `Enum` sets. Age ($18 \le \text{age} \le 100$), income ($\ge 0$), project cost ($\ge 0$) must fall within valid bounds.
4. **String Length & Sanitization:** Raw text snippets capped at 300 characters.
5. **Zero Authority Guarantee:** If AI output attempts to set `eligible = true` or `interest_rate = 8.0`, those fields are ignored and discarded by the backend.


---

## 4. Operational Audit Logging

Every rule evaluation and financial calculation generates an anonymous audit log in the database:

```json
{
  "event_type": "ELIGIBILITY_EVALUATION",
  "timestamp": "2026-08-22T19:05:00Z",
  "matched_scheme": "NSFDC-MCF",
  "calculated_ars": 88,
  "client_ip_hash": "a8f5f167f44f4964e6c998dee827110c",
  "ai_invocation": true,
  "fallback_used": false
}
```
