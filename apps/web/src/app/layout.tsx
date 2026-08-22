import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'JAN-PASS — Financial Scheme Discovery & Application Readiness Platform',
  description:
    'AI-powered and deterministic financial scheme matching, concessional loan simulation, and application readiness platform for marginalized entrepreneurs and students.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        {/* Government / Institutional Public Service Banner */}
        <header className="bg-gov-blue text-white shadow-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-3 font-semibold text-lg sm:text-xl tracking-tight focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
              aria-label="JAN-PASS Home"
            >
              <div className="w-8 h-8 rounded bg-amber-500 flex items-center justify-center font-bold text-slate-900 text-sm">
                JP
              </div>
              <div className="flex flex-col">
                <span className="font-bold leading-tight">JAN-PASS</span>
                <span className="text-xs text-blue-200 font-normal hidden sm:inline">
                  Ministry of Social Justice & Empowerment Ecosystem
                </span>
              </div>
            </Link>

            <nav className="flex items-center gap-4 text-sm font-medium">
              <Link
                href="/#how-it-works"
                className="text-blue-100 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-amber-400 p-1.5 rounded"
              >
                How It Works
              </Link>
              <Link
                href="/onboarding"
                className="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-1.5 rounded-md font-semibold text-xs sm:text-sm shadow-sm transition-all focus-visible:ring-2 focus-visible:ring-white"
              >
                Check Schemes
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {children}
        </main>

        {/* Accessible Trust & Public Service Footer */}
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-xs sm:text-sm py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-6">
            <div className="max-w-md">
              <p className="font-bold text-white text-base mb-1">JAN-PASS</p>
              <p className="text-slate-400 leading-relaxed mb-3">
                Smart Scheme Discovery & Application Readiness Platform. Built for SIH Problem Statement 26092.
              </p>
              <p className="text-slate-400">
                Official Sources: National Scheduled Castes Finance and Development Corporation (NSFDC) & PM-SURAJ.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-semibold text-white">Trust & Compliance</span>
              <span className="text-slate-400">✓ Deterministic Rules Engine (No AI Loan Authority)</span>
              <span className="text-slate-400">✓ Zero-PII Collection Policy (DPDP Act 2023)</span>
              <span className="text-slate-400">✓ WCAG 2.1 AA Accessible Interface</span>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-4 border-t border-slate-800 text-center text-slate-400 text-xs">
            © 2026 JAN-PASS. Indicative application readiness platform. Not an official government loan sanctioning portal.
          </div>
        </footer>
      </body>
    </html>
  );
}
