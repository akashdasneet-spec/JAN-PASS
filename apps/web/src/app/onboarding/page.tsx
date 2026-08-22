'use client';

import React, { useState } from 'react';
import { ApplicantProfile, SingleSchemeEligibilityResult } from '@janpass/contracts';
import { apiClient, ApiError } from '@/lib/api-client';
import { ProfileForm } from '@/components/profile-form';
import { SchemeResults } from '@/components/scheme-results';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function OnboardingPage() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [results, setResults] = useState<SingleSchemeEligibilityResult[] | null>(null);
  const [lastProfile, setLastProfile] = useState<ApplicantProfile | null>(null);

  const handleProfileSubmit = async (profile: ApplicantProfile) => {
    setIsLoading(true);
    setErrorMsg(null);
    setLastProfile(profile);

    try {
      const response = await apiClient.evaluateSchemes(profile);
      setResults(response.matched_schemes);
    } catch (err: any) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg(
          "We're unable to connect to the backend evaluation service. Please make sure the backend is running."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setErrorMsg(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-gov-blue transition-colors focus-visible:ring-2 focus-visible:ring-amber-500 rounded p-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Overview</span>
        </Link>

        <span className="text-xs text-slate-500 font-medium">
          Deterministic Rules Engine • v2026.1.0
        </span>
      </div>

      {/* Error Alert with Retry */}
      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 sm:p-5 text-sm text-red-800 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Connection / Evaluation Issue</p>
              <p className="text-xs sm:text-sm mt-0.5 text-red-700">{errorMsg}</p>
            </div>
          </div>

          {lastProfile && (
            <button
              onClick={() => handleProfileSubmit(lastProfile)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 bg-red-700 hover:bg-red-800 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Retry Evaluation</span>
            </button>
          )}
        </div>
      )}

      {/* View Switch: Results or Profile Form */}
      {results && lastProfile ? (
        <SchemeResults
          results={results}
          profile={lastProfile}
          onReset={handleReset}
          initialProjectCost={lastProfile.financial.proposed_project_cost.value || 100000}
          initialIsFemale={lastProfile.identity.gender.value === 'Female'}
        />
      ) : (
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Check Your Scheme Options
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Provide basic information to see all concessional schemes you qualify for.
            </p>
          </div>

          <ProfileForm onSubmit={handleProfileSubmit} isLoading={isLoading} />
        </div>
      )}


    </div>
  );
}
