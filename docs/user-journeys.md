# User Journeys & End-to-End Workflows

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## Journey 1: SC Entrepreneur (Micro-Business / Term Loan)

```
[ Step 1: Intent Entry ] 
Applicant visits JAN-PASS landing page or opens PWA.
Input: Selects "Business Loan" or speaks voice prompt: "Mujhe kiraney ki dukan ke liye loan chahiye."
  │
  ▼
[ Step 2: Natural Language / Guided Profile Building ]
System gathers 5 essential parameters via structured input or AI conversation:
  1. Community Category (SC Verified Check)
  2. Annual Family Income (e.g., ₹2,20,000)
  3. Desired Business Project Cost (e.g., ₹3,00,000)
  4. Gender & Age (e.g., Male, 25)
  5. District / Location (e.g., Nagpur, Maharashtra)
  │
  ▼
[ Step 3: Deterministic Rule Execution ]
Rules engine queries verified NSFDC JSON DB:
  - Income <= ₹5,00,000? YES
  - SC Category? YES
  - Project Cost ₹3,00,000 in Term Loan bracket (> ₹1.40L)? YES
  Match Result: NSFDC Term Loan (TL) Scheme matched with 92% Readiness Score.
  │
  ▼
[ Step 4: Explainability & Evidence Card ]
Displays match card with "Why Matched" breakdown + Official Evidence Link (nsfdc.nic.in/en/term-loan).
  │
  ▼
[ Step 5: Concessional Financial Simulation ]
Interactive Financial Engine presents:
  - Project Cost: ₹3,00,000
  - Concessional NSFDC Loan (90%): ₹2,70,000 @ 8% p.a.
  - Applicant Margin (10%): ₹30,000
  - Moratorium Slider: 6 Months (Zero repayment during setup)
  - EMI Preview: ₹4,468/mo for 60 months post-moratorium.
  │
  ▼
[ Step 6: Document Readiness Audit ]
Interactive checklist tests mandatory documents:
  [x] SC Caste Certificate (State issued)
  [x] Income Certificate (Tehsildar issued)
  [ ] Project Viability Report (JAN-PASS provides 1-click template generator)
  [x] Aadhaar & Bank Passbook
  Readiness Bar updates to 88%.
  │
  ▼
[ Step 7: GIS Channel Partner Routing ]
Leaflet/OSM map pinpoints nearest State Channelising Agency (SCA) district office & participating PSB branch:
  - MPBCDC / SCA District Office (Distance: 6.4 km)
  - Status: VERIFIED_OFFICIAL (Address, Nodal Contact Number, Route Directions)
  │
  ▼
[ Step 8: Actionable Route / Export ]
Applicant downloads single-page PDF "JAN-PASS Application Readiness Dossier" and gets 1-click direct link to official PM-SURAJ application portal (`pmsuraj.dosje.gov.in`).
```

---

## Journey 2: SC Student (Educational Loan)

```
[ Step 1: Goal Entry ]
Student selects "Education Loan" -> Inputs course: B.Tech in India, annual fee ₹1,00,000 for 4 years.
  │
  ▼
[ Step 2: Deterministic Rule Execution ]
Rules Engine evaluates:
  - Course Type: Professional / Technical (India)
  - Total Cost: ₹4,00,000 (Within ELS India limit of ₹30.00 Lakh)
  - Income Ceiling Check: Pass
  Match Result: NSFDC Educational Loan Scheme (ELS).
  │
  ▼
[ Step 3: Female Student Bonus Calculation ]
If applicant is female:
  - Base Interest Rate: 4.0%
  - Female Rebate: -0.5%
  - Net Interest Rate: 3.5% p.a.
  │
  ▼
[ Step 4: Education Moratorium Simulator ]
Visualizes course duration (4 years) + 6 months grace period = 4.5 years zero EMI payment during study.
  │
  ▼
[ Step 5: Document & Institution Verification ]
Checklist for Bonafide admission letter, college fee structure document, marksheets, and SC certificate.
  │
  ▼
[ Step 6: Channel Routing ]
Maps local SCA or participating Public Sector Bank (PSB) branch handling educational loans in student's home district.
```

---

## 3. Friction Points & Risk Mitigations

| Journey Stage | Potential Friction Point | JAN-PASS Design Mitigation |
| :--- | :--- | :--- |
| **Profile Building** | User doesn't know exact annual income. | Provide income range slider with visual guidance (e.g., BPL vs < ₹3L vs < ₹5L). |
| **Document Audit** | User lacks formal Business Project Report. | Built-in 1-click Project Summary Generator based on standard trade templates. |
| **Partner Routing** | SCA office location moved or phone unresponsive. | Explicitly label map marker with `VERIFIED_LOCATION` and supply alternative participating bank branch locations. |
