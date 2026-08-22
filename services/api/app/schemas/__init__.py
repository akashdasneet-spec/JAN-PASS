"""
JAN-PASS Pydantic Schemas Package Init
"""

from app.schemas.profile import ApplicantProfile, ValueWrapper, ValueState
from app.schemas.scheme import Scheme, SchemeRuleSet, SchemeRule, EvidenceClaim, FinancialParameter
from app.schemas.eligibility import SingleSchemeEligibilityResult, EligibilityStatus, EvaluationBatchResult
from app.schemas.financial import FinancialResult, FinancialCalculationInput
from app.schemas.ars import ARSResult, ARSSubscoreDetail
from app.schemas.partner import PartnerLocationRecord, PartnerSpatialQueryRequest, PartnerSpatialQueryResponse
from app.schemas.ai import AIExtractProfileRequest, CandidateApplicantProfile, AIExplainResultRequest, AIExplainResultResponse

__all__ = [
    "ApplicantProfile",
    "ValueWrapper",
    "ValueState",
    "Scheme",
    "SchemeRuleSet",
    "SchemeRule",
    "EvidenceClaim",
    "FinancialParameter",
    "SingleSchemeEligibilityResult",
    "EligibilityStatus",
    "EvaluationBatchResult",
    "FinancialResult",
    "FinancialCalculationInput",
    "ARSResult",
    "ARSSubscoreDetail",
    "PartnerLocationRecord",
    "PartnerSpatialQueryRequest",
    "PartnerSpatialQueryResponse",
    "AIExtractProfileRequest",
    "CandidateApplicantProfile",
    "AIExplainResultRequest",
    "AIExplainResultResponse",
]
