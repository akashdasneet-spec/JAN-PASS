'use client';

import React, { useState } from 'react';
import {
  ApplicantProfile,
  EligibilityStatus,
  SingleSchemeEligibilityResult,
} from '@janpass/contracts';
import {
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  XCircle,
  RotateCcw,
  Info,
  Calculator,
  ChevronDown,
  ChevronUp,
  Layers,
  MapPin,
  FileText,
} from 'lucide-react';
import { EvidenceCard } from './evidence-card';
import { FinancialSimulator } from './financial-simulator';
import { ARSScoreCard } from './ars-score-card';
import { PartnerLocator } from './partner-locator';
import { ReadinessDossier } from './readiness-dossier';

interface SchemeResultsProps {
  results: SingleSchemeEligibilityResult[];
  onReset: () => void;
  profile: ApplicantProfile;
  initialProjectCost?: number;
  initialIsFemale?: boolean;
}

export const SchemeResults: React.FC<SchemeResultsProps> = ({
  results,
  onReset,
  profile,
  initialProjectCost = 100000,
  initialIsFemale = false,
}) => {
  // Track which sub-component is expanded per scheme
  const [expandedSimulatorScheme, setExpandedSimulatorScheme] = useState<string | null>(null);
  const [expandedARSScheme, setExpandedARSScheme] = useState<string | null>(
    results.find((r) => r.status === EligibilityStatus.ELIGIBLE)?.scheme_code || null
  );
  const [expandedPartnerScheme, setExpandedPartnerScheme] = useState<string | null>(null);

  // Active dossier modal
  const [selectedDossierScheme, setSelectedDossierScheme] = useState<SingleSchemeEligibilityResult | null>(null);

  const toggleSimulator = (schemeCode: string) => {
    setExpandedSimulatorScheme((prev) => (prev === schemeCode ? null : schemeCode));
  };

  const toggleARS = (schemeCode: string) => {
    setExpandedARSScheme((prev) => (prev === schemeCode ? null : schemeCode));
  };

  const togglePartner = (schemeCode: string) => {
    setExpandedPartnerScheme((prev) => (prev === schemeCode ? null : schemeCode));
  };

  return (
    <div className="space-y-6">
      {/* Summary Header */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Scheme Discovery Results</h2>
          <p className="text-sm text-slate-600 mt-1">
            Evaluated <span className="font-semibold">{results.length} official NSFDC schemes</span> deterministically against your profile.
          </p>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {results.map((item) => {
          const isSimulatorOpen = expandedSimulatorScheme === item.scheme_code;
          const isARSOpen = expandedARSScheme === item.scheme_code;
          const isPartnerOpen = expandedPartnerScheme === item.scheme_code;

          return (
            <div
              key={item.scheme_id}
              className={`bg-white rounded-xl border p-5 sm:p-6 shadow-sm transition-all ${
                item.status === EligibilityStatus.ELIGIBLE
                  ? 'border-emerald-300 ring-1 ring-emerald-100'
                  : item.status === EligibilityStatus.REQUIRES_VERIFICATION
                  ? 'border-amber-300 ring-1 ring-amber-100'
                  : item.status === EligibilityStatus.INSUFFICIENT_INFORMATION
                  ? 'border-blue-300 ring-1 ring-blue-100'
                  : 'border-slate-200 opacity-80'
              }`}
            >
              {/* Header: Title & Status Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {item.scheme_code}
                    </span>
                    <span className="text-xs text-slate-400">Ruleset v{item.rule_set_version}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                    {item.scheme_code === 'NSFDC-TL' && 'Term Loan (TL) Scheme'}
                    {item.scheme_code === 'NSFDC-MCF' && 'Micro Credit Finance (MCF)'}
                    {item.scheme_code === 'NSFDC-MSY' && 'Mahila Samriddhi Yojana (MSY)'}
                    {item.scheme_code === 'NSFDC-MKY' && 'Mahila Kisan Yojana (MKY)'}
                    {item.scheme_code === 'NSFDC-ELS' && 'Educational Loan Scheme (ELS)'}
                  </h3>
                </div>

                {/* Status Badge */}
                <div>
                  {item.status === EligibilityStatus.ELIGIBLE && (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Eligible</span>
                    </span>
                  )}
                  {item.status === EligibilityStatus.REQUIRES_VERIFICATION && (
                    <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>Verification Required</span>
                    </span>
                  )}
                  {item.status === EligibilityStatus.INSUFFICIENT_INFORMATION && (
                    <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                      <span>More Information Needed</span>
                    </span>
                  )}
                  {item.status === EligibilityStatus.NOT_ELIGIBLE && (
                    <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full">
                      <XCircle className="w-4 h-4 text-slate-500" />
                      <span>Not Eligible</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Explanation / Key Reasons */}
              <div className="py-3 text-sm">
                {item.status === EligibilityStatus.ELIGIBLE && (
                  <div className="space-y-3">
                    <p className="text-emerald-800 font-medium flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>
                        Based on the information provided, you currently meet the recorded eligibility conditions ({item.passed_rules.length} criteria satisfied).
                      </span>
                    </p>

                    {/* Action Buttons: Simulator, ARS, Partner Locator, Dossier */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={() => toggleARS(item.scheme_code)}
                        className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{isARSOpen ? 'Hide Readiness (ARS)' : 'View Application Readiness (ARS)'}</span>
                        {isARSOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() => toggleSimulator(item.scheme_code)}
                        className="inline-flex items-center gap-2 bg-gov-blue hover:bg-blue-900 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
                      >
                        <Calculator className="w-3.5 h-3.5" />
                        <span>{isSimulatorOpen ? 'Hide Loan & EMI Simulator' : 'Simulate Concessional Loan & EMI'}</span>
                        {isSimulatorOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() => togglePartner(item.scheme_code)}
                        className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{isPartnerOpen ? 'Hide Authorized Branches' : 'Find Local SCA Branch'}</span>
                        {isPartnerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() => setSelectedDossierScheme(item)}
                        className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Print Preparation Dossier</span>
                      </button>
                    </div>
                  </div>
                )}

                {item.status === EligibilityStatus.REQUIRES_VERIFICATION && (
                  <div className="space-y-3">
                    <p className="text-amber-900 font-medium flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span>Baseline criteria match, but official verification is needed:</span>
                    </p>
                    <ul className="list-disc list-inside text-xs text-amber-800 ml-6">
                      {item.verification_requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={() => toggleARS(item.scheme_code)}
                        className="inline-flex items-center gap-2 bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{isARSOpen ? 'Hide Readiness (ARS)' : 'Check Readiness Gaps & Actions'}</span>
                        {isARSOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() => togglePartner(item.scheme_code)}
                        className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{isPartnerOpen ? 'Hide Authorized Branches' : 'Locate Nearest SCA Office'}</span>
                        {isPartnerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() => setSelectedDossierScheme(item)}
                        className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Print Preparation Dossier</span>
                      </button>
                    </div>
                  </div>
                )}

                {item.status === EligibilityStatus.INSUFFICIENT_INFORMATION && (
                  <div className="space-y-1.5">
                    <p className="text-blue-900 font-medium flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>We need a little more information before we can determine eligibility:</span>
                    </p>
                    <ul className="list-disc list-inside text-xs text-blue-800 ml-6">
                      {item.missing_information.map((m, i) => (
                        <li key={i}>{m.suggested_action}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.status === EligibilityStatus.NOT_ELIGIBLE && (
                  <div className="space-y-1.5">
                    <p className="text-slate-700 font-medium flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                      <span>Does not satisfy criteria:</span>
                    </p>
                    <ul className="list-disc list-inside text-xs text-slate-600 ml-6">
                      {item.failed_rules.map((f, i) => (
                        <li key={i}>{f.failure_reason}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Expandable ARS Score Card */}
              {isARSOpen && (
                <ARSScoreCard
                  eligibilityResult={item}
                  profile={profile}
                />
              )}

              {/* Expandable Financial Simulator */}
              {isSimulatorOpen && (
                <FinancialSimulator
                  schemeCode={item.scheme_code}
                  schemeId={item.scheme_id}
                  initialProjectCost={initialProjectCost}
                  initialIsFemale={initialIsFemale}
                />
              )}

              {/* Expandable Channel Partner Locator */}
              {isPartnerOpen && (
                <PartnerLocator
                  schemeCode={item.scheme_code}
                  initialDistrict={profile.identity.district.value || 'Nagpur'}
                  initialState={profile.identity.state.value || 'Maharashtra'}
                />
              )}

              {/* Evidence Claims Linked to Source */}
              {item.evidence_claims && item.evidence_claims.length > 0 && (
                <div className="space-y-2 mt-3">
                  {item.evidence_claims.map((claim) => (
                    <EvidenceCard key={claim.evidence_id} claim={claim} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Application Readiness Dossier Modal */}
      {selectedDossierScheme && (
        <ReadinessDossier
          scheme={selectedDossierScheme}
          profile={profile}
          onClose={() => setSelectedDossierScheme(null)}
        />
      )}

      {/* Non-Sanction Disclaimer */}
      <div className="bg-slate-100 border border-slate-200 rounded-lg p-4 text-xs text-slate-600 leading-relaxed">
        <p className="font-semibold text-slate-800 mb-1">Important Government Notice & Transparency Disclaimer</p>
        <p>
          JAN-PASS is an indicative discovery and readiness platform designed to help beneficiaries prepare their documentation before visiting official State Channelising Agency (SCA) district offices. Final loan approval and subsidy sanctions are determined by the respective State Channelising Agencies and Lending Banks in accordance with official norms.
        </p>
      </div>
    </div>
  );
};
