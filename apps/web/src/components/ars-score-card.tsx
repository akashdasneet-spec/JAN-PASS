'use client';

import React, { useState, useEffect } from 'react';
import {
  ApplicantProfile,
  ARSResult,
  FinancialResult,
  PartnerLocationRecord,
  SingleSchemeEligibilityResult,
} from '@janpass/contracts';
import { apiClient, ApiError } from '@/lib/api-client';
import {
  FileCheck,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Info,
  Layers,
} from 'lucide-react';

interface ARSScoreCardProps {
  eligibilityResult: SingleSchemeEligibilityResult;
  profile: ApplicantProfile;
  financialResult?: FinancialResult;
  nearestPartner?: PartnerLocationRecord;
}

const MANDATORY_DOCS = [
  { key: 'caste_certificate', label: 'Caste Certificate (SC Certificate)' },
  { key: 'income_certificate', label: 'Income Certificate (Revenue Authority / Tehsildar)' },
  { key: 'aadhaar_card_proof', label: 'Aadhaar / Identity Proof Card' },
  { key: 'project_viability_report', label: 'Project Viability / Business Quotation Report' },
  { key: 'bank_passbook_first_page', label: 'Bank Passbook / Account Verification Copy' },
];

export const ARSScoreCard: React.FC<ARSScoreCardProps> = ({
  eligibilityResult,
  profile,
  financialResult,
  nearestPartner,
}) => {
  // Local document state initialized from profile
  const [documentsState, setDocumentsState] = useState<Record<string, string>>({
    caste_certificate: profile.documents?.caste_certificate || 'AVAILABLE',
    income_certificate: profile.documents?.income_certificate || 'AVAILABLE',
    aadhaar_card_proof: profile.documents?.aadhaar_card_proof || 'AVAILABLE',
    project_viability_report: profile.documents?.project_viability_report || 'MISSING',
    bank_passbook_first_page: profile.documents?.bank_passbook_first_page || 'MISSING',
  });

  const [arsResult, setArsResult] = useState<ARSResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Recalculate ARS score
  const recalculateARS = async (docs: Record<string, string>) => {
    setIsLoading(true);
    setErrorMsg(null);

    const updatedProfile: ApplicantProfile = {
      ...profile,
      documents: docs,
    };

    try {
      const res = await apiClient.calculateARS({
        eligibility_result: eligibilityResult,
        profile: updatedProfile,
        financial_result: financialResult,
      });
      setArsResult(res);
    } catch (err: any) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Unable to calculate readiness score.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    recalculateARS(documentsState);
  }, [eligibilityResult.scheme_code]);

  const handleDocumentToggle = (docKey: string, isChecked: boolean) => {
    const nextDocs = {
      ...documentsState,
      [docKey]: isChecked ? 'AVAILABLE' : 'MISSING',
    };
    setDocumentsState(nextDocs);
    recalculateARS(nextDocs);
  };

  const getScoreColorClass = (score: number) => {
    if (score >= 80) return 'text-emerald-700 bg-emerald-50 border-emerald-300';
    if (score >= 50) return 'text-amber-800 bg-amber-50 border-amber-300';
    return 'text-blue-800 bg-blue-50 border-blue-300';
  };

  const getScoreBadgeText = (score: number) => {
    if (score >= 80) return 'High Application Readiness';
    if (score >= 50) return 'Moderate Readiness — Minor Action Required';
    return 'Preparation Required';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 mt-4 space-y-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-gov-blue">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              Application Readiness Score (ARS) & Checklist
            </h4>
            <p className="text-xs text-slate-500 font-mono">
              {eligibilityResult.scheme_code} • Deterministic 0-100 Readiness Index
            </p>
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <div className="w-3.5 h-3.5 border-2 border-gov-blue border-t-transparent rounded-full animate-spin" />
            <span>Updating score...</span>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Score Display & Subscores */}
      {arsResult && (
        <div className="space-y-6">
          {/* Top Score Banner */}
          <div
            className={`p-4 sm:p-5 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${getScoreColorClass(
              arsResult.final_ars_score
            )}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-current flex flex-col items-center justify-center shadow-inner">
                <span className="text-2xl sm:text-3xl font-black">{arsResult.final_ars_score}</span>
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-75">/ 100</span>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider block opacity-90">
                  {getScoreBadgeText(arsResult.final_ars_score)}
                </span>
                <h3 className="text-base sm:text-lg font-bold">Application Readiness Index</h3>
                <p className="text-xs opacity-80 mt-0.5">
                  Based on verified criteria, document readiness, and branch routing.
                </p>
              </div>
            </div>

            <div className="text-xs text-right sm:max-w-xs opacity-90 leading-tight">
              <span className="font-semibold">Formula:</span> 35% Eligibility + 30% Documents + 20% Financial + 15% Routing
            </div>
          </div>

          {/* Subscores Breakdown Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {/* Eligibility Subscore */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center text-xs mb-1 font-semibold">
                <span className="text-slate-600">Eligibility (35%)</span>
                <span className="text-gov-blue">
                  {arsResult.subscores.eligibility.raw_score.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                <div
                  className="bg-gov-blue h-full"
                  style={{ width: `${arsResult.subscores.eligibility.raw_score}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-2">
                {arsResult.subscores.eligibility.explanation}
              </p>
            </div>

            {/* Document Readiness Subscore */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center text-xs mb-1 font-semibold">
                <span className="text-slate-600">Documents (30%)</span>
                <span className="text-emerald-700">
                  {arsResult.subscores.document_readiness.raw_score.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                <div
                  className="bg-emerald-600 h-full"
                  style={{ width: `${arsResult.subscores.document_readiness.raw_score}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-2">
                {arsResult.subscores.document_readiness.explanation}
              </p>
            </div>

            {/* Financial Feasibility Subscore */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center text-xs mb-1 font-semibold">
                <span className="text-slate-600">Financial (20%)</span>
                <span className="text-amber-700">
                  {arsResult.subscores.financial_feasibility.raw_score.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                <div
                  className="bg-amber-500 h-full"
                  style={{ width: `${arsResult.subscores.financial_feasibility.raw_score}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-2">
                {arsResult.subscores.financial_feasibility.explanation}
              </p>
            </div>

            {/* Partner Routing Subscore */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center text-xs mb-1 font-semibold">
                <span className="text-slate-600">Routing (15%)</span>
                <span className="text-slate-700">
                  {arsResult.subscores.partner_routing.raw_score.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                <div
                  className="bg-slate-700 h-full"
                  style={{ width: `${arsResult.subscores.partner_routing.raw_score}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-2">
                {arsResult.subscores.partner_routing.explanation}
              </p>
            </div>
          </div>

          {/* Interactive Document Readiness Checklist */}
          <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <FileCheck className="w-4 h-4 text-gov-blue" />
                <span>Mandatory Documents Checklist</span>
              </div>
              <span className="text-xs text-slate-500 font-medium">Check documents you have ready</span>
            </div>

            <div className="space-y-2 pt-1">
              {MANDATORY_DOCS.map((doc) => {
                const isReady = documentsState[doc.key] === 'AVAILABLE';

                return (
                  <label
                    key={doc.key}
                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors text-xs sm:text-sm ${
                      isReady
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 font-medium'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={isReady}
                        onChange={(e) => handleDocumentToggle(doc.key, e.target.checked)}
                        className="rounded text-gov-blue focus:ring-amber-500 w-4 h-4"
                      />
                      <span>{doc.label}</span>
                    </div>

                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isReady ? 'bg-emerald-200/80 text-emerald-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {isReady ? 'Ready' : 'Pending'}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Actionable Recommendations & Readiness Gaps */}
          {(arsResult.key_readiness_gaps.length > 0 || arsResult.recommended_actions.length > 0) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {arsResult.key_readiness_gaps.length > 0 && (
                <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3.5 space-y-1.5">
                  <span className="font-bold text-amber-900 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    Key Readiness Gaps
                  </span>
                  <ul className="list-disc list-inside text-amber-800 space-y-1 pl-1">
                    {arsResult.key_readiness_gaps.map((gap, i) => (
                      <li key={i}>{gap}</li>
                    ))}
                  </ul>
                </div>
              )}

              {arsResult.recommended_actions.length > 0 && (
                <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-3.5 space-y-1.5">
                  <span className="font-bold text-blue-900 flex items-center gap-1.5">
                    <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
                    Recommended Next Actions
                  </span>
                  <ul className="list-disc list-inside text-blue-800 space-y-1 pl-1">
                    {arsResult.recommended_actions.map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Strict Non-Credit Disclaimer */}
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-3.5 text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800 block mb-0.5">Notice on Application Readiness Metric</strong>
              <span>{arsResult.disclaimer}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
