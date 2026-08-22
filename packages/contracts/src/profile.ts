/**
 * JAN-PASS Canonical Applicant Profile Data Contract
 */

export const ValueState = {
  KNOWN: 'KNOWN',
  UNKNOWN: 'UNKNOWN',
  NOT_PROVIDED: 'NOT_PROVIDED',
  NOT_APPLICABLE: 'NOT_APPLICABLE',
  REQUIRES_VERIFICATION: 'REQUIRES_VERIFICATION',
} as const;
export type ValueState = (typeof ValueState)[keyof typeof ValueState];

export interface ValueWrapper<T> {
  value: T | null;
  state: ValueState;
  raw_user_input?: string;
  confidence?: number;
}

export const GenderType = {
  MALE: 'Male',
  FEMALE: 'Female',
  TRANSGENDER: 'Transgender',
  OTHER: 'Other',
} as const;
export type GenderType = (typeof GenderType)[keyof typeof GenderType];


export const SocialCategoryType = {
  SC: 'SC',
  ST: 'ST',
  OBC: 'OBC',
  GENERAL: 'General',
} as const;
export type SocialCategoryType = (typeof SocialCategoryType)[keyof typeof SocialCategoryType];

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

export const LifeGoalCategory = {
  EDUCATION: 'education',
  HIGHER_EDUCATION: 'education',
  SELF_EMPLOYMENT: 'self_employment',
  BUSINESS_EXPANSION: 'business_expansion',
  MICRO_ENTERPRISE: 'micro_enterprise',
  WOMEN_LIVELIHOOD: 'micro_enterprise',
  AGRO_ALLIED: 'micro_enterprise',
  LIVELIHOOD: 'livelihood',
} as const;
export type LifeGoalCategory = (typeof LifeGoalCategory)[keyof typeof LifeGoalCategory];

export type CourseLevelType = 'Undergraduate' | 'Postgraduate' | 'Vocational' | 'School';
export type StudyLocationType = 'India' | 'Abroad';

export interface EducationProfile {
  student_status: ValueWrapper<boolean>;
  course_level?: ValueWrapper<CourseLevelType>;
  study_location?: ValueWrapper<StudyLocationType>;
  annual_tuition_fee?: ValueWrapper<number>;
  course_type?: ValueWrapper<string>;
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

export type DocumentReadinessMap = Partial<Record<MandatoryDocumentType | string, DocumentStatus | string>>;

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
