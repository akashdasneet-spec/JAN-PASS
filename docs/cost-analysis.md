# Zero-Budget Development & Infrastructure Cost Breakdown

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  
**Target Development & Hosting Budget:** ₹0 (Zero INR)  

---

## 1. Dependency Cost Matrix

| Infrastructure Layer | Technology Selected | Tier / Usage Limit | Cost Status | Risk & Free Limit Threshold |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend Hosting** | Vercel Starter | Unlimited bandwidth (100GB/mo), SSL included | `FREE` | Exceeding 100GB bandwidth $\rightarrow$ static export fallback. |
| **Backend API Hosting** | Render / Railway Free | 750 free instance hours / month | `FREE` | Cold start latency (20s) on free tier $\rightarrow$ lightweight keep-alive ping. |
| **Database** | Supabase PostgreSQL | 500 MB database, 50,000 monthly active users | `FREE` | Database auto-pauses after 1 week inactivity $\rightarrow$ automated daily cron trigger. |
| **AI LLM Gateway** | Google Gemini API (Flash/Pro) | 15 Requests/Min (RPM), 1,000,000 Tokens/Min (TPM) | `FREE WITH LIMITS` | Exceeding 15 RPM $\rightarrow$ instant fallback to Pure Form Mode. |
| **Maps & GIS Tile Server** | OpenStreetMap + Leaflet.js | Unlimited tile requests for low-medium traffic | `FREE` | OSM tile rate limits $\rightarrow$ local tile caching or CartoDB free tiles. |
| **Geocoding API** | OpenStreetMap Nominatim | 1 request / second limit | `FREE WITH LIMITS` | Pre-geocoded local database seed tables eliminate live Nominatim calls. |
| **PDF Generation** | Client-side `html2pdf.js` | 100% Client-side execution | `FREE` | Zero server-side rendering cost. |
| **Code Repository / CI** | GitHub Free | 2,000 Action minutes / month | `FREE` | Ample for unit & Playwright testing. |

---

## 2. Explicitly Rejected Paid Dependencies

1. **Google Maps Platform API (JavaScript Maps / Places / Distance Matrix):**  
   * *Status:* `NOT RECOMMENDED`  
   * *Reason:* Requires credit card, billing risks, pay-per-request pricing.  
   * *Replacement:* Leaflet.js + OpenStreetMap.
2. **Paid LLM Providers (OpenAI GPT-4, Claude 3.5 Sonnet):**  
   * *Status:* `NOT RECOMMENDED`  
   * *Reason:* Requires paid API credits.  
   * *Replacement:* Gemini API Free Tier.
3. **Paid Credit Bureau APIs (CIBIL / Experian):**  
   * *Status:* `NOT RECOMMENDED`  
   * *Reason:* Highly expensive enterprise MoUs.  
   * *Replacement:* Self-declared applicant credit readiness checklist.

---

## 3. Total Financial Commitment Summary

$$\text{Total Project Expenditure} = \mathbf{\text{₹}0.00}$$
