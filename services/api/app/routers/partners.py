"""
JAN-PASS Channel Partners & Spatial Router API (Stage 3.8)
"""

from typing import List, Optional
from fastapi import APIRouter, Query

from app.engine.spatial_router import route_and_rank_partners
from app.schemas.partner import (
    PartnerLocationRecord,
    PartnerSpatialQueryRequest,
    PartnerSpatialQueryResponse,
)
from app.seeds.seed_loader import get_all_partners

router = APIRouter(prefix="/api/v1/partners", tags=["Channel Partners & Routing"])


@router.get("", response_model=List[PartnerLocationRecord])
def list_partners():
    """Returns all authorized Channel Partner location records."""
    return get_all_partners()


@router.post("/search", response_model=PartnerSpatialQueryResponse)
def search_and_rank_partners(query: PartnerSpatialQueryRequest):
    """
    Ranks authorized Channel Partners (SCAs & Bank Nodal Branches) by geographic proximity.
    Zero paid mapping APIs.
    """
    all_partners = get_all_partners()
    return route_and_rank_partners(query, all_partners)
