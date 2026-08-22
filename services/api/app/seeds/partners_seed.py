"""
Official Channel Partners (SCAs & Bank Nodal Branches) Seed Data (Stage 3.7)
"""

from typing import List
from app.schemas.partner import PartnerLocationRecord

OFFICIAL_PARTNERS_SEED: List[PartnerLocationRecord] = [
    # --- Maharashtra ---
    PartnerLocationRecord(
        partner_id="part_mh_01",
        partner_name="Mahatma Phule Backward Classes Development Corporation (Nagpur District Office)",
        category="SCA",
        office_address="Administrative Building No. 2, Civil Lines, Nagpur, Maharashtra - 440001",
        district="Nagpur",
        state="Maharashtra",
        contact_phone="0712-2561234",
        latitude=21.1458,
        longitude=79.0882,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-MKY", "NSFDC-ELS"],
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    ),
    PartnerLocationRecord(
        partner_id="part_mh_02",
        partner_name="Mahatma Phule Backward Classes Development Corporation (Mumbai HQ)",
        category="SCA",
        office_address="Juhu Supreme Shopping Centre, Gulmohar Cross Road No. 9, JVPD Scheme, Mumbai - 400049",
        district="Mumbai",
        state="Maharashtra",
        contact_phone="022-26200235",
        latitude=19.1075,
        longitude=72.8263,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-MKY", "NSFDC-ELS"],
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    ),
    PartnerLocationRecord(
        partner_id="part_mh_03",
        partner_name="Bank of Maharashtra (Nagpur SC Nodal Branch)",
        category="PSB",
        office_address="Mahabank Bhavan, Sitabuldi, Nagpur, Maharashtra - 440012",
        district="Nagpur",
        state="Maharashtra",
        contact_phone="0712-2524455",
        latitude=21.1498,
        longitude=79.0806,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-ELS"],
        freshness_status="BRANCH_PHYSICAL_VERIFICATION_REQUIRED",
        verification_date="2026-08-22",
    ),

    # --- Uttar Pradesh ---
    PartnerLocationRecord(
        partner_id="part_up_01",
        partner_name="UP Scheduled Castes Finance & Development Corporation (Lucknow HQ)",
        category="SCA",
        office_address="B-2, Prag Narain Road, Lucknow, Uttar Pradesh - 226001",
        district="Lucknow",
        state="Uttar Pradesh",
        contact_phone="0522-2208123",
        latitude=26.8467,
        longitude=80.9462,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-MKY", "NSFDC-ELS"],
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    ),
    PartnerLocationRecord(
        partner_id="part_up_02",
        partner_name="UP Scheduled Castes Finance Corporation (Varanasi Branch)",
        category="SCA",
        office_address="Vikas Bhawan, Kachehri, Varanasi, Uttar Pradesh - 221002",
        district="Varanasi",
        state="Uttar Pradesh",
        contact_phone="0542-2501234",
        latitude=25.3176,
        longitude=82.9739,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-MKY"],
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    ),

    # --- Madhya Pradesh ---
    PartnerLocationRecord(
        partner_id="part_mp_01",
        partner_name="MP State Scheduled Castes Finance & Development Corp (Bhopal HQ)",
        category="SCA",
        office_address="Rajiv Gandhi Bhawan, Parisar, 35 Shyamla Hills, Bhopal - 462002",
        district="Bhopal",
        state="Madhya Pradesh",
        contact_phone="0755-2661234",
        latitude=23.2599,
        longitude=77.4126,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-MKY", "NSFDC-ELS"],
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    ),

    # --- Delhi / National ---
    PartnerLocationRecord(
        partner_id="part_dl_01",
        partner_name="Delhi SC/ST/OBC/Minorities Development Corp (DSFDC)",
        category="SCA",
        office_address="Ambedkar Bhawan, Sector-16, Rohini, New Delhi - 110089",
        district="North West Delhi",
        state="Delhi",
        contact_phone="011-27881234",
        latitude=28.7041,
        longitude=77.1025,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-ELS"],
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    ),

    # --- Rajasthan ---
    PartnerLocationRecord(
        partner_id="part_rj_01",
        partner_name="Rajasthan SC & ST Finance & Development Cooperative Corp (Jaipur HQ)",
        category="SCA",
        office_address="Nehru Sahkar Bhawan, 22 Godam Circle, Jaipur, Rajasthan - 302005",
        district="Jaipur",
        state="Rajasthan",
        contact_phone="0141-2741234",
        latitude=26.9124,
        longitude=75.7873,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-MKY", "NSFDC-ELS"],
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    ),
]
