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
| **LLM Prompt Injection** | High | System prompts enforced server-side; strict Pydantic JSON schema parsing; model output validated against deterministic rules before client render. |
| **API Key Leakage** | High | Gemini API keys stored strictly in server-side `.env` variables (`GEMINI_API_KEY`); zero exposure in client-side JS bundles. |
| **DDoS / API Abuse** | Medium | FastAPI Rate-Limiter (`slowapi`) enforcing 10 requests/minute per IP on AI routes, 60 requests/minute on matching engine. |
| **Cross-Site Scripting (XSS)**| Medium | Next.js automatic React string escaping; Content Security Policy (CSP) headers restricting script execution sources. |
| **SQL Injection** | Low | SQLAlchemy ORM parameterized queries; zero raw SQL string concatenations. |
| **CORS Exploitation** | Low | CORS headers locked down exclusively to authorized production frontend domain. |

---

## 3. AI Safety & Input Sanitization Pipeline

```typescript
export function sanitizeUserTextInput(userInput: string): string {
  // 1. Remove potential prompt injection delimiters
  let cleanInput = userInput.replace(/```|{|}|<script>|<\/script>/gi, '');

  // 2. Truncate input length to prevent token flooding attack
  if (cleanInput.length > 300) {
    cleanInput = cleanInput.substring(0, 300);
  }

  return cleanInput.trim();
}
```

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
