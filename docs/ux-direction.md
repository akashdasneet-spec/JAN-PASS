# UX Direction & Visual Identity Specification

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Visual Brand Philosophy

JAN-PASS avoids the cluttered, outdated look of traditional government portals while rejecting overly flashy commercial bank aesthetics. The design language is:

* **Trustworthy & Authoritative:** Clean typography, official evidence badges, calm color palette.
* **Accessible & Inclusive:** High contrast, legible fonts, large touch targets (48px minimum), low-literacy friendly.
* **Financially Credible:** Clear numeric breakdowns, explicit source citations, transparent formulas.
* **Modern Indian Identity:** Subtle public-service motif using deep slate blue, warm emerald, and saffron accent highlights.

---

## 2. Design System & Palette Specification

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           COLOR SYSTEM MATRIX                           │
│                                                                         │
│   Primary (Government Blue):     #1E3A8A  (Tailwind blue-900)          │
│   Secondary (Growth Emerald):    #047857  (Tailwind emerald-700)       │
│   Accent (Saffron Warmth):       #D97706  (Tailwind amber-600)         │
│   Background (Calm Slate):       #F8FAFC  (Tailwind slate-50)          │
│   Card Surface:                  #FFFFFF  (Pure White)                   │
│   Text Primary:                  #0F172A  (Tailwind slate-900)         │
│   Text Muted:                    #475569  (Tailwind slate-600)         │
│   Verified Badge:                #064E3B  (Tailwind emerald-900)       │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Core Component Layout Guidelines

### 1. Evidence Card Component
Every matched scheme card features an expandable **Official Evidence Panel**:

```
┌────────────────────────────────────────────────────────────────┐
│  🟢 NSFDC Term Loan Scheme                       [ARS: 92%]   │
│  Concessional Credit for SC Micro-Enterprises                  │
│────────────────────────────────────────────────────────────────│
│  Loan Limit: Up to ₹50.00 Lakhs  │ Interest: 8.0% p.a.          │
│  Margin Money: 10%               │ Moratorium: 6 Months          │
│────────────────────────────────────────────────────────────────│
│  ▼ Official Source Evidence                                    │
│  📜 NSFDC Compendium 2026, Section 3.1                         │
│  🔗 https://nsfdc.nic.in/en/term-loan-scheme                   │
│  📅 Last Verified: Aug 22, 2026                                │
└────────────────────────────────────────────────────────────────┘
```

### 2. Financial Simulator Slider Component
* Large interactive drag handles for project cost and moratorium months.
* Real-time updating numbers showing:
  * **NSFDC Loan (90%):** Prominent Emerald text.
  * **Beneficiary Contribution (10%):** Amber accent text.
  * **Monthly EMI:** Large 24px bold text.

### 3. Application Readiness Meter
* Radial or linear progress bar (0-100) with color transition:
  * 0 - 49: Amber (`Needs Document Work`)
  * 50 - 79: Blue (`Good Progress`)
  * 80 - 100: Emerald (`High Application Readiness`)

---

## 4. Mobile & Low-Literacy Usability Guidelines

1. **Touch Targets:** All buttons, radio pills, and map markers must have a minimum clickable area of **48x48 pixels**.
2. **Icon Guidance:** Paired text with recognizable icons (e.g., 🎓 for Education, 🚜 for Agriculture, 🏪 for Shops).
3. **Language Switcher:** Floating top-right button with explicit native script tags: `English` | `हिंदी` | `मराठी` | `தமிழ்`.
4. **Contrast Assurance:** Text-to-background contrast ratio tested to be $\ge 7:1$ for body copy.
