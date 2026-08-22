'use client';

import React, { useState } from 'react';
import {
  ApplicantProfile,
  GenderType,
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
} from 'lucide-react';

interface ProfileFormProps {
  onSubmit: (profile: ApplicantProfile) => void;
  isLoading: boolean;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({ onSubmit, isLoading }) => {
  // Mode selection
  const [activeTab, setActiveTab] = useState<'guided' | 'chat'>('guided');

  // Progressive Disclosure Step
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [socialCategory, setSocialCategory] = useState<SocialCategoryType>(SocialCategoryType.SC);
  const [age, setAge] = useState<string>('26');
  const [gender, setGender] = useState<GenderType>('Male');


  const [state, setState] = useState<string>('Maharashtra');
  const [district, setDistrict] = useState<string>('Nagpur');

  const [incomeMode, setIncomeMode] = useState<'known' | 'uncertain' | 'unknown'>('known');
  const [incomeValue, setIncomeValue] = useState<string>('200000');

  const [lifeGoal, setLifeGoal] = useState<LifeGoalCategory>(LifeGoalCategory.MICRO_ENTERPRISE);
  const [projectCost, setProjectCost] = useState<string>('100000');
  const [marginMoney, setMarginMoney] = useState<string>('10000');

  // Documents available
  const [casteDoc, setCasteDoc] = useState<boolean>(true);
  const [incomeDoc, setIncomeDoc] = useState<boolean>(true);
  const [aadhaarDoc, setAadhaarDoc] = useState<boolean>(true);

  // Error message state
  const [formError, setFormError] = useState<string | null>(null);

  const handleNextStep = () => {
    setFormError(null);
    if (currentStep === 1) {
      const numAge = parseInt(age, 10);
      if (isNaN(numAge) || numAge < 18 || numAge > 90) {
        setFormError('Please enter a valid age between 18 and 90 years.');
        return;
      }
    }
    if (currentStep === 2) {
      if (!state.trim() || !district.trim()) {
        setFormError('Please provide your state and district.');
        return;
      }
    }
    if (currentStep === 3 && incomeMode === 'known') {
      const numIncome = parseFloat(incomeValue);
      if (isNaN(numIncome) || numIncome < 0) {
        setFormError('Please enter a valid non-negative income amount.');
        return;
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    setFormError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Parse values
    const numAge = parseInt(age, 10) || 25;
    const numCost = parseFloat(projectCost) || 100000;
    const numMargin = parseFloat(marginMoney) || 10000;

    let incomeNumber: number | null = null;
    let incomeState: ValueState = ValueState.KNOWN;

    if (incomeMode === 'known') {
      incomeNumber = parseFloat(incomeValue) || 200000;
      incomeState = ValueState.KNOWN;
    } else if (incomeMode === 'uncertain') {
      incomeNumber = parseFloat(incomeValue) || 200000;
      incomeState = ValueState.REQUIRES_VERIFICATION;
    } else {
      incomeNumber = null;
      incomeState = ValueState.UNKNOWN;
    }


    const canonicalProfile: ApplicantProfile = {
      profile_id: `prof_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      life_goal: lifeGoal,
      identity: {
        social_category: {
          value: socialCategory,
          state: ValueState.KNOWN,
        },
        age: {
          value: numAge,
          state: ValueState.KNOWN,
        },
        gender: {
          value: gender,
          state: ValueState.KNOWN,
        },
        state: {
          value: state,
          state: ValueState.KNOWN,
        },
        district: {
          value: district,
          state: ValueState.KNOWN,
        },
      },
      financial: {
        annual_family_income: {
          value: incomeNumber,
          state: incomeState,
        },
        proposed_project_cost: {
          value: numCost,
          state: ValueState.KNOWN,
        },
        applicant_margin_contribution: {
          value: numMargin,
          state: ValueState.KNOWN,
        },
      },
      education: {
        student_status: {
          value: lifeGoal === LifeGoalCategory.HIGHER_EDUCATION,
          state: ValueState.KNOWN,
        },
        course_type: {
          value: lifeGoal === LifeGoalCategory.HIGHER_EDUCATION ? 'PROFESSIONAL' : null,
          state: lifeGoal === LifeGoalCategory.HIGHER_EDUCATION ? ValueState.KNOWN : ValueState.NOT_PROVIDED,
        },
      },

      documents: {
        caste_certificate: casteDoc ? 'AVAILABLE' : 'MISSING',
        income_certificate: incomeDoc ? 'AVAILABLE' : 'MISSING',
        aadhaar_card_proof: aadhaarDoc ? 'AVAILABLE' : 'MISSING',
      },
    };

    onSubmit(canonicalProfile);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Mode Switch Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50">
        <button
          type="button"
          onClick={() => setActiveTab('guided')}
          className={`flex-1 py-3 px-4 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === 'guided'
              ? 'border-gov-blue text-gov-blue bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
          aria-selected={activeTab === 'guided'}
        >
          <FormInput className="w-4 h-4" />
          <span>Guided Step-by-Step Form</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 px-4 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === 'chat'
              ? 'border-gov-blue text-gov-blue bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
          aria-selected={activeTab === 'chat'}
        >
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Conversational / Chat Mode</span>
          <span className="text-xs bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-normal">
            Stage 4.2
          </span>
        </button>
      </div>

      {activeTab === 'chat' ? (
        <div className="p-6 text-center py-12">
          <Sparkles className="w-12 h-12 text-amber-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Conversational Onboarding (Coming in Stage 4.2)
          </h3>
          <p className="text-slate-600 max-w-md mx-auto mb-6 text-sm">
            You will be able to speak or type in your native language. The Guided Form is available right now and uses the same deterministic rules engine.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('guided')}
            className="bg-gov-blue text-white px-5 py-2 rounded-md font-semibold text-sm hover:bg-blue-900 transition-colors"
          >
            Switch to Guided Form
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-8">
          {/* Progress Indicator */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
              <span>Step {currentStep} of 4</span>
              <span>
                {currentStep === 1 && 'Personal Identity'}
                {currentStep === 2 && 'Location'}
                {currentStep === 3 && 'Financial Background'}
                {currentStep === 4 && 'Goal & Project Cost'}
              </span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gov-blue h-full transition-all duration-300"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          {formError && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2.5 text-red-800 text-sm">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          {/* STEP 1: ABOUT YOU */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-gov-blue font-bold text-base border-b pb-2">
                <User className="w-5 h-5 text-gov-blue" />
                <span>1. About You</span>
              </div>

              <div>
                <label htmlFor="social-category-select" className="block text-sm font-semibold text-slate-800 mb-1">
                  Social Category <span className="text-red-500">*</span>
                </label>
                <select
                  id="social-category-select"
                  value={socialCategory}
                  onChange={(e) => setSocialCategory(e.target.value as SocialCategoryType)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                >
                  <option value={SocialCategoryType.SC}>Scheduled Caste (SC) — NSFDC Primary Target</option>
                  <option value={SocialCategoryType.ST}>Scheduled Tribe (ST)</option>
                  <option value={SocialCategoryType.OBC}>Other Backward Classes (OBC)</option>
                  <option value={SocialCategoryType.GENERAL}>General Category</option>
                </select>
                <p className="text-xs text-slate-500 mt-1">
                  NSFDC schemes are targeted for beneficiaries belonging to Scheduled Castes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="age-input" className="block text-sm font-semibold text-slate-800 mb-1">
                    Age (in years) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="age-input"
                    type="number"
                    min="18"
                    max="90"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="gender-select" className="block text-sm font-semibold text-slate-800 mb-1">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="gender-select"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as GenderType)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="Female">Female (Eligible for Mahila Samriddhi & ELS Rebate)</option>
                    <option value="Male">Male</option>
                    <option value="Transgender">Transgender</option>
                  </select>

                </div>
              </div>
            </div>
          )}

          {/* STEP 2: LOCATION */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-gov-blue font-bold text-base border-b pb-2">
                <MapPin className="w-5 h-5 text-gov-blue" />
                <span>2. Location & District</span>
              </div>

              <div>
                <label htmlFor="state-select" className="block text-sm font-semibold text-slate-800 mb-1">
                  State / UT <span className="text-red-500">*</span>
                </label>
                <select
                  id="state-select"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Bihar">Bihar</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="West Bengal">West Bengal</option>
                </select>
              </div>

              <div>
                <label htmlFor="district-input" className="block text-sm font-semibold text-slate-800 mb-1">
                  District Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="district-input"
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="e.g. Nagpur, Varanasi, Bhopal"
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                  required
                />
                <p className="text-xs text-slate-500 mt-1">
                  Used to route your application to the nearest State Channelising Agency (SCA) branch office.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: FINANCIAL BACKGROUND */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-gov-blue font-bold text-base border-b pb-2">
                <IndianRupee className="w-5 h-5 text-gov-blue" />
                <span>3. Financial Background</span>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  What is your Annual Family Income?
                </label>
                <div className="space-y-2 mb-3">
                  <label htmlFor="income-mode-known" className="flex items-center gap-2 p-2.5 border rounded-lg cursor-pointer hover:bg-slate-50 text-sm">
                    <input
                      id="income-mode-known"
                      type="radio"
                      name="incomeMode"
                      checked={incomeMode === 'known'}
                      onChange={() => setIncomeMode('known')}
                      className="text-gov-blue focus:ring-amber-500"
                    />
                    <span className="font-medium">I know my approximate annual family income</span>
                  </label>

                  <label htmlFor="income-mode-uncertain" className="flex items-center gap-2 p-2.5 border rounded-lg cursor-pointer hover:bg-slate-50 text-sm">
                    <input
                      id="income-mode-uncertain"
                      type="radio"
                      name="incomeMode"
                      checked={incomeMode === 'uncertain'}
                      onChange={() => setIncomeMode('uncertain')}
                      className="text-gov-blue focus:ring-amber-500"
                    />
                    <span className="font-medium">I have an estimate, but needs official verification</span>
                  </label>

                  <label htmlFor="income-mode-unknown" className="flex items-center gap-2 p-2.5 border rounded-lg cursor-pointer hover:bg-slate-50 text-sm">
                    <input
                      id="income-mode-unknown"
                      type="radio"
                      name="incomeMode"
                      checked={incomeMode === 'unknown'}
                      onChange={() => setIncomeMode('unknown')}
                      className="text-gov-blue focus:ring-amber-500"
                    />
                    <span className="font-medium">I don&apos;t know my exact annual income yet</span>
                  </label>
                </div>

                {incomeMode !== 'unknown' && (
                  <div>
                    <label htmlFor="income-amount-input" className="block text-xs font-semibold text-slate-700 mb-1">
                      Annual Income Amount (₹ per year)
                    </label>
                    <input
                      id="income-amount-input"
                      type="number"
                      value={incomeValue}
                      onChange={(e) => setIncomeValue(e.target.value)}
                      step="5000"
                      className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                      placeholder="e.g. 200000"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      Official NSFDC income ceiling is ₹5,00,000 p.a.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: GOAL & PROJECT COST */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-gov-blue font-bold text-base border-b pb-2">
                <Briefcase className="w-5 h-5 text-gov-blue" />
                <span>4. Life Goal & Assistance Requirement</span>
              </div>

              <div>
                <label htmlFor="life-goal-select" className="block text-sm font-semibold text-slate-800 mb-1">
                  What is your primary goal? <span className="text-red-500">*</span>
                </label>
                <select
                  id="life-goal-select"
                  value={lifeGoal}
                  onChange={(e) => setLifeGoal(e.target.value as LifeGoalCategory)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-amber-500 font-medium"
                >
                  <option value={LifeGoalCategory.MICRO_ENTERPRISE}>
                    Micro-Enterprise / Nano-Business (Vending, small shop up to ₹1.40 Lakh)
                  </option>
                  <option value={LifeGoalCategory.BUSINESS_EXPANSION}>
                    Commercial Unit / Term Loan (Project cost up to ₹50 Lakh)
                  </option>
                  <option value={LifeGoalCategory.HIGHER_EDUCATION}>
                    Higher Education Loan (Degree / Technical / Professional course)
                  </option>
                  <option value={LifeGoalCategory.WOMEN_LIVELIHOOD}>
                    Women Micro-Finance (Mahila Samriddhi Yojana up to ₹1.25 Lakh)
                  </option>
                  <option value={LifeGoalCategory.AGRO_ALLIED}>
                    Agriculture & Allied Farming (Mahila Kisan Yojana up to ₹50,000)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="project-cost-input" className="block text-sm font-semibold text-slate-800 mb-1">
                    Proposed Total Cost (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="project-cost-input"
                    type="number"
                    value={projectCost}
                    onChange={(e) => setProjectCost(e.target.value)}
                    step="5000"
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="margin-money-input" className="block text-sm font-semibold text-slate-800 mb-1">
                    Your Self Contribution Margin (₹)
                  </label>
                  <input
                    id="margin-money-input"
                    type="number"
                    value={marginMoney}
                    onChange={(e) => setMarginMoney(e.target.value)}
                    step="1000"
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Usually 10% of total cost (NSFDC finances up to 90%).
                  </p>
                </div>
              </div>

              {/* Ready Documents Checklist */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  Which documents do you currently have?
                </label>
                <div className="space-y-2">
                  <label htmlFor="caste-doc-checkbox" className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input
                      id="caste-doc-checkbox"
                      type="checkbox"
                      checked={casteDoc}
                      onChange={(e) => setCasteDoc(e.target.checked)}
                      className="rounded text-gov-blue focus:ring-amber-500 w-4 h-4"
                    />
                    <span>Caste Certificate (SC Certificate)</span>
                  </label>
                  <label htmlFor="income-doc-checkbox" className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input
                      id="income-doc-checkbox"
                      type="checkbox"
                      checked={incomeDoc}
                      onChange={(e) => setIncomeDoc(e.target.checked)}
                      className="rounded text-gov-blue focus:ring-amber-500 w-4 h-4"
                    />
                    <span>Income Certificate (from Tehsildar / Revenue Authority)</span>
                  </label>
                  <label htmlFor="aadhaar-doc-checkbox" className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input
                      id="aadhaar-doc-checkbox"
                      type="checkbox"
                      checked={aadhaarDoc}
                      onChange={(e) => setAadhaarDoc(e.target.checked)}
                      className="rounded text-gov-blue focus:ring-amber-500 w-4 h-4"
                    />
                    <span>Aadhaar Proof / Identity Card</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-200">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Previous Step
              </button>
            ) : (
              <div />
            )}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-gov-blue text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-900 shadow-sm transition-colors"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                disabled={isLoading}
                className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Evaluating Rules...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Find My Eligible Schemes</span>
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
