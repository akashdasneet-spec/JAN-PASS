'use client';

import React, { useState } from 'react';
import {
  ApplicantProfile,
  GenderType,
  INDIAN_STATES,
  INDIAN_UNION_TERRITORIES,
  LifeGoalCategory,
  SocialCategoryType,
  ValueState,
} from '@janpass/contracts';

import {
  User,
  MapPin,
  IndianRupee,
  Briefcase,
  AlertCircle,
  Sparkles,
  FormInput,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { ConversationalOnboarding } from './conversational-onboarding';

interface ProfileFormProps {
  onSubmit: (profile: ApplicantProfile) => void;
  isLoading: boolean;
}

const PRELOADED_PERSONAS = [
  {
    name: 'Ramesh (Nagpur)',
    tagline: 'Micro-Entrepreneur • ₹1.00L Workshop',
    profile: {
      social_category: SocialCategoryType.SC,
      age: 26,
      gender: GenderType.MALE,
      state: 'Maharashtra',
      district: 'Nagpur',
      income_mode: 'KNOWN',
      annual_income: 180000,
      life_goal: LifeGoalCategory.MICRO_ENTERPRISE,
      project_cost: 100000,
      applicant_margin: 10000,
      docs: { caste_certificate: 'AVAILABLE', income_certificate: 'AVAILABLE', aadhaar_card_proof: 'AVAILABLE', project_viability_report: 'AVAILABLE', bank_passbook_first_page: 'AVAILABLE' }
    }
  },
  {
    name: 'Savitri (Varanasi)',
    tagline: 'Women Entrepreneur • ₹1.25L Tailoring',
    profile: {
      social_category: SocialCategoryType.SC,
      age: 38,
      gender: GenderType.FEMALE,
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      income_mode: 'KNOWN',
      annual_income: 240000,
      life_goal: LifeGoalCategory.MICRO_ENTERPRISE,
      project_cost: 125000,
      applicant_margin: 12500,
      docs: { caste_certificate: 'AVAILABLE', income_certificate: 'AVAILABLE', aadhaar_card_proof: 'AVAILABLE', project_viability_report: 'AVAILABLE', bank_passbook_first_page: 'AVAILABLE' }
    }
  },
  {
    name: 'Priya (Bhopal)',
    tagline: 'SC Student • ₹4.00L B.Tech Loan',
    profile: {
      social_category: SocialCategoryType.SC,
      age: 21,
      gender: GenderType.FEMALE,
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      income_mode: 'KNOWN',
      annual_income: 300000,
      life_goal: LifeGoalCategory.EDUCATION,
      project_cost: 400000,
      applicant_margin: 40000,
      docs: { caste_certificate: 'AVAILABLE', income_certificate: 'AVAILABLE', aadhaar_card_proof: 'AVAILABLE', project_viability_report: 'AVAILABLE', bank_passbook_first_page: 'AVAILABLE' }
    }
  },
  {
    name: 'Suresh (Uncertain)',
    tagline: 'Income Unknown • Preserves Uncertainty',
    profile: {
      social_category: SocialCategoryType.SC,
      age: 29,
      gender: GenderType.MALE,
      state: 'Maharashtra',
      district: 'Wardha',
      income_mode: 'UNKNOWN',
      annual_income: 0,
      life_goal: LifeGoalCategory.MICRO_ENTERPRISE,
      project_cost: 100000,
      applicant_margin: 10000,
      docs: { caste_certificate: 'AVAILABLE', income_certificate: 'MISSING', aadhaar_card_proof: 'AVAILABLE', project_viability_report: 'MISSING', bank_passbook_first_page: 'AVAILABLE' }
    }
  }
];

export const ProfileForm: React.FC<ProfileFormProps> = ({ onSubmit, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'guided' | 'chat'>('guided');
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [socialCategory, setSocialCategory] = useState<SocialCategoryType>(SocialCategoryType.SC);
  const [age, setAge] = useState<number>(25);
  const [gender, setGender] = useState<GenderType>(GenderType.MALE);
  const [stateName, setStateName] = useState<string>('Maharashtra');
  const [districtName, setDistrictName] = useState<string>('Nagpur');

  const [incomeMode, setIncomeMode] = useState<'KNOWN' | 'UNKNOWN' | 'REQUIRES_VERIFICATION'>('KNOWN');
  const [annualIncome, setAnnualIncome] = useState<number>(200000);

  const [lifeGoal, setLifeGoal] = useState<LifeGoalCategory>(LifeGoalCategory.MICRO_ENTERPRISE);
  const [projectCost, setProjectCost] = useState<number>(100000);
  const [applicantMargin, setApplicantMargin] = useState<number>(10000);

  const [documentsState, setDocumentsState] = useState<Record<string, string>>({
    caste_certificate: 'AVAILABLE',
    income_certificate: 'AVAILABLE',
    aadhaar_card_proof: 'AVAILABLE',
    project_viability_report: 'AVAILABLE',
    bank_passbook_first_page: 'AVAILABLE',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const loadPreloadedPersona = (persona: typeof PRELOADED_PERSONAS[0]) => {
    setSocialCategory(persona.profile.social_category);
    setAge(persona.profile.age);
    setGender(persona.profile.gender);
    setStateName(persona.profile.state);
    setDistrictName(persona.profile.district);
    setIncomeMode(persona.profile.income_mode as any);
    setAnnualIncome(persona.profile.annual_income);
    setLifeGoal(persona.profile.life_goal);
    setProjectCost(persona.profile.project_cost);
    setApplicantMargin(persona.profile.applicant_margin);
    setDocumentsState(persona.profile.docs);
    setCurrentStep(4);
  };

  const validateStep = (step: number): boolean => {
    const errs: Record<string, string> = {};

    if (step === 1) {
      if (!age || age < 18 || age > 90) {
        errs.age = 'Age must be between 18 and 90 years.';
      }
    } else if (step === 2) {
      if (!stateName.trim()) errs.stateName = 'State is required.';
      if (!districtName.trim()) errs.districtName = 'District name is required.';
    } else if (step === 3) {
      if (incomeMode === 'KNOWN' && (!annualIncome || annualIncome < 0)) {
        errs.annualIncome = 'Please provide a valid annual family income amount.';
      }
    } else if (step === 4) {
      if (!projectCost || projectCost <= 0) {
        errs.projectCost = 'Project cost must be greater than zero.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(4, prev + 1));
    }
  };

  const handlePrev = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    let finalIncomeState: ValueState = ValueState.KNOWN;
    let finalIncomeValue: number | null = annualIncome;

    if (incomeMode === 'UNKNOWN') {
      finalIncomeState = ValueState.UNKNOWN;
      finalIncomeValue = null;
    } else if (incomeMode === 'REQUIRES_VERIFICATION') {
      finalIncomeState = ValueState.REQUIRES_VERIFICATION;
    }

    const canonicalProfile: ApplicantProfile = {
      profile_id: `prof_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      life_goal: lifeGoal,
      identity: {
        social_category: { value: socialCategory, state: ValueState.KNOWN },
        age: { value: age, state: ValueState.KNOWN },
        gender: { value: gender, state: ValueState.KNOWN },
        state: { value: stateName.trim(), state: ValueState.KNOWN },
        district: { value: districtName.trim(), state: ValueState.KNOWN },
      },
      financial: {
        annual_family_income: { value: finalIncomeValue, state: finalIncomeState },
        proposed_project_cost: { value: projectCost, state: ValueState.KNOWN },
        applicant_margin_contribution: { value: applicantMargin, state: ValueState.KNOWN },
      },
      education: {
        student_status: { value: lifeGoal === LifeGoalCategory.EDUCATION, state: ValueState.KNOWN },
        course_type: {
          value: lifeGoal === LifeGoalCategory.EDUCATION ? 'PROFESSIONAL' : null,
          state: lifeGoal === LifeGoalCategory.EDUCATION ? ValueState.KNOWN : ValueState.NOT_PROVIDED,
        },
      },
      documents: documentsState,
    };

    onSubmit(canonicalProfile);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Mode Switch Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab('guided')}
          className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === 'guided'
              ? 'border-gov-blue text-gov-blue bg-white'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <FormInput className="w-4 h-4" />
          <span>Guided Step-by-Step Form</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === 'chat'
              ? 'border-gov-blue text-gov-blue bg-white'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Conversational / Chat Mode</span>
        </button>
      </div>

      {/* 1-Click Preloaded Persona Bar */}
      <div className="p-3 bg-amber-50/70 border-b border-amber-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-bold text-amber-950">
          <Zap className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
          <span>Quick Demo Personas:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRELOADED_PERSONAS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => loadPreloadedPersona(p)}
              className="bg-white hover:bg-amber-100 text-slate-800 px-2.5 py-1 rounded border border-amber-300 font-medium transition-colors"
              title={p.tagline}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'chat' ? (
        <ConversationalOnboarding onSubmit={onSubmit} isLoading={isLoading} />
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-8">
          {/* Progress Indicator */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
              <span>Step {currentStep} of 4</span>
              <span>
                {currentStep === 1 && 'Personal Background'}
                {currentStep === 2 && 'Location & Geography'}
                {currentStep === 3 && 'Financial Status'}
                {currentStep === 4 && 'Target Goal & Documents'}
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gov-blue h-full transition-all duration-300"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          {/* STEP 1: Personal Background */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <User className="w-4 h-4 text-gov-blue" />
                <span>About You</span>
              </h2>

              <div>
                <label htmlFor="social-category" className="block text-xs font-semibold text-slate-700 mb-1">
                  Social Category
                </label>
                <select
                  id="social-category"
                  value={socialCategory}
                  onChange={(e) => setSocialCategory(e.target.value as SocialCategoryType)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                >
                  <option value={SocialCategoryType.SC}>Scheduled Caste (SC) — Primary Target</option>
                  <option value={SocialCategoryType.ST}>Scheduled Tribe (ST)</option>
                  <option value={SocialCategoryType.OBC}>Other Backward Class (OBC)</option>
                  <option value={SocialCategoryType.GENERAL}>General Category</option>
                </select>
                <p className="text-xs text-slate-500 mt-1">
                  MoSJE and NSFDC concessional loan schemes prioritize eligible SC beneficiaries.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="age-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    Age (Years)
                  </label>
                  <input
                    id="age-input"
                    type="number"
                    min={18}
                    max={90}
                    value={age || ''}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                  />
                  {errors.age && <p className="text-xs text-red-600 mt-1">{errors.age}</p>}
                </div>

                <div>
                  <label htmlFor="gender-select" className="block text-xs font-semibold text-slate-700 mb-1">
                    Gender
                  </label>
                  <select
                    id="gender-select"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as GenderType)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                  >
                    <option value={GenderType.MALE}>Male</option>
                    <option value={GenderType.FEMALE}>Female (Eligible for MSY, MKY & Concessional Rebates)</option>
                    <option value={GenderType.TRANSGENDER}>Transgender</option>
                    <option value={GenderType.OTHER}>Other</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Location */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gov-blue" />
                <span>Your Location</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="state-select" className="block text-xs font-semibold text-slate-700 mb-1">
                    State / Union Territory
                  </label>
                  <select
                    id="state-select"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                  >
                    <optgroup label="States (28)">
                      {INDIAN_STATES.map((loc) => (
                        <option key={loc.code} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Union Territories (8)">
                      {INDIAN_UNION_TERRITORIES.map((loc) => (
                        <option key={loc.code} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>

                </div>

                <div>
                  <label htmlFor="district-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    District Name
                  </label>
                  <input
                    id="district-input"
                    type="text"
                    value={districtName}
                    onChange={(e) => setDistrictName(e.target.value)}
                    placeholder="e.g. Nagpur, Varanasi, Bhopal"
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                  />
                  {errors.districtName && <p className="text-xs text-red-600 mt-1">{errors.districtName}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Financial Background */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-gov-blue" />
                <span>Financial Background</span>
              </h2>

              <div className="space-y-3">
                <label className="block text-xs font-semibold text-slate-700">
                  Annual Family Income Knowledge
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <label
                    className={`p-3 border rounded-lg cursor-pointer flex items-center gap-2 ${
                      incomeMode === 'KNOWN' ? 'border-gov-blue bg-blue-50/50 font-semibold' : 'border-slate-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="incomeMode"
                      checked={incomeMode === 'KNOWN'}
                      onChange={() => setIncomeMode('KNOWN')}
                      className="text-gov-blue focus:ring-amber-500"
                    />
                    <span>I know my income</span>
                  </label>

                  <label
                    className={`p-3 border rounded-lg cursor-pointer flex items-center gap-2 ${
                      incomeMode === 'REQUIRES_VERIFICATION' ? 'border-gov-blue bg-blue-50/50 font-semibold' : 'border-slate-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="incomeMode"
                      checked={incomeMode === 'REQUIRES_VERIFICATION'}
                      onChange={() => setIncomeMode('REQUIRES_VERIFICATION')}
                      className="text-gov-blue focus:ring-amber-500"
                    />
                    <span>Estimate (Needing proof)</span>
                  </label>

                  <label
                    className={`p-3 border rounded-lg cursor-pointer flex items-center gap-2 ${
                      incomeMode === 'UNKNOWN' ? 'border-gov-blue bg-blue-50/50 font-semibold' : 'border-slate-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="incomeMode"
                      checked={incomeMode === 'UNKNOWN'}
                      onChange={() => setIncomeMode('UNKNOWN')}
                      className="text-gov-blue focus:ring-amber-500"
                    />
                    <span>I don&apos;t know yet</span>
                  </label>
                </div>

                {incomeMode !== 'UNKNOWN' && (
                  <div className="pt-2">
                    <label htmlFor="annual-income-input" className="block text-xs font-semibold text-slate-700 mb-1">
                      Annual Family Income (₹ per annum)
                    </label>
                    <input
                      id="annual-income-input"
                      type="number"
                      min={0}
                      step={5000}
                      value={annualIncome || ''}
                      onChange={(e) => setAnnualIncome(Number(e.target.value))}
                      className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    {errors.annualIncome && <p className="text-xs text-red-600 mt-1">{errors.annualIncome}</p>}
                    <p className="text-xs text-slate-500 mt-1">
                      Official NSFDC threshold: up to ₹3,00,000 / ₹5,00,000 p.a.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: Goal & Project Cost */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-gov-blue" />
                <span>Life Goal & Project Cost</span>
              </h2>

              <div>
                <label htmlFor="life-goal-select" className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Life Goal / Business Intent
                </label>
                <select
                  id="life-goal-select"
                  value={lifeGoal}
                  onChange={(e) => setLifeGoal(e.target.value as LifeGoalCategory)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                >
                  <option value={LifeGoalCategory.MICRO_ENTERPRISE}>
                    Micro Enterprise / Small Business (up to ₹1.40 Lakh)
                  </option>
                  <option value={LifeGoalCategory.BUSINESS_EXPANSION}>
                    Medium Enterprise / Expansion (up to ₹50 Lakh)
                  </option>
                  <option value={LifeGoalCategory.EDUCATION}>
                    Higher Education / Professional Course (up to ₹40 Lakh)
                  </option>
                  <option value={LifeGoalCategory.LIVELIHOOD}>
                    Sanitation / Artisan Livelihood
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="project-cost-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    Proposed Project / Course Cost (₹)
                  </label>
                  <input
                    id="project-cost-input"
                    type="number"
                    min={10000}
                    step={10000}
                    value={projectCost || ''}
                    onChange={(e) => {
                      const cost = Number(e.target.value);
                      setProjectCost(cost);
                      setApplicantMargin(Math.round(cost * 0.1));
                    }}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                  />
                  {errors.projectCost && <p className="text-xs text-red-600 mt-1">{errors.projectCost}</p>}
                </div>

                <div>
                  <label htmlFor="applicant-margin-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    Self-Contribution / Margin Money (10%) (₹)
                  </label>
                  <input
                    id="applicant-margin-input"
                    type="number"
                    min={0}
                    value={applicantMargin || ''}
                    onChange={(e) => setApplicantMargin(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 flex justify-between items-center pt-4 border-t border-slate-200">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Previous Step
              </button>
            ) : (
              <div />
            )}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-gov-blue hover:bg-blue-900 text-white px-5 py-2 rounded-lg text-xs font-semibold shadow-sm transition-colors"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                disabled={isLoading}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold shadow-md transition-colors flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Evaluating Official Rules...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Eligible Schemes</span>
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
};
