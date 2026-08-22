# Deterministic Rules Engine Specification

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Rules Engine Design & Isolation Principle

The **Rules Engine** is a strictly deterministic module built in pure TypeScript (Frontend/Edge) and Python (Backend). **No generative AI or LLM API calls are executed during rule evaluation.** 

```
                               ┌────────────────────────┐
                               │  Applicant Profile     │
                               │  (Income, Caste, Age,  │
                               │   Project Cost, etc.)  │
                               └───────────┬────────────┘
                                           │
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              DETERMINISTIC RULES ENGINE                                │
│                                                                                        │
│   ┌────────────────────────┐   ┌────────────────────────┐   ┌──────────────────────┐   │
│   │ Rule 1: Caste Check    │───│ Rule 2: Income Ceiling │───│ Rule 3: Cost Ceiling │   │
│   │ (Caste == "SC")        │   │ (Income <= 500,000)    │   │ (Min < Cost <= Max)  │   │
│   └────────────────────────┘   └────────────────────────┘   └──────────────────────┘   │
└──────────────────────────────────────────┬─────────────────────────────────────────────┘
                                           │
                                           ▼
                               ┌────────────────────────┐
                               │   Filtered Schemes &   │
                               │   Readiness Breakdown  │
                               └────────────────────────┘
```

---

## 2. Rule Condition Language (JSON Schema)

Every scheme rule is defined as a declarative condition tree:

```json
{
  "scheme_code": "NSFDC-MSY",
  "scheme_name": "Mahila Samriddhi Yojana",
  "conditions": [
    {
      "field": "caste_category",
      "operator": "EQUALS",
      "value": "SC",
      "failure_reason": "Applicant must belong to the Scheduled Caste community."
    },
    {
      "field": "gender",
      "operator": "EQUALS",
      "value": "Female",
      "failure_reason": "Mahila Samriddhi Yojana is exclusively for SC female entrepreneurs."
    },
    {
      "field": "annual_family_income",
      "operator": "LESS_THAN_OR_EQUAL",
      "value": 500000,
      "failure_reason": "Annual family income exceeds the NSFDC ceiling of ₹5,00,000 p.a."
    },
    {
      "field": "project_cost",
      "operator": "LESS_THAN_OR_EQUAL",
      "value": 125000,
      "failure_reason": "Project cost exceeds the MSY maximum limit of ₹1,25,000."
    }
  ]
}
```

---

## 3. Supported Operators Matrix

| Operator Code | Python/TS Logic | Example Evaluated Expression |
| :--- | :--- | :--- |
| `EQUALS` | `profile[field] == rule_val` | `profile['caste'] == 'SC'` |
| `LESS_THAN_OR_EQUAL` | `profile[field] <= rule_val` | `profile['income'] <= 500000` |
| `GREATER_THAN_OR_EQUAL` | `profile[field] >= rule_val` | `profile['age'] >= 18` |
| `BETWEEN` | `min_val <= profile[field] <= max_val` | `140000 < profile['cost'] <= 5000000` |
| `IN_ARRAY` | `profile[field] in rule_val` | `profile['purpose'] in ['Retail', 'Services']` |

---

## 4. Reference TypeScript Implementation Prototype

```typescript
export interface RuleCondition {
  field: string;
  operator: 'EQUALS' | 'LESS_THAN_OR_EQUAL' | 'GREATER_THAN_OR_EQUAL' | 'BETWEEN' | 'IN_ARRAY';
  value: any;
  failure_reason: string;
}

export interface SchemeDefinition {
  scheme_code: string;
  official_name: string;
  conditions: RuleCondition[];
}

export interface RuleEvaluationResult {
  scheme_code: string;
  is_eligible: boolean;
  score: number; // 0 to 100
  passed_conditions: string[];
  failed_conditions: string[];
}

export function evaluateSchemeEligibility(
  profile: Record<string, any>,
  scheme: SchemeDefinition
): RuleEvaluationResult {
  const passed: string[] = [];
  const failed: string[] = [];

  for (const cond of scheme.conditions) {
    const userVal = profile[cond.field];
    let isSatisfied = false;

    switch (cond.operator) {
      case 'EQUALS':
        isSatisfied = userVal === cond.value;
        break;
      case 'LESS_THAN_OR_EQUAL':
        isSatisfied = Number(userVal) <= Number(cond.value);
        break;
      case 'GREATER_THAN_OR_EQUAL':
        isSatisfied = Number(userVal) >= Number(cond.value);
        break;
      case 'BETWEEN':
        isSatisfied = Number(userVal) >= cond.value[0] && Number(userVal) <= cond.value[1];
        break;
      case 'IN_ARRAY':
        isSatisfied = Array.isArray(cond.value) && cond.value.includes(userVal);
        break;
    }

    if (isSatisfied) {
      passed.push(cond.field);
    } else {
      failed.push(cond.failure_reason);
    }
  }

  const isEligible = failed.length === 0;
  const score = Math.round((passed.length / scheme.conditions.length) * 100);

  return {
    scheme_code: scheme.scheme_code,
    is_eligible: isEligible,
    score: score,
    passed_conditions: passed,
    failed_conditions: failed,
  };
}
```

---

## 5. Auditability & Verification Guarantee

* **100% Deterministic Execution:** The identical input profile will return the identical match result across all environments.
* **Failure Transparency:** If an applicant is rejected for a scheme, JAN-PASS explains *exactly* which condition failed (e.g., "Income of ₹6,50,000 exceeds ₹5,00,000 ceiling"), eliminating user confusion.
