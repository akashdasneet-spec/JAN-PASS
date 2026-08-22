/**
 * JAN-PASS Canonical Applicant Profile Data Contract
 */

export type ValueState = 
  | 'KNOWN' 
  | 'UNKNOWN' 
  | 'NOT_PROVIDED' 
  | 'NOT_APPLICABLE' 
  | 'REQUIRES_VERIFICATION';

export interface ValueWrapper<T> {
  value: T | null;
  state: ValueState;
  raw_user_input?: string;
  confidence?: number;
}

export type GenderType = 'Male' | 'Female' | 'Transgender' | 'Other';
export type SocialCategoryType = 'SC' | 'ST' | 'OBC' | 'General';

export interface IdentityDemographicProfile {
  age: ValueWrapper<number>;
  gender: ValueWrapper<GenderType>;
  social_category: ValueWrapper<SocialCategoryType>;
  state: ValueWrapper<string>;
  district: ValueWrapper<string>;
}

export interface FinancialProfile {
  annual_family_income: ValueWrapper<number>;
  proposed_project_cost: ValueWrapper<number>;
  applicant_margin_contribution: ValueWrapper<number>;
}

export type LifeGoalCategory = 
  | 'education' 
  | 'self_employment' 
  | 'business_expansion' 
  | 'micro_enterprise' 
  | 'livelihood';

export type CourseLevelType = 'Undergraduate' | 'Postgraduate' | 'Vocational' | 'School';
export type StudyLocationType = 'India' | 'Abroad';

export interface EducationProfile {
  student_status: ValueWrapper<boolean>;
  course_level: ValueWrapper<CourseLevelType>;
  study_location: ValueWrapper<StudyLocationType>;
  annual_tuition_fee: ValueWrapper<number>;
}

export type BusinessStageType = 'New Idea' | 'Existing Business (< 2 yrs)' | 'Established Expansion';

export interface BusinessProfile {
  business_type: ValueWrapper<string>;
  business_stage: ValueWrapper<BusinessStageType>;
  proposed_activity: ValueWrapper<string>;
}

export type DocumentStatus = 
  | 'AVAILABLE' 
  | 'MISSING' 
  | 'NOT_APPLICABLE' 
  | 'NEEDS_VERIFICATION';

export type MandatoryDocumentType = 
  | 'caste_certificate' 
  | 'income_certificate' 
  | 'aadhaar_card_proof' 
  | 'project_viability_report' 
  | 'bank_passbook_first_page' 
  | 'educational_admission_letter';

export type DocumentReadinessMap = Record<MandatoryDocumentType, DocumentStatus>;

export interface ApplicantProfile {
  profile_id: string;
  created_at: string;
  updated_at: string;
  life_goal: LifeGoalCategory;
  identity: IdentityDemographicProfile;
  financial: FinancialProfile;
  education?: EducationProfile;
  business?: BusinessProfile;
  documents: DocumentReadinessMap;
}
