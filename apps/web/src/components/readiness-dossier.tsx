'use client';

import React from 'react';
import {
  ApplicantProfile,
  FinancialResult,
  PartnerLocationRecord,
  SingleSchemeEligibilityResult,
} from '@janpass/contracts';
import { formatINR } from '@/lib/utils';
import {
  Printer,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Building2,
  Phone,
  MapPin,
  FileCheck,
  Calendar,
  AlertTriangle,
} from 'lucide-react';

interface ReadinessDossierProps {
  scheme: SingleSchemeEligibilityResult;
  profile: ApplicantProfile;
  financialResult?: FinancialResult;
  partner?: PartnerLocationRecord;
  onClose: () => void;
}

export const ReadinessDossier: React.FC<ReadinessDossierProps> = ({
  scheme,
  profile,
  financialResult,
  partner,
  onClose,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const projectCost = profile.financial.proposed_project_cost.value || 100000;
  const loanShare = financialResult?.eligible_loan_amount || projectCost * 0.9;
  const marginMoney = financialResult?.applicant_contribution || projectCost * 0.1;
  const interestRate = financialResult?.applied_interest_rate || 8.0;
  const emi = financialResult?.estimated_monthly_emi || 0;
  const moratorium = financialResult?.moratorium_months || 6;

  const mandatoryDocs = [
    { key: 'caste_certificate', label: 'Caste Certificate (SC Certificate)' },
    { key: 'income_certificate', label: 'Income Certificate (Revenue Authority / Tehsildar)' },
    { key: 'aadhaar_card_proof', label: 'Aadhaar / Identity Proof Card' },
    { key: 'project_viability_report', label: 'Project Viability / Business Quotation Report' },
    { key: 'bank_passbook_first_page', label: 'Bank Passbook / Account Verification Copy' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:static print:bg-white">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto print:shadow-none print:border-none print:max-w-full">
        {/* Modal Action Bar (Hidden on Print) */}
        <div className="flex items-center justify-between p-4 bg-slate-900 text-white print:hidden">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm sm:text-base">
              JAN-PASS Application Readiness Dossier
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-900 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white px-2 py-1 text-sm font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>

        {/* Printable Dossier Sheet */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-800 text-xs sm:text-sm">
          {/* Header Banner */}
          <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-gov-blue text-white px-2 py-0.5 text-[10px] font-bold rounded font-mono">
                  JAN-PASS
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  SIH 26092 • Ministry of Social Justice & Empowerment Ecosystem
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                Beneficiary Application Readiness Dossier
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                Official Preparation Summary for Branch Submission
              </p>
            </div>

            <div className="text-left sm:text-right text-xs text-slate-500">
              <div>Dossier Date: <strong>{new Date().toLocaleDateString('en-IN')}</strong></div>
              <div>Ruleset: <strong>v{scheme.rule_set_version}</strong></div>
            </div>
          </div>

          {/* 1. Beneficiary Profile Overview */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm border-b pb-1 text-gov-blue">
              1. Applicant Profile Summary
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div>
                <span className="text-[11px] text-slate-500 block">Social Category</span>
                <strong className="text-slate-900 font-bold">{profile.identity.social_category.value}</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Age / Gender</span>
                <strong className="text-slate-900 font-bold">{profile.identity.age.value} Yrs / {profile.identity.gender.value}</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Location</span>
                <strong className="text-slate-900 font-bold">{profile.identity.district.value}, {profile.identity.state.value}</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Annual Income</span>
                <strong className="text-slate-900 font-bold">
                  {profile.financial.annual_family_income.value ? formatINR(profile.financial.annual_family_income.value) : 'Needs Verification'}
                </strong>
              </div>
            </div>
          </div>

          {/* 2. Target Scheme & Matched Status */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm border-b pb-1 text-gov-blue">
              2. Target Scheme & Eligibility Status
            </h3>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
              <div>
                <span className="font-mono text-xs font-bold text-gov-blue">{scheme.scheme_code}</span>
                <h4 className="font-bold text-slate-900 text-sm">
                  {scheme.scheme_code === 'NSFDC-TL' && 'Term Loan (TL) Scheme'}
                  {scheme.scheme_code === 'NSFDC-MCF' && 'Micro Credit Finance (MCF)'}
                  {scheme.scheme_code === 'NSFDC-MSY' && 'Mahila Samriddhi Yojana (MSY)'}
                  {scheme.scheme_code === 'NSFDC-MKY' && 'Mahila Kisan Yojana (MKY)'}
                  {scheme.scheme_code === 'NSFDC-ELS' && 'Educational Loan Scheme (ELS)'}
                </h4>
              </div>

              <span className="bg-emerald-100 text-emerald-800 font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Eligibility Criteria Satisfied</span>
              </span>
            </div>
          </div>

          {/* 3. Concessional Loan Structure */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm border-b pb-1 text-gov-blue">
              3. Indicative Concessional Financing Breakdown
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div>
                <span className="text-[11px] text-slate-500 block">Proposed Cost</span>
                <strong className="text-slate-900 font-bold">{formatINR(projectCost)}</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">NSFDC Loan (90%)</span>
                <strong className="text-gov-blue font-bold">{formatINR(loanShare)}</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Margin Money (10%)</span>
                <strong className="text-amber-700 font-bold">{formatINR(marginMoney)}</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">Applied Interest</span>
                <strong className="text-emerald-700 font-bold">{interestRate}% p.a.</strong>
              </div>
            </div>

            <div className="p-2.5 bg-blue-50/60 rounded-md border border-blue-100 flex justify-between text-xs font-semibold text-slate-700">
              <span>Estimated Monthly EMI: <strong className="text-gov-blue">{emi > 0 ? formatINR(emi) : 'Calculated at Branch'}</strong></span>
              <span>Moratorium Grace Period: <strong className="text-slate-900">{moratorium} Months</strong></span>
            </div>
          </div>

          {/* 4. Document Readiness Checklist */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm border-b pb-1 text-gov-blue">
              4. Mandatory Documents Preparation Checklist
            </h3>
            <div className="space-y-1.5">
              {mandatoryDocs.map((doc) => {
                const isReady = profile.documents?.[doc.key] === 'AVAILABLE';

                return (
                  <div
                    key={doc.key}
                    className={`flex items-center justify-between p-2 rounded-md border text-xs ${
                      isReady ? 'bg-emerald-50/50 border-emerald-200' : 'bg-amber-50/50 border-amber-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isReady ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                      )}
                      <span className="font-medium text-slate-800">{doc.label}</span>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        isReady ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {isReady ? 'READY TO CARRY' : 'PENDING ARRANGEMENT'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. Channel Partner Routing */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm border-b pb-1 text-gov-blue">
              5. Submission Channel Partner & Branch Location
            </h3>
            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-1.5 text-xs">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-gov-blue" />
                <span>
                  {partner?.partner_name || `District SC Development Corporation (${profile.identity.district.value})`}
                </span>
              </div>
              <div className="flex items-start gap-1.5 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                <span>{partner?.office_address || `Station Road / Civil Lines, ${profile.identity.district.value}, ${profile.identity.state.value}`}</span>
              </div>
              {partner?.contact_phone && (
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="font-mono">{partner.contact_phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Transparency & Legal Disclaimer */}
          <div className="pt-3 border-t border-slate-200 text-[10px] text-slate-500 leading-relaxed space-y-1">
            <p>
              <strong>Official Notice:</strong> This dossier is an indicative preparation summary generated by JAN-PASS to facilitate beneficiary documentation. JAN-PASS is not a loan sanctioning authority. Concessional credit sanction is subject to physical verification and quota allotment by the State Channelising Agency (SCA) and participating lending banks.
            </p>
            <p>
              Official Guidelines Source: National Scheduled Castes Finance and Development Corporation (NSFDC), Ministry of Social Justice and Empowerment, Government of India.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
