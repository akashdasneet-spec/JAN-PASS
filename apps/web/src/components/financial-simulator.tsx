'use client';

import React, { useState, useEffect } from 'react';
import { FinancialResult } from '@janpass/contracts';
import { apiClient, ApiError } from '@/lib/api-client';
import { formatINR } from '@/lib/utils';
import {
  Calculator,
  IndianRupee,
  Calendar,
  Percent,
  Clock,
  ShieldCheck,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

interface FinancialSimulatorProps {
  schemeCode: string;
  schemeId?: string;
  initialProjectCost?: number;
  initialIsFemale?: boolean;
}

export const FinancialSimulator: React.FC<FinancialSimulatorProps> = ({
  schemeCode,
  schemeId = `sch_${schemeCode.toLowerCase().replace('-', '_')}`,
  initialProjectCost = 100000,
  initialIsFemale = false,
}) => {
  // Scheme default cost constraints
  const getSchemeCostDefaults = (code: string) => {
    switch (code) {
      case 'NSFDC-TL':
        return { min: 140001, max: 5000000, defaultCost: 500000, maxTenure: 7 };
      case 'NSFDC-MCF':
        return { min: 10000, max: 140000, defaultCost: 100000, maxTenure: 3 };
      case 'NSFDC-MSY':
        return { min: 10000, max: 140000, defaultCost: 100000, maxTenure: 3 };
      case 'NSFDC-MKY':
        return { min: 10000, max: 50000, defaultCost: 50000, maxTenure: 3 };
      case 'NSFDC-ELS':
        return { min: 50000, max: 4000000, defaultCost: 500000, maxTenure: 15 };
      default:
        return { min: 10000, max: 5000000, defaultCost: 100000, maxTenure: 5 };
    }
  };

  const defaults = getSchemeCostDefaults(schemeCode);

  const [projectCost, setProjectCost] = useState<number>(
    Math.max(defaults.min, Math.min(defaults.max, initialProjectCost || defaults.defaultCost))
  );
  const [isFemaleApplicant, setIsFemaleApplicant] = useState<boolean>(
    schemeCode === 'NSFDC-MSY' || schemeCode === 'NSFDC-MKY' ? true : initialIsFemale
  );
  const [tenureYears, setTenureYears] = useState<number>(defaults.maxTenure);

  const [result, setResult] = useState<FinancialResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Trigger calculation whenever inputs change
  useEffect(() => {
    let isCancelled = false;

    const runCalculation = async () => {
      setIsLoading(true);
      setErrorMsg(null);

      try {
        const res = await apiClient.calculateFinancing({
          scheme_id: schemeId,
          scheme_code: schemeCode,
          project_cost: projectCost,
          is_female_applicant: isFemaleApplicant,
          override_tenure_years: tenureYears,
        });

        if (!isCancelled) {
          setResult(res);
        }
      } catch (err: any) {
        if (!isCancelled) {
          if (err instanceof ApiError) {
            setErrorMsg(err.message);
          } else {
            setErrorMsg('Unable to perform calculation. Please check your backend connection.');
          }
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    const timer = setTimeout(() => {
      runCalculation();
    }, 250);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [schemeId, schemeCode, projectCost, isFemaleApplicant, tenureYears]);

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 mt-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              Concessional Loan & EMI Simulator
            </h4>
            <p className="text-xs text-slate-500 font-mono">{schemeCode} • Deterministic Financial Engine</p>
          </div>
        </div>

        {schemeCode === 'NSFDC-ELS' && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>0.5% Female Student Rebate Available</span>
          </span>
        )}
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Project Cost Slider & Input */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label htmlFor="cost-slider" className="text-xs font-semibold text-slate-700">
              Total Project / Course Cost
            </label>
            <span className="text-xs font-bold text-gov-blue">{formatINR(projectCost)}</span>
          </div>
          <input
            id="cost-slider"
            type="range"
            min={defaults.min}
            max={defaults.max}
            step={schemeCode === 'NSFDC-TL' ? 25000 : 5000}
            value={projectCost}
            onChange={(e) => setProjectCost(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-gov-blue"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>{formatINR(defaults.min)}</span>
            <span>{formatINR(defaults.max)}</span>
          </div>
        </div>

        {/* Repayment Tenure */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label htmlFor="tenure-select" className="text-xs font-semibold text-slate-700">
              Repayment Tenure
            </label>
            <span className="text-xs font-bold text-slate-900">{tenureYears} Years</span>
          </div>
          <select
            id="tenure-select"
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white focus:ring-2 focus:ring-amber-500 font-medium"
          >
            {Array.from({ length: defaults.maxTenure }, (_, i) => i + 1).map((yr) => (
              <option key={yr} value={yr}>
                {yr} {yr === 1 ? 'Year' : 'Years'} ({yr * 12} Monthly EMIs)
              </option>
            ))}
          </select>
          <p className="text-[10px] text-slate-400">Official maximum: {defaults.maxTenure} years</p>
        </div>

        {/* Female Rebate Toggle */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-700 block">Applicant Category Concession</label>
          <label
            htmlFor="female-rebate-toggle"
            className="flex items-center gap-2 p-2 border border-slate-300 rounded-lg bg-white cursor-pointer hover:bg-slate-50 text-xs"
          >
            <input
              id="female-rebate-toggle"
              type="checkbox"
              checked={isFemaleApplicant}
              disabled={schemeCode === 'NSFDC-MSY' || schemeCode === 'NSFDC-MKY'}
              onChange={(e) => setIsFemaleApplicant(e.target.checked)}
              className="rounded text-gov-blue focus:ring-amber-500 w-4 h-4"
            />
            <span className="font-medium text-slate-800">
              Female Beneficiary {schemeCode === 'NSFDC-ELS' && '(0.5% Rebate)'}
            </span>
          </label>
          <p className="text-[10px] text-slate-400">
            {schemeCode === 'NSFDC-MSY' ? 'Exclusive 4% female rate' : 'Concessional government rates apply'}
          </p>
        </div>
      </div>

      {/* Results Cards Breakdown */}
      {result && (
        <div className="space-y-4 pt-2 border-t border-slate-200">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
              <span className="text-[11px] font-semibold text-slate-500 block">Eligible Loan (90%)</span>
              <span className="text-base sm:text-lg font-bold text-gov-blue">
                {formatINR(result.eligible_loan_amount)}
              </span>
            </div>

            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
              <span className="text-[11px] font-semibold text-slate-500 block">
                Self Contribution (10%)
              </span>
              <span className="text-base sm:text-lg font-bold text-amber-700">
                {formatINR(result.applicant_contribution)}
              </span>
            </div>

            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
              <span className="text-[11px] font-semibold text-slate-500 block">Applied Interest Rate</span>
              <span className="text-base sm:text-lg font-bold text-emerald-800">
                {result.applied_interest_rate}% p.a.
              </span>
            </div>

            <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200 shadow-sm">
              <span className="text-[11px] font-semibold text-emerald-800 block">Estimated Monthly EMI</span>
              <span className="text-base sm:text-lg font-black text-emerald-900">
                {formatINR(result.estimated_monthly_emi)}
              </span>
            </div>
          </div>

          {/* Moratorium & Repayment Summary */}
          <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center gap-1.5 font-medium">
              <Clock className="w-4 h-4 text-gov-blue" />
              <span>
                Moratorium Period: <strong className="text-slate-900">{result.moratorium_months} Months</strong> (Repayments begin after grace period)
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
              <span>Total Interest: {formatINR(result.total_interest_payable)}</span>
              <span>Total Repayment: {formatINR(result.total_repayment_amount)}</span>
            </div>
          </div>

          {/* Visual Margin vs Loan Bar */}
          <div>
            <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
              <span>Funding Structure</span>
              <span>90% NSFDC Share • 10% Beneficiary Margin</span>
            </div>
            <div className="w-full h-3 bg-amber-200 rounded-full overflow-hidden flex">
              <div
                className="bg-gov-blue h-full"
                style={{ width: `${100 - result.margin_percentage}%` }}
                title={`NSFDC Loan: ${formatINR(result.eligible_loan_amount)}`}
              />
              <div
                className="bg-amber-500 h-full"
                style={{ width: `${result.margin_percentage}%` }}
                title={`Margin: ${formatINR(result.applicant_contribution)}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
