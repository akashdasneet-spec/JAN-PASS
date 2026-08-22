"""
JAN-PASS Schemes API Router (Stage 3.8)
"""

from typing import List, Optional
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel

from app.engine.rules_engine import evaluate_scheme_eligibility
from app.schemas.eligibility import SingleSchemeEligibilityResult
from app.schemas.profile import ApplicantProfile
from app.schemas.scheme import FinancialParameter, Scheme
from app.seeds.seed_loader import (
    get_all_evidence_claims,
    get_all_schemes,
    get_financial_params_by_scheme_id,
    get_ruleset_by_scheme_id,
    get_scheme_by_code,
    get_scheme_by_id,
)

router = APIRouter(prefix="/api/v1/schemes", tags=["Schemes & Eligibility"])


class SchemeDetailResponse(BaseModel):
    scheme: Scheme
    financial_parameters: Optional[FinancialParameter] = None
    rule_set_version: str


class SchemeEvaluationRequest(BaseModel):
    profile: ApplicantProfile


class SchemeEvaluationResponse(BaseModel):
    is_deterministic: bool = True
    ai_assisted: bool = False
    profile_id: str
    evaluated_count: int
    matched_schemes: List[SingleSchemeEligibilityResult]


@router.get("", response_model=List[Scheme])
def list_active_schemes():
    """Returns all active official NSFDC schemes."""
    return get_all_schemes()


@router.get("/{id_or_code}", response_model=SchemeDetailResponse)
def get_scheme_detail(id_or_code: str):
    """Fetches details, financial parameters, and rule version for a specific scheme."""
    scheme = get_scheme_by_code(id_or_code) or get_scheme_by_id(id_or_code)
    if not scheme:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Scheme with identifier '{id_or_code}' not found.",
        )

    fin_params = get_financial_params_by_scheme_id(scheme.scheme_id)
    return SchemeDetailResponse(
        scheme=scheme,
        financial_parameters=fin_params,
        rule_set_version=scheme.active_rule_set_version,
    )


@router.post("/evaluate", response_model=SchemeEvaluationResponse)
def evaluate_profile_against_schemes(req: SchemeEvaluationRequest):
    """
    Evaluates an ApplicantProfile deterministically against all active NSFDC schemes.
    ZERO AI dependencies during rule evaluation.
    """
    all_schemes = get_all_schemes()
    evidence_map = get_all_evidence_claims()
    results: List[SingleSchemeEligibilityResult] = []

    for scheme in all_schemes:
        ruleset = get_ruleset_by_scheme_id(scheme.scheme_id)
        if ruleset:
            res = evaluate_scheme_eligibility(
                profile=req.profile,
                rule_set=ruleset,
                scheme_code=scheme.scheme_code,
                evidence_map=evidence_map,
            )
            results.append(res)

    return SchemeEvaluationResponse(
        is_deterministic=True,
        ai_assisted=False,
        profile_id=req.profile.profile_id,
        evaluated_count=len(results),
        matched_schemes=results,
    )
