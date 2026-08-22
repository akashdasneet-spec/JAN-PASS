"""
JAN-PASS AI Integration Boundary Pydantic Schemas
"""

from typing import List, Optional
from pydantic import BaseModel
from app.schemas.eligibility import SingleSchemeEligibilityResult
from app.schemas.financial import FinancialResult
from app.schemas.ars import ARSResult

class AIExtractProfileRequest(BaseModel):
    user_input_text: str
    preferred_language: str = "en"
    session_id: str

class CandidateApplicantProfile(BaseModel):
    life_goal: Optional[str] = None
    age_estimated: Optional[int] = None
    gender_estimated: Optional[str] = None
    caste_category_estimated: Optional[str] = None
    annual_family_income_estimated: Optional[float] = None
    proposed_project_cost_estimated: Optional[float] = None
    state_estimated: Optional[str] = None
    district_estimated: Optional[str] = None
    raw_user_input_snippet: str
    confidence_score: float = 0.0

class AIExplainResultRequest(BaseModel):
    eligibility_result: SingleSchemeEligibilityResult
    financial_result: Optional[FinancialResult] = None
    ars_result: Optional[ARSResult] = None
    target_language: str = "en"

class AIExplainResultResponse(BaseModel):
    scheme_code: str
    localized_summary: str
    why_matched_bullets: List[str]
    actionable_next_steps: List[str]
    official_evidence_citation: str
    ai_disclaimer: str
