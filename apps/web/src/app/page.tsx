import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Calculator,
  Compass,
  FileCheck2,
  HelpCircle,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto pt-6 sm:pt-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-gov-blue text-xs sm:text-sm font-semibold">
          <ShieldCheck className="w-4 h-4 text-gov-blue" />
          <span>Verified Guidelines • Ministry of Social Justice & Empowerment</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-tight">
          Find Concessional Government Loans Tailored for You
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          JAN-PASS helps Scheduled Caste entrepreneurs and students discover official concessional credit schemes, verify eligibility criteria, and prepare before visiting bank branches.
        </p>

        {/* Primary and Secondary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/onboarding"
            className="w-full sm:w-auto bg-gov-blue hover:bg-blue-900 text-white px-8 py-3.5 rounded-xl font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 focus-visible:ring-4 focus-visible:ring-amber-400"
          >
            <span>Check My Scheme Options</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <a
            href="#how-it-works"
            className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-6 py-3.5 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2"
          >
            <HelpCircle className="w-5 h-5 text-slate-500" />
            <span>How It Works</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-500 font-medium">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            Zero PII or Aadhaar required
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            Official NSFDC 2026 guidelines
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            100% Deterministic Rules
          </span>
        </div>
      </section>

      {/* Value Pillars Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-gov-blue">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Deterministic Matching</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Transparent scheme evaluation based strictly on official NSFDC income ceilings and target category criteria. No guessing.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800">
            <Calculator className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Concessional Loan Math</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Clear calculations with 90% government loan share, 10% margin requirement, reducing interest rates, and female rebates.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Application Readiness</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Clear document checklist and nearest State Channelising Agency (SCA) office locator so you are fully prepared before applying.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            How JAN-PASS Works in 3 Simple Steps
          </h2>
          <p className="text-sm text-slate-600">
            Designed for ease of access on mobile devices without any complicated paperwork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="text-2xl font-black text-gov-blue">01</div>
            <h4 className="font-bold text-slate-900 text-base">Answer Simple Questions</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tell us your approximate income, district, and loan purpose using our guided form.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-2xl font-black text-gov-blue">02</div>
            <h4 className="font-bold text-slate-900 text-base">Get Evidence-Backed Matches</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              View eligible schemes with direct citations from the official NSFDC guidelines.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-2xl font-black text-gov-blue">03</div>
            <h4 className="font-bold text-slate-900 text-base">Visit Authorized Branch</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Take your ready document checklist directly to your district SC Corporation office.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 bg-gov-blue hover:bg-blue-900 text-white px-8 py-3 rounded-xl font-bold text-sm shadow transition-colors"
          >
            <span>Start Scheme Evaluation Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
