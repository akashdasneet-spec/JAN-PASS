"""
JAN-PASS Scheme, Versioned Rules & Evidence Pydantic Schemas
"""

from enum import Enum
from typing import List, Optional, Any
from pydantic import BaseModel, Field

class SchemeCategoryType(str, Enum):
    TERM_LOAN = "Term Loan"
    MICRO_CREDIT = "Micro Credit"
    WOMEN_MICRO_FINANCE = "Women Micro Finance"
    EDUCATION = "Education"

class SchemeSourceReference(BaseModel):
    source_id: str
    source_title: str
    source_url: str
    organization: str
    section_reference: str
    verified_at: str
    confidence_status: str = "VERIFIED_OFFICIAL"

class Scheme(BaseModel):
    scheme_id: str
    scheme_code: str
    official_name: str
    category: SchemeCategoryType
    target_beneficiary: str
    description: str
    is_active: bool = True
    effective_date: str
    source: SchemeSourceReference
    active_rule_set_version: str

class RuleOperator(str, Enum):
    EQUALS = "EQUALS"
    NOT_EQUALS = "NOT_EQUALS"
    LESS_THAN = "LESS_THAN"
    LESS_THAN_OR_EQUAL = "LESS_THAN_OR_EQUAL"
    GREATER_THAN = "GREATER_THAN"
    GREATER_THAN_OR_EQUAL = "GREATER_THAN_OR_EQUAL"
    BETWEEN = "BETWEEN"
    IN_ARRAY = "IN_ARRAY"
    NOT_IN_ARRAY = "NOT_IN_ARRAY"
    AND = "AND"
    OR = "OR"
    NOT = "NOT"

class SchemeRule(BaseModel):
    rule_id: str
    target_field: Optional[str] = None
    operator: Optional[RuleOperator] = None
    expected_value: Optional[Any] = None
    failure_reason: str = "Condition not satisfied"
    is_mandatory: bool = True
    logical_operator: Optional[RuleOperator] = None  # AND, OR, NOT for nested rules
    nested_rules: Optional[List['SchemeRule']] = None

SchemeRule.model_rebuild()

class SchemeRuleSet(BaseModel):
    rule_set_id: str
    scheme_id: str
    rule_set_version: str
    effective_from: str
    effective_until: Optional[str] = None
    source_id: str
    source_verified_at: str
    rules: List[SchemeRule]

class EvidenceClaim(BaseModel):
    evidence_id: str
    scheme_id: str
    source_type: str
    source_title: str
    source_url: str
    source_reference: str
    verified_at: str
    effective_from: str
    claim_text: str

class FinancialParameter(BaseModel):
    parameter_id: str
    scheme_id: str
    min_project_cost: float
    max_project_cost: float
    max_loan_percentage: float = 90.00
    base_interest_rate: float
    female_rebate_percentage: float = 0.00
    max_tenure_years: int
    default_moratorium_months: int
    parameter_version: str
