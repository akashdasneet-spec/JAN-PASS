"""
JAN-PASS Geo-Spatial Channel Partner Router Engine (Stage 3.6)

Pure Python execution engine for spatial proximity ranking, district filtering,
and data freshness badging for State Channelising Agencies (SCAs) and Bank Partners.
ZERO AI dependencies. ZERO paid mapping APIs.
"""

from datetime import datetime, timezone
import math
from typing import List, Optional

from app.schemas.partner import (
    PartnerLocationRecord,
    PartnerSpatialQueryRequest,
    PartnerSpatialQueryResponse,
)

EARTH_RADIUS_KM = 6371.0
MANDATORY_ROUTING_NOTICE = (
    "Partner locations are verified against official NSFDC and State SC Development Corporation "
    "directories. Loan quota allocations and branch operational hours require physical branch confirmation."
)


def calculate_haversine_distance(
    lat1: float,
    lon1: float,
    lat2: float,
    lon2: float,
) -> float:
    """
    Calculates the great-circle distance between two points on Earth in kilometers.
    Uses pure trigonometric math.
    """
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)

    a = (
        math.sin(delta_phi / 2.0) ** 2
        + math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda / 2.0) ** 2
    )
    c = 2.0 * math.atan2(math.sqrt(a), math.sqrt(1.0 - a))
    distance = EARTH_RADIUS_KM * c
    return round(distance, 2)


def route_and_rank_partners(
    query: PartnerSpatialQueryRequest,
    partner_records: List[PartnerLocationRecord],
) -> PartnerSpatialQueryResponse:
    """
    Filters and ranks partner records by distance, district, state, and supported scheme.
    Pure function with zero side-effects.
    """
    filtered: List[PartnerLocationRecord] = []

    has_user_coords = query.latitude is not None and query.longitude is not None
    user_lat = query.latitude if has_user_coords else 0.0
    user_lon = query.longitude if has_user_coords else 0.0
    max_radius = query.max_radius_km if query.max_radius_km is not None else 100.0

    target_district = query.district.strip().upper() if query.district else None
    target_state = query.state.strip().upper() if query.state else None
    target_scheme = query.scheme_code.strip().upper() if query.scheme_code else None

    for partner in partner_records:
        # 1. Scheme Code Filter
        if target_scheme:
            supported = [s.upper() for s in partner.supported_scheme_codes]
            if target_scheme not in supported:
                continue

        # 2. State Filter
        if target_state:
            if partner.state.strip().upper() != target_state:
                continue

        # 3. District Filter (if coordinates not provided)
        if not has_user_coords and target_district:
            if partner.district.strip().upper() != target_district:
                continue

        # 4. Distance Calculation & Radius Filter
        partner_copy = partner.model_copy()
        if has_user_coords:
            dist = calculate_haversine_distance(
                user_lat, user_lon, partner.latitude, partner.longitude
            )
            if dist > max_radius:
                continue
            partner_copy.distance_km = dist
        else:
            partner_copy.distance_km = None

        filtered.append(partner_copy)

    # Sort by distance if coordinates available, else sort by district / name
    if has_user_coords:
        filtered.sort(key=lambda p: p.distance_km if p.distance_km is not None else float("inf"))
    else:
        filtered.sort(key=lambda p: (p.district, p.partner_name))

    return PartnerSpatialQueryResponse(
        query_timestamp=datetime.now(timezone.utc).isoformat(),
        matched_count=len(filtered),
        partners=filtered,
        notice=MANDATORY_ROUTING_NOTICE,
    )
