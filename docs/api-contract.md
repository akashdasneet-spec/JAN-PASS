# REST API Specifications & Boundary Contracts (`APIContract`)

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  

---

## 1. REST API Architecture Principles

1. **Deterministic Endpoint Distinction:** Endpoints explicitly declare whether they are `IS_DETERMINISTIC: TRUE` or `AI_ASSISTED: TRUE`.
2. **Strict Validation:** Request bodies are validated using Pydantic (Backend) and Zod (Frontend). Unexpected fields are rejected.
3. **Standardized Error Envelope:** All errors return a unified RFC 7807 error structure.

---

## 2. API Endpoint Registry

| Method | Endpoint Route | Deterministic? | AI Involved? | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/profile/validate` | `TRUE` | `FALSE` | Validates `ApplicantProfile` schema completeness and returns missing fields. |
| `POST` | `/api/v1/schemes/evaluate` | `TRUE` | `FALSE` | Runs Deterministic Rules Engine against profile and returns matched schemes. |
| `POST` | `/api/v1/financial/calculate` | `TRUE` | `FALSE` | Runs Concessional Financial Engine (EMI, margin, moratorium). |
| `POST` | `/api/v1/ars/calculate` | `TRUE` | `FALSE` | Calculates 0-100 Application Readiness Score and subscore breakdown. |
| `GET` | `/api/v1/schemes` | `TRUE` | `FALSE` | Returns list of active official NSFDC schemes and rule versions. |
| `GET` | `/api/v1/schemes/{id}` | `TRUE` | `FALSE` | Returns detailed scheme metadata, financial parameters, and evidence links. |
| `GET` | `/api/v1/partners` | `TRUE` | `FALSE` | Spatial query returning nearby SCAs and bank branches ranked by distance. |
| `POST` | `/api/v1/ai/parse-profile` | `FALSE` | `TRUE` | Converts natural language voice/text into candidate `ApplicantProfile`. |
| `POST` | `/api/v1/ai/explain` | `FALSE` | `TRUE` | Reformats evaluation result into localized plain-language explanation. |
| `POST` | `/api/v1/dossier/generate` | `TRUE` | `FALSE` | Generates standardized HTML/PDF Application Readiness Dossier. |

---

## 3. Detailed Request/Response Schema Contracts

### 1. `POST /api/v1/schemes/evaluate`
* **Request Payload:**
```json
{
  "profile": {
    "profile_id": "prof_123",
    "life_goal": "micro_enterprise",
    "identity": {
      "social_category": { "value": "SC", "state": "KNOWN" },
      "annual_family_income": { "value": 240000, "state": "KNOWN" },
      "age": { "value": 25, "state": "KNOWN" }
    },
    "financial": {
      "proposed_project_cost": { "value": 300000, "state": "KNOWN" }
    }
  }
}
```
* **Response Payload (200 OK):**
```json
{
  "is_deterministic": true,
  "ai_assisted": false,
  "evaluation_id": "eval_789",
  "matched_schemes": [
    {
      "scheme_code": "NSFDC-TL",
      "status": "REQUIRES_VERIFICATION",
      "rule_set_version": "2026.1.0",
      "passed_rules_count": 3,
      "failed_rules_count": 0,
      "missing_information": []
    }
  ],
  "timestamp": "2026-08-22T19:08:00Z"
}
```

---

## 4. Standardized Error Response Envelope

```json
{
  "type": "https://janpass.gov.in/errors/validation-error",
  "title": "Invalid Applicant Profile Schema",
  "status": 422,
  "detail": "Field 'identity.social_category.value' must be one of ['SC', 'ST', 'OBC', 'General'].",
  "instance": "/api/v1/schemes/evaluate",
  "invalid_params": [
    {
      "name": "identity.social_category.value",
      "reason": "Value 'INVALID_CATEGORY' not in enum."
    }
  ]
}
```
