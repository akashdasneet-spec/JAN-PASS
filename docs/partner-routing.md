# Geo-Spatial Channel Partner Locator & Routing Specification

**Project:** JAN-PASS — AI-Powered Financial Scheme Discovery & Application Readiness Platform  

---

## 1. Channel Partner Routing Architecture

Because NSFDC dispatches loans through a decentralized network of **State Channelising Agencies (SCAs)**, Public Sector Banks (PSBs), and Regional Rural Banks (RRBs), routing beneficiaries to the correct physical node is vital.

```
[ User Input / Geolocation ]
  (Latitude, Longitude or Selected District)
             │
             ▼
[ Haversine Spatial Proximity Query ]
  Queries `partner_locations` indexed by District and Coordinates
             │
             ▼
[ Filter & Rank Engine ]
  - Filter 1: Matching State & District
  - Filter 2: Scheme Authorization (Does Partner X support Scheme Y?)
  - Rank: Shortest Spatial Distance (km)
             │
             ▼
[ Leaflet.js Vector Map Rendering ]
  Displays interactive Map Pins + Data Freshness Badges
```

---

## 2. Spatial Distance Calculation (Haversine Formula)

To rank local channel partner branches without relying on paid Google Maps Distance Matrix APIs, JAN-PASS implements the Haversine formula on client/server:

$$d = 2 R \cdot \arcsin\left( \sqrt{\sin^2\left(\frac{\Delta \phi}{2}\right) + \cos(\phi_1) \cos(\phi_2) \sin^2\left(\frac{\Delta \lambda}{2}\right)} \right)$$

* $R = 6371 \text{ km}$ (Earth radius)
* $\phi_1, \phi_2$: Latitudes in radians
* $\lambda_1, \lambda_2$: Longitudes in radians

---

## 3. Partner Status Classification Matrix

No fake real-time quota data will ever be generated. Every channel partner pin carries an explicit operational badge:

| Status Code | Visual UI Badge | Technical Meaning | User Guidance Message |
| :--- | :--- | :--- | :--- |
| `VERIFIED_OFFICIAL` | 🟢 Verified SCA HQ | Verified from current official NSFDC/SCA directory. | "Official State/District Office. Open Mon-Fri 10am-5pm." |
| `STALE` | 🟡 Needs Confirmation | Office location verified > 12 months ago; directory re-indexing pending. | "Location verified in 2025. We recommend calling before visiting." |
| `UNAVAILABLE` | 🔴 Quota Exhausted | District SCA office officially declared annual quota filled for Q4. | "Quarterly quota reached. Routed to alternative PSB Branch." |
| `UNKNOWN` | ⚪ Unverified Branch | Partner address sourced from public bank listings; SCA MoU status pending. | "Branch exists. Physical inquiry required regarding NSFDC scheme." |

---

## 4. UI Router Component Specification

```typescript
export interface PartnerLocationRecord {
  id: string;
  partner_name: string;
  category: 'SCA' | 'PSB' | 'RRB';
  address: string;
  district: string;
  state: string;
  contact_phone: string;
  latitude: number;
  longitude: number;
  distance_km?: number;
  freshness_status: 'VERIFIED_OFFICIAL' | 'STALE' | 'UNAVAILABLE' | 'UNKNOWN';
}

export function rankPartnersByProximity(
  userLat: number,
  userLng: number,
  partners: PartnerLocationRecord[]
): PartnerLocationRecord[] {
  return partners
    .map((p) => ({
      ...p,
      distance_km: calculateHaversineDistance(userLat, userLng, p.latitude, p.longitude),
    }))
    .sort((a, b) => (a.distance_km || 0) - (b.distance_km || 0));
}
```
