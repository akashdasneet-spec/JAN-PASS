# JAN-PASS: SIH 26092 Grand Finale Presentation & Jury Playbook

**Problem Statement ID:** 26092  
**Title:** AI-Driven Scheme Matching for Marginalized Entrepreneurs  
**Ministry / Dept:** Ministry of Social Justice and Empowerment (MoSJE) / Department of Social Justice and Empowerment (DoSJE) / NSFDC  
**Platform Name:** **JAN-PASS** (*Jan Pragati Application & Scheme System*)  

---

## 1. Executive Summary (The 60-Second Hook)

> "Over ₹1,000 Crores of concessional credit is allocated annually by NSFDC and State SC Finance Corporations at 4% to 8% interest rates. Yet, eligible Scheduled Caste entrepreneurs often end up borrowing from informal lenders at 36%+ interest rates or having their loan applications stalled due to document deficiencies.
>
> Generic AI chatbots hallucinate interest rates and fail government trust standards. **JAN-PASS** solves this through a **Zero-Authority Architectural Trust Boundary**: an AI conversational assistant that speaks Hindi, Hinglish, and English to guide applicants, backed by a **100% Deterministic Rules Engine, Concessional EMI Calculator, 0–100 Application Readiness Index (ARS), Nearest District SCA Locator, and a Printable Preparation Dossier**."

---

## 2. Core Problem vs JAN-PASS Solution Matrix

| Problem in Current Ecosystem | Generic AI Chatbot Failure | **JAN-PASS Innovation** |
| :--- | :--- | :--- |
| **Complex Eligibility Criteria** (Income ceilings, SC certificate norms, trade ceilings) | Hallucinates eligibility, promises false sanctions. | **Deterministic Rules Engine** linked to versioned official compendiums with clickable evidence citations. |
| **Confusion on Margin Money & Concessions** (90% NSFDC vs 10% Margin) | Miscalculates commercial bank rates (12%+) instead of concessional rates (4–8%). | **Concessional Financial Simulator** with female student rebates (0.5%) and moratorium grace period schedules. |
| **High Branch Rejection Rates** due to missing certificates | Gives unstructured checklists without validation. | **Application Readiness Score (ARS)** (0–100 index) with interactive document checklist and gap analysis. |
| **Offline Channel Friction** (Beneficiaries do not know where the SCA office is) | Points to central Delhi Ministry address. | **Haversine Spatial Router** finding verified district SC Development Corporation branches and contact phones. |
| **Linguistic & Digital Barriers** | Complex English-only portals. | **Conversational Onboarding (Hindi/Hinglish/English)** with offline deterministic fallback. |

---

## 3. Live Demonstration Sequence (3-Minute Walkthrough)

### 🎬 Scene 1: Conversational Onboarding in Hindi/Hinglish
* Go to `/onboarding` $\rightarrow$ Switch to **"Conversational / Chat Mode"**.
* Click sample prompt or speak:  
  * *"Mera naam Ramesh hai, Nagpur se hoon, SC category. Ek chhota repair shop start karna chahta hoon ₹1 Lakh ka, annual income lagbhag 1.8 Lakh hai."*
* **Highlight:** The AI Assistant instantly extracts this into a normalized, canonical `ApplicantProfile` without guessing.

### 🎬 Scene 2: Deterministic Scheme Matching & Evidence Citations
* Click **"Find My Eligible Schemes"**.
* **Highlight:** Deterministic engine immediately identifies `NSFDC-MCF` (Micro Credit Finance) and `NSFDC-TL` as **ELIGIBLE** (Criteria satisfied: SC category, age 26, income ₹1.80L $\le$ ₹3.00L).
* Click on the **Evidence Card** to show official NSFDC source citation and verification timestamp.

### 🎬 Scene 3: Concessional Financial Simulator & Margin Breakdown
* Click **"Simulate Concessional Loan & EMI"**.
* Move the cost slider to ₹1,00,000.
* **Highlight:** Displays 90% NSFDC Loan (₹90,000) vs 10% Beneficiary Margin (₹10,000) at 6.5% interest with reducing monthly EMI and 6-month moratorium.
* Show how the female rebate toggle works for education loans (`NSFDC-ELS`).

### 🎬 Scene 4: Application Readiness Score (ARS) & Document Checklist
* Click **"View Application Readiness (ARS)"**.
* **Highlight:** Shows 0–100 score gauge broken down into 4 subscores (Eligibility 35%, Documents 30%, Financial 20%, Routing 15%).
* Uncheck "Income Certificate" $\rightarrow$ score drops dynamically to 58, and "Missing Tehsildar Income Certificate" appears in the **Key Readiness Gaps** list.

### 🎬 Scene 5: Geo-Spatial Channel Partner Routing
* Click **"Find Local SCA Branch"**.
* **Highlight:** Ranks the nearest authorized *Mahatma Phule SC Development Corporation* office in Nagpur with physical address, contact phone, and `VERIFIED_OFFICIAL` freshness badge.

### 🎬 Scene 6: Printable Preparation Dossier
* Click **"Print Preparation Dossier"**.
* **Highlight:** Opens clean, single-page summary ready for print or PDF download to take to the branch office.

---

## 4. Technical Architecture & Engineering Rigor

1. **Monorepo Stack:** Next.js 14 App Router, TypeScript `@janpass/contracts`, Tailwind CSS, FastAPI Python 3.14 backend, Pydantic v2 schemas.
2. **Deterministic Offline Fallback:** Fully operational with zero cloud dependencies or paid APIs.
3. **85/85 Automated Tests:** 65 backend PyTest tests + 20 frontend Vitest tests (100% green).
4. **DPDP Act & WCAG 2.1 AA Compliance:** No PII persistence, zero Aadhaar storage, accessible contrast ratios ($\ge 12:1$), and keyboard navigation.

---

## 5. Potential Jury Q&A Cheatsheet

**Q: How does your AI ensure it does not hallucinate false loan guarantees?**  
*A: We enforce an architectural trust boundary. The AI model is strictly an extraction parser. All rules, calculations, interest rates, and readiness scores are computed by deterministic Python engines tested against official MoSJE/NSFDC compendiums.*

**Q: Does your system replace bank sanction officers?**  
*A: No. JAN-PASS is an Application Readiness and Discovery platform. Every output includes transparent disclaimers that final sanction authority rests with State Channelising Agencies (SCAs) and participating banks. JAN-PASS ensures applicants arrive at the branch fully prepared, reducing rejection rates.*

**Q: What if the internet is down in rural areas?**  
*A: JAN-PASS is designed with offline fallback capabilities. The entire deterministic matching and NLP extraction engine runs locally on low-cost devices or Common Service Center (CSC) laptops.*
