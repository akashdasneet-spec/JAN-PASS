# Source-Aware Data Model & Schema Design

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Entity-Relationship Conceptual Model

```
 ┌──────────────────────┐           ┌──────────────────────┐
 │   scheme_sources     │ 1       * │       schemes        │
 ├──────────────────────┼───────────┼──────────────────────┤
 │ id, title, url, date │           │ id, code, name, type │
 └──────────────────────┘           └──────────┬───────────┘
                                               │ 1
                                               │
                                               │ *
                                    ┌──────────┴───────────┐
                                    │   scheme_versions    │
                                    ├──────────────────────┤
                                    │ id, version, status, │
                                    │ effective_date       │
                                    └──────────┬───────────┘
                                               │ 1
                         ┌─────────────────────┼─────────────────────┐
                         │ *                   │ *                   │ *
              ┌──────────┴───────────┐ ┌───────┴──────────────┐ ┌────┴────────────────┐
              │    scheme_rules      │ │ financial_products   │ │document_requirements│
              ├──────────────────────┤ ├──────────────────────┤ ├─────────────────────┤
              │ id, condition_json,  │ │ max_loan, interest,  │ │ doc_type, mandatory,│
              │ operator, priority   │ │ tenure, moratorium   │ │ issuing_authority   │
              └──────────────────────┘ └──────────────────────┘ └─────────────────────┘

 ┌──────────────────────┐           ┌──────────────────────┐
 │       partners       │ 1       * │   partner_locations  │
 ├──────────────────────┼───────────┼──────────────────────┤
 │ id, name, category   │           │ id, latitude,        │
 │ (SCA, PSB, RRB)      │           │ longitude, address   │
 └──────────────────────┘           └──────────┬───────────┘
                                               │ 1
                                               │ *
                                    ┌──────────┴───────────┐
                                    │ partner_status_logs  │
                                    ├──────────────────────┤
                                    │ freshness_badge,     │
                                    │ verification_date    │
                                    └──────────────────────┘
```

---

## 2. Table Specifications & DDL Definitions

### Table 1: `schemes`
```sql
CREATE TABLE schemes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_code VARCHAR(50) UNIQUE NOT NULL, -- e.g., 'NSFDC-TL', 'NSFDC-MCF', 'NSFDC-MSY'
    official_name VARCHAR(255) NOT NULL,
    short_description TEXT NOT NULL,
    target_beneficiary VARCHAR(100) NOT NULL, -- 'SC Entrepreneurs', 'SC Female Entrepreneurs', 'SC Students'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### Table 2: `scheme_sources`
```sql
CREATE TABLE scheme_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_id UUID REFERENCES schemes(id) ON DELETE CASCADE,
    source_title VARCHAR(255) NOT NULL,
    source_url TEXT NOT NULL,
    organization VARCHAR(255) NOT NULL DEFAULT 'NSFDC / MoSJE',
    section_reference VARCHAR(100), -- e.g. 'Section 4.2'
    retrieval_date DATE NOT NULL,
    verification_status VARCHAR(50) DEFAULT 'VERIFIED_OFFICIAL' -- VERIFIED_OFFICIAL | UNCERTAIN | HISTORICAL
);
```

### Table 3: `scheme_rules` (Deterministic Engine Rules)
```sql
CREATE TABLE scheme_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_id UUID REFERENCES schemes(id) ON DELETE CASCADE,
    rule_code VARCHAR(50) NOT NULL,
    target_field VARCHAR(50) NOT NULL, -- 'income', 'caste', 'age', 'project_cost', 'gender'
    operator VARCHAR(20) NOT NULL, -- 'LESSTHAN_EQUAL', 'GREATERTHAN_EQUAL', 'EQUALS', 'IN'
    rule_value_json JSONB NOT NULL, -- e.g. {"max_income": 500000} or {"gender": "Female"}
    priority INT DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE
);
```

### Table 4: `financial_products`
```sql
CREATE TABLE financial_products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_id UUID REFERENCES schemes(id) ON DELETE CASCADE,
    min_project_cost NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    max_project_cost NUMERIC(12, 2) NOT NULL,
    max_loan_percentage NUMERIC(5, 2) NOT NULL DEFAULT 90.00, -- e.g. 90.00%
    base_interest_rate NUMERIC(4, 2) NOT NULL, -- e.g. 8.00% or 6.50%
    female_rebate_percentage NUMERIC(4, 2) DEFAULT 0.00, -- e.g. 0.50% for female students
    max_tenure_years INT NOT NULL, -- e.g. 7 years
    default_moratorium_months INT NOT NULL DEFAULT 6
);
```

### Table 5: `partners` & `partner_locations`
```sql
CREATE TABLE partners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_name VARCHAR(255) NOT NULL, -- e.g., 'Mahatma Phule Backward Classes Development Corporation'
    category VARCHAR(50) NOT NULL, -- 'SCA', 'PSB', 'RRB', 'NBFC-MFI'
    website_url TEXT
);

CREATE TABLE partner_locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id UUID REFERENCES partners(id) ON DELETE CASCADE,
    state VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    office_address TEXT NOT NULL,
    contact_phone VARCHAR(50),
    latitude NUMERIC(10, 7) NOT NULL,
    longitude NUMERIC(10, 7) NOT NULL,
    data_freshness_badge VARCHAR(50) DEFAULT 'VERIFIED_OFFICIAL',
    verification_date DATE NOT NULL
);
```

### Table 6: `readiness_audit_logs`
```sql
CREATE TABLE readiness_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id VARCHAR(100) NOT NULL,
    matched_scheme_id UUID REFERENCES schemes(id),
    computed_readiness_score INT NOT NULL, -- 0-100
    subscore_eligibility INT NOT NULL,
    subscore_document INT NOT NULL,
    subscore_financial INT NOT NULL,
    subscore_partner INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

---

## 3. Data Freshness & Confidence Protocol

Every record returned to the client application carries a standardized metadata envelope:

```json
{
  "scheme_code": "NSFDC-TL",
  "name": "Term Loan Scheme",
  "data_confidence": {
    "status": "VERIFIED_OFFICIAL",
    "source_url": "https://nsfdc.nic.in/en/term-loan-scheme",
    "verified_on": "2026-08-22",
    "confidence_level": 1.0
  }
}
```
