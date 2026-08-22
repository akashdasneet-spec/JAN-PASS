# AI Architecture & Safety Boundary Specification

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. AI Safety & Non-Authoritative Mandate

To prevent financial misrepresentation, hallucination, or legal liability, **Generative AI is strictly isolated from core system decision-making.**

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                   STRICT AI BOUNDARY                                   │
│                                                                                        │
│   ALLOWED FOR AI:                                FORBIDDEN FOR AI:                     │
│   ✓ Conversational Intent Extraction             ✗ Determining Scheme Eligibility      │
│   ✓ Multilingual Translation (Hindi/Regional)    ✗ Calculating Interest Rates & EMI    │
│   ✓ Synthesizing Plain-Language Explanations     ✗ Verifying Official Government Rules │
│   ✓ Document Guidance & Clarification            ✗ Modifying Partner/SCA Locations     │
│   ✓ Project Summary Drafting                     ✗ Claiming Loan Approvals             │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Structured Profile Extraction Flow

When a user provides freeform voice or text input (e.g., *"Main Nashik se hoon, computer repair shop kholna chahta hoon 2 lakh budget mein"*), the LLM micro-agent extracts a clean, validated JSON object:

### Gemini Prompt Template (Intent Extraction)
```typescript
export const SYSTEM_PROMPT_INTENT_EXTRACTION = `
You are a structured data extractor for JAN-PASS.
Convert the user's natural language input into a strict JSON profile object.
DO NOT make eligibility decisions or invent numbers not present or implied.

Target JSON Schema:
{
  "business_or_goal": string | null,
  "project_cost": number | null,
  "annual_income": number | null,
  "caste_category": string | null,
  "gender": string | null,
  "district": string | null,
  "state": string | null,
  "is_student": boolean
}
`;
```

---

## 3. Evidence-Backed Explanation Generation

After the **Deterministic Rules Engine** matches a scheme, the LLM is passed the rule execution result and official source citations to generate a localized, friendly explanation:

### Explanation Prompt Guardrails
```typescript
export function buildExplanationPrompt(
  ruleResult: RuleEvaluationResult,
  schemeSource: SchemeSourceMetadata
) {
  return `
You are an empathetic, clear financial guide for JAN-PASS.
Explain why the beneficiary matched with ${ruleResult.scheme_code}.

STRICT CONSTRAINTS:
1. ONLY use the facts provided below. DO NOT add external loan terms or rates.
2. Include the official source citation: "${schemeSource.source_title} (${schemeSource.source_url})".
3. Use simple, non-jargon language.

Rule Evaluation Result: ${JSON.stringify(ruleResult)}
Official Fact Citation: ${JSON.stringify(schemeSource)}
`;
}
```

---

## 4. Complete Fallback Protocol (Zero AI Availability)

If the Gemini API key expires, encounters network timeouts, or exceeds free rate limits (15 RPM), JAN-PASS automatically switches to **Pure Form Mode**:

```
[ Natural Language Input UI ]
          │
          ├──> API Call to Gemini Fails (Timeout / 429 Rate Limit)
          │
          ▼
[ Fallback Mechanism Activated ]
  1. UI displays subtle toast notification: "Voice assistant offline. Using Guided Form."
  2. System renders clean structured input fields (Dropdowns for State, Income Slider, Project Cost Input).
  3. Deterministic Rules Engine & Financial Engine process inputs normally.
  4. Pre-written template strings generate explanations (e.g., "Matched based on Income <= ₹5.00L").
```

**Result:** Zero downtime or degradation of core functionality even if the AI backend is 100% unreachable.
