# Canonical Applicant Profile Specification (`ApplicantProfile`)

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Stage:** Stage 2 — Domain Model & Canonical Data Contract  

---

## 1. Value Uncertainty Model (`ValueWrapper<T>`)

To prevent the system from coercing uncertainty into false default values (e.g. converting *"around 5 lakh"* to a rigid number without tracking uncertainty), all optional or user-provided profile fields use the canonical `ValueWrapper<T>` contract:

### Value State Enumeration (`ValueState`)
* `KNOWN`: Field is explicitly verified or provided by the user with certainty.
* `UNKNOWN`: User stated they are unsure or estimate is tentative.
* `NOT_PROVIDED`: Field was omitted by the user during onboarding.
* `NOT_APPLICABLE`: Field is irrelevant for the selected life goal (e.g. business details for a student).
* `REQUIRES_VERIFICATION`: Field provided but requires official document proof (e.g. income certificate).

### TypeScript & JSON Structure
```typescript
export type ValueState = 
  | 'KNOWN' 
  | 'UNKNOWN' 
  | 'NOT_PROVIDED' 
  | 'NOT_APPLICABLE' 
  | 'REQUIRES_VERIFICATION';

export interface ValueWrapper<T> {
  value: T | null;
  state: ValueState;
  raw_user_input?: string; // Optional original natural language snippet
  confidence?: number;     // 0.0 to 1.0 confidence score (for AI extraction)
}
```

---

## 2. Canonical Profile Schema Definition (`ApplicantProfile`)

```typescript
export interface IdentityDemographicProfile {
  age: ValueWrapper<number>;
  gender: ValueWrapper<'Male' | 'Female' | 'Transgender' | 'Other'>;
  social_category: ValueWrapper<'SC' | 'ST' | 'OBC' | 'General'>;
  state: ValueWrapper<string>;
  district: ValueWrapper<string>;
}

export interface FinancialProfile {
  annual_family_income: ValueWrapper<number>;
  proposed_project_cost: ValueWrapper<number>;
  applicant_margin_contribution: ValueWrapper<number>;
}

export type LifeGoalCategory = 
  | 'education' 
  | 'self_employment' 
  | 'business_expansion' 
  | 'micro_enterprise' 
  | 'livelihood';

export interface EducationProfile {
  student_status: ValueWrapper<boolean>;
  course_level: ValueWrapper<'Undergraduate' | 'Postgraduate' | 'Vocational' | 'School'>;
  study_location: ValueWrapper<'India' | 'Abroad'>;
  annual_tuition_fee: ValueWrapper<number>;
}

export interface BusinessProfile {
  business_type: ValueWrapper<string>; // e.g., 'Retail', 'Manufacturing', 'Services', 'Agriculture'
  business_stage: ValueWrapper<'New Idea' | 'Existing Business (< 2 yrs)' | 'Established Expansion'>;
  proposed_activity: ValueWrapper<string>;
}

export type DocumentStatus = 
  | 'AVAILABLE' 
  | 'MISSING' 
  | 'NOT_APPLICABLE' 
  | 'NEEDS_VERIFICATION';

export type MandatoryDocumentType = 
  | 'caste_certificate' 
  | 'income_certificate' 
  | 'aadhaar_card_proof' 
  | 'project_viability_report' 
  | 'bank_passbook_first_page' 
  | 'educational_admission_letter';

export type DocumentReadinessMap = Record<MandatoryDocumentType, DocumentStatus>;

export interface ApplicantProfile {
  profile_id: string;
  created_at: string;
  updated_at: string;
  life_goal: LifeGoalCategory;
  identity: IdentityDemographicProfile;
  financial: FinancialProfile;
  education?: EducationProfile;
  business?: BusinessProfile;
  documents: DocumentReadinessMap;
}
```

---

## 3. Data Minimization Justification Matrix

Every field in `ApplicantProfile` is evaluated against 4 mandatory questions. Unjustified fields are strictly excluded.

| Field Name | 1. Why is this field required? | 2. Which rule uses it? | 3. Which component consumes it? | 4. Can system work without storing it in DB? | Inclusion Decision |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `social_category` | Core requirement of SIH PS 26092 (NSFDC is exclusively for Scheduled Castes). | `caste_category EQUALS 'SC'` | Rules Engine, ARS Score | YES (processed in session) | **INCLUDED** |
| `annual_family_income` | NSFDC scheme ceiling condition. | `annual_family_income <= 500000` | Rules Engine, ARS Score, Evidence Cards | YES (session memory) | **INCLUDED** |
| `proposed_project_cost` | Categorizes project into Micro Credit ($\le$ ₹1.40L) vs Term Loan ($>$ ₹1.40L). | `min_cost < cost <= max_cost` | Rules Engine, Financial Engine | YES (session memory) | **INCLUDED** |
| `gender` | Evaluates Mahila Samriddhi Yojana (4% rate) and ELS 0.5% female rebate. | `gender EQUALS 'Female'` | Rules Engine, Financial Engine | YES | **INCLUDED** |
| `state` & `district` | Locates authorized State Channelising Agency (SCA) & bank branch. | Spatial query `district == location.district` | Partner Routing Engine | YES | **INCLUDED** |
| `documents` (Status) | Computes Document Readiness subscore in ARS. | `ARS_doc_score = count(AVAILABLE)/total` | ARS Engine, Dossier Export | YES | **INCLUDED** |
| *Applicant Aadhaar No.* | None for discovery phase. | None | None | YES | ❌ **EXCLUDED (PII Violation)** |
| *Bank Account / IFSC* | None for discovery phase. | None | None | YES | ❌ **EXCLUDED (PII Violation)** |
| *Full Name / Phone* | None for discovery phase. | None | None | YES | ❌ **EXCLUDED (PII Violation)** |

---

## 4. Zero-PII Enforcement Rule

The system is architected to be **100% functional without collecting or storing Personally Identifiable Information (PII)**.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               FORBIDDEN DATA FIELDS                                    │
│                                                                                        │
│   ✗ Applicant Full Name / Relative Names     ✗ Aadhaar / PAN / Voter ID Numbers        │
│   ✗ Bank Account Number / IFSC Code          ✗ Precise Street Address / House Number   │
│   ✗ Mobile Phone Number / Email Address      ✗ Passwords or Authentication Tokens     │
└────────────────────────────────────────────────────────────────────────────────────────┘
```
