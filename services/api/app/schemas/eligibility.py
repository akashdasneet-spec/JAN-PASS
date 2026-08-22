"""
JAN-PASS Eligibility Result Pydantic Schemas
"""

from enum import Enum
from typing import List, Any
from pydantic import BaseModel
from app.schemas.scheme import EvidenceClaim

class EligibilityStatus(str, Enum):
    ELIGIBLE = "ELIGIBLE"
    NOT_ELIGIBLE = "NOT_ELIGIBLE"
    INSUFFICIENT_INFORMATION = "INSUFFICIENT_INFORMATION"
    REQUIRES_VERIFICATION = "REQUIRES_VERIFICATION"

class PassedRuleDetail(BaseModel):
    rule_id: str
    target_field: str
    field_value: Any
    evidence: EvidenceClaim

class FailedRuleDetail(BaseModel):
    rule_id: str
    target_field: str
    field_value: Any
    failure_reason: str
    evidence: EvidenceClaim

class MissingInformationDetail(BaseModel):
    target_field: str
    value_state: str
    impact_description: str
    suggested_action: str

class SingleSchemeEligibilityResult(BaseModel):
    scheme_id: str
    scheme_code: str
    status: EligibilityStatus
    rule_set_version: str
    passed_rules: List[PassedRuleDetail]
    failed_rules: List[FailedRuleDetail]
    missing_information: List[MissingInformationDetail]
    verification_requirements: List[str]
    evidence_claims: List[EvidenceClaim]
    evaluation_timestamp: str

class EvaluationBatchResult(BaseModel):
    evaluation_id: str
    profile_id: str
    evaluated_schemes_count: int
    matched_schemes: List[SingleSchemeEligibilityResult]
    timestamp: str
