"""
PyTest Test Suite for JAN-PASS Geo-Spatial Channel Partner Router (Stage 3.6)
"""

import pytest
from app.engine.spatial_router import calculate_haversine_distance, route_and_rank_partners
from app.schemas.partner import PartnerLocationRecord, PartnerSpatialQueryRequest


def create_sample_partners_list() -> list[PartnerLocationRecord]:
    """Helper creating sample partner location records."""
    return [
        PartnerLocationRecord(
            partner_id="p_nagpur_sca",
            partner_name="Mahatma Phule SC Development Corp (Nagpur HQ)",
            category="SCA",
            office_address="Civil Lines, Nagpur",
            district="Nagpur",
            state="Maharashtra",
            latitude=21.1458,
            longitude=79.0882,
            supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY"],
            freshness_status="VERIFIED_OFFICIAL",
            verification_date="2026-08-22",
        ),
        PartnerLocationRecord(
            partner_id="p_wardha_sca",
            partner_name="State SC Corporation Branch (Wardha)",
            category="SCA",
            office_address="Station Road, Wardha",
            district="Wardha",
            state="Maharashtra",
            latitude=20.7453,
            longitude=78.6022,
            supported_scheme_codes=["NSFDC-MCF"],
            freshness_status="BRANCH_PHYSICAL_VERIFICATION_REQUIRED",
            verification_date="2026-08-22",
        ),
        PartnerLocationRecord(
            partner_id="p_mumbai_psb",
            partner_name="Bank of India SC Nodal Branch (Mumbai)",
            category="PSB",
            office_address="Fort, Mumbai",
            district="Mumbai",
            state="Maharashtra",
            latitude=18.9388,
            longitude=72.8354,
            supported_scheme_codes=["NSFDC-TL", "NSFDC-ELS"],
            freshness_status="VERIFIED_OFFICIAL",
            verification_date="2026-08-22",
        ),
        PartnerLocationRecord(
            partner_id="p_bhopal_sca",
            partner_name="MP State SC Development Corporation (Bhopal)",
            category="SCA",
            office_address="Arera Hills, Bhopal",
            district="Bhopal",
            state="Madhya Pradesh",
            latitude=23.2599,
            longitude=77.4126,
            supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF", "NSFDC-MSY", "NSFDC-ELS"],
            freshness_status="VERIFIED_OFFICIAL",
            verification_date="2026-08-22",
        ),
    ]


# ============================================================================
# 1. HAVERSINE DISTANCE MATH TESTS
# ============================================================================

def test_haversine_same_point():
    d = calculate_haversine_distance(21.1458, 79.0882, 21.1458, 79.0882)
    assert d == 0.0


def test_haversine_nagpur_to_wardha():
    # Nagpur to Wardha is approximately 68-70 km
    d = calculate_haversine_distance(21.1458, 79.0882, 20.7453, 78.6022)
    assert 65.0 < d < 75.0


# ============================================================================
# 2. PROXIMITY SORTING & RANKING TESTS
# ============================================================================

def test_route_and_rank_by_user_coordinates():
    partners = create_sample_partners_list()
    # User is in Nagpur (21.1458, 79.0882)
    query = PartnerSpatialQueryRequest(
        latitude=21.1458,
        longitude=79.0882,
        max_radius_km=150.0,
    )

    res = route_and_rank_partners(query, partners)

    # Within 150 km: Nagpur (0 km) and Wardha (~68 km)
    assert res.matched_count == 2
    assert res.partners[0].partner_id == "p_nagpur_sca"
    assert res.partners[0].distance_km == 0.0
    assert res.partners[1].partner_id == "p_wardha_sca"
    assert res.partners[1].distance_km > 0.0


# ============================================================================
# 3. SCHEME & STATE FILTER TESTS
# ============================================================================

def test_filter_by_scheme_code():
    partners = create_sample_partners_list()
    # Query for ELS educational loan
    query = PartnerSpatialQueryRequest(
        scheme_code="NSFDC-ELS",
    )

    res = route_and_rank_partners(query, partners)

    # Mumbai PSB and Bhopal SCA support ELS
    assert res.matched_count == 2
    for p in res.partners:
        assert "NSFDC-ELS" in p.supported_scheme_codes


def test_filter_by_state():
    partners = create_sample_partners_list()
    query = PartnerSpatialQueryRequest(
        state="Madhya Pradesh",
    )

    res = route_and_rank_partners(query, partners)

    assert res.matched_count == 1
    assert res.partners[0].state == "Madhya Pradesh"
    assert res.partners[0].district == "Bhopal"


# ============================================================================
# 4. RADIUS BOUNDING & NOTICES
# ============================================================================

def test_radius_bounding_excludes_distant_nodes():
    partners = create_sample_partners_list()
    # User in Nagpur, radius capped to 20 km (excludes Wardha 68 km)
    query = PartnerSpatialQueryRequest(
        latitude=21.1458,
        longitude=79.0882,
        max_radius_km=20.0,
    )

    res = route_and_rank_partners(query, partners)

    assert res.matched_count == 1
    assert res.partners[0].partner_id == "p_nagpur_sca"
    assert "quota allocations" in res.notice
