"""
JAN-PASS Canonical Applicant Profile Pydantic Schemas
"""

from enum import Enum
from typing import Generic, TypeVar, Optional, Dict
from pydantic import BaseModel, Field

T = TypeVar("T")

class ValueState(str, Enum):
    KNOWN = "KNOWN"
    UNKNOWN = "UNKNOWN"
    NOT_PROVIDED = "NOT_PROVIDED"
    NOT_APPLICABLE = "NOT_APPLICABLE"
    REQUIRES_VERIFICATION = "REQUIRES_VERIFICATION"

class ValueWrapper(BaseModel, Generic[T]):
    value: Optional[T] = None
    state: ValueState = ValueState.NOT_PROVIDED
    raw_user_input: Optional[str] = None
    confidence: Optional[float] = None

class GenderType(str, Enum):
    MALE = "Male"
    FEMALE = "Female"
    TRANSGENDER = "Transgender"
    OTHER = "Other"

class SocialCategoryType(str, Enum):
    SC = "SC"
    ST = "ST"
    OBC = "OBC"
    GENERAL = "General"

class IdentityDemographicProfile(BaseModel):
    age: ValueWrapper[int] = Field(default_factory=ValueWrapper)
    gender: ValueWrapper[GenderType] = Field(default_factory=ValueWrapper)
    social_category: ValueWrapper[SocialCategoryType] = Field(default_factory=ValueWrapper)
    state: ValueWrapper[str] = Field(default_factory=ValueWrapper)
    district: ValueWrapper[str] = Field(default_factory=ValueWrapper)

class FinancialProfile(BaseModel):
    annual_family_income: ValueWrapper[float] = Field(default_factory=ValueWrapper)
    proposed_project_cost: ValueWrapper[float] = Field(default_factory=ValueWrapper)
    applicant_margin_contribution: ValueWrapper[float] = Field(default_factory=ValueWrapper)

class LifeGoalCategory(str, Enum):
    EDUCATION = "education"
    SELF_EMPLOYMENT = "self_employment"
    BUSINESS_EXPANSION = "business_expansion"
    MICRO_ENTERPRISE = "micro_enterprise"
    LIVELIHOOD = "livelihood"

class CourseLevelType(str, Enum):
    UNDERGRADUATE = "Undergraduate"
    POSTGRADUATE = "Postgraduate"
    VOCATIONAL = "Vocational"
    SCHOOL = "School"

class StudyLocationType(str, Enum):
    INDIA = "India"
    ABROAD = "Abroad"

class EducationProfile(BaseModel):
    student_status: ValueWrapper[bool] = Field(default_factory=ValueWrapper)
    course_level: ValueWrapper[CourseLevelType] = Field(default_factory=ValueWrapper)
    study_location: ValueWrapper[StudyLocationType] = Field(default_factory=ValueWrapper)
    annual_tuition_fee: ValueWrapper[float] = Field(default_factory=ValueWrapper)

class BusinessStageType(str, Enum):
    NEW_IDEA = "New Idea"
    EXISTING_LESS_2_YRS = "Existing Business (< 2 yrs)"
    ESTABLISHED_EXPANSION = "Established Expansion"

class BusinessProfile(BaseModel):
    business_type: ValueWrapper[str] = Field(default_factory=ValueWrapper)
    business_stage: ValueWrapper[BusinessStageType] = Field(default_factory=ValueWrapper)
    proposed_activity: ValueWrapper[str] = Field(default_factory=ValueWrapper)

class DocumentStatus(str, Enum):
    AVAILABLE = "AVAILABLE"
    MISSING = "MISSING"
    NOT_APPLICABLE = "NOT_APPLICABLE"
    NEEDS_VERIFICATION = "NEEDS_VERIFICATION"

class MandatoryDocumentType(str, Enum):
    CASTE_CERTIFICATE = "caste_certificate"
    INCOME_CERTIFICATE = "income_certificate"
    AADHAAR_CARD_PROOF = "aadhaar_card_proof"
    PROJECT_VIABILITY_REPORT = "project_viability_report"
    BANK_PASSBOOK_FIRST_PAGE = "bank_passbook_first_page"
    EDUCATIONAL_ADMISSION_LETTER = "educational_admission_letter"

class ApplicantProfile(BaseModel):
    profile_id: str
    created_at: str
    updated_at: str
    life_goal: LifeGoalCategory
    identity: IdentityDemographicProfile
    financial: FinancialProfile
    education: Optional[EducationProfile] = None
    business: Optional[BusinessProfile] = None
    documents: Dict[MandatoryDocumentType, DocumentStatus] = Field(default_factory=dict)
