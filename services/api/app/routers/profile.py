"""
JAN-PASS Profile Validation API Router (Stage 3.8)
"""

from typing import List
from fastapi import APIRouter
from pydantic import BaseModel

from app.schemas.profile import ApplicantProfile, ValueState

router = APIRouter(prefix="/api/v1/profile", tags=["Applicant Profile"])


class ProfileValidationResponse(BaseModel):
    is_valid: bool
    is_complete: bool
    missing_required_fields: List[str]
    uncertain_fields: List[str]
    notice: str


@router.post("/validate", response_model=ProfileValidationResponse)
def validate_profile(profile: ApplicantProfile):
    """
    Validates completeness and uncertainty flags of an ApplicantProfile.
    """
    missing: List[str] = []
    uncertain: List[str] = []

    # Check demographic identity
    if profile.identity.social_category.state in (ValueState.UNKNOWN, ValueState.NOT_PROVIDED):
        missing.append("identity.social_category")
    if profile.identity.age.state in (ValueState.UNKNOWN, ValueState.NOT_PROVIDED):
        missing.append("identity.age")
    elif profile.identity.age.state == ValueState.REQUIRES_VERIFICATION:
        uncertain.append("identity.age")

    # Check financial profile
    if profile.financial.annual_family_income.state in (ValueState.UNKNOWN, ValueState.NOT_PROVIDED):
        missing.append("financial.annual_family_income")
    elif profile.financial.annual_family_income.state == ValueState.REQUIRES_VERIFICATION:
        uncertain.append("financial.annual_family_income")

    if profile.financial.proposed_project_cost.state in (ValueState.UNKNOWN, ValueState.NOT_PROVIDED):
        missing.append("financial.proposed_project_cost")

    is_complete = len(missing) == 0

    return ProfileValidationResponse(
        is_valid=True,
        is_complete=is_complete,
        missing_required_fields=missing,
        uncertain_fields=uncertain,
        notice="Profile validated successfully against JAN-PASS canonical schema.",
    )
