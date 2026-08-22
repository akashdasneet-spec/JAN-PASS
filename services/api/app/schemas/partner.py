"""
JAN-PASS Partner & Spatial GIS Pydantic Schemas
"""

from typing import List, Optional
from pydantic import BaseModel

class PartnerLocationRecord(BaseModel):
    partner_id: str
    partner_name: str
    category: str
    office_address: str
    district: str
    state: str
    contact_phone: Optional[str] = None
    latitude: float
    longitude: float
    supported_scheme_codes: List[str]
    distance_km: Optional[float] = None
    freshness_status: str = "VERIFIED_OFFICIAL"
    verification_date: str

class PartnerSpatialQueryRequest(BaseModel):
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    district: Optional[str] = None
    state: Optional[str] = None
    scheme_code: Optional[str] = None
    max_radius_km: Optional[float] = 50.0

class PartnerSpatialQueryResponse(BaseModel):
    query_timestamp: str
    matched_count: int
    partners: List[PartnerLocationRecord]
    notice: str
