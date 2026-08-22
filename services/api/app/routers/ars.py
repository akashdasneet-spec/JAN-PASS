"""
JAN-PASS ARS Scoring API Router (Stage 3.8)
"""

from typing import Optional
from fastapi import APIRouter
from pydantic import BaseModel

from app.engine.ars_engine import calculate_application_readiness
from app.schemas.ars import ARSResult, ARSWeightConfiguration
from app.schemas.eligibility import SingleSchemeEligibilityResult
from app.schemas.financial import FinancialResult
from app.schemas.partner import PartnerLocationRecord
from app.schemas.profile import ApplicantProfile

router = APIRouter(prefix="/api/v1/ars", tags=["Application Readiness Score (ARS)"])


class CalculateARSRequest(BaseModel):
    eligibility_result: SingleSchemeEligibilityResult
    profile: ApplicantProfile
    financial_result: Optional[FinancialResult] = None
    nearest_partner: Optional[PartnerLocationRecord] = None
    weights: Optional[ARSWeightConfiguration] = None


@router.post("/calculate", response_model=ARSResult)
def calculate_ars(req: CalculateARSRequest):
    """
    Computes explainable 0-100 Application Readiness Score (ARS) and subscore breakdown.
    100% deterministic calculation.
    """
    return calculate_application_readiness(
        eligibility_result=req.eligibility_result,
        profile=req.profile,
        financial_result=req.financial_result,
        nearest_partner=req.nearest_partner,
        weights=req.weights,
    )
