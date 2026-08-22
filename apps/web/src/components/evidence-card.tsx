import React from 'react';
import { EvidenceClaim } from '@janpass/contracts';
import { ShieldCheck, ExternalLink } from 'lucide-react';

interface EvidenceCardProps {
  claim: EvidenceClaim;
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({ claim }) => {
  return (
    <div className="bg-blue-50/60 border border-blue-200 rounded-lg p-3 sm:p-4 text-xs sm:text-sm mt-3 text-slate-800">
      <div className="flex items-center gap-2 text-gov-blue font-semibold mb-1.5">
        <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" aria-hidden="true" />
        <span>Verified Government Benchmark</span>
      </div>

      <p className="text-slate-700 leading-relaxed mb-2 font-medium">
        &ldquo;{claim.claim_text}&rdquo;
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-2 border-t border-blue-100">
        <span className="font-semibold text-slate-700">
          Source: {claim.source_title} ({claim.source_reference})
        </span>
        {claim.source_url && (
          <a
            href={claim.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-900 underline inline-flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-amber-500 rounded"
          >
            <span>Official Portal</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
};
