'use client';

import React, { useState, useEffect } from 'react';
import {
  INDIAN_STATES,
  INDIAN_UNION_TERRITORIES,
  PartnerLocationRecord,
  PartnerSpatialQueryResponse,
} from '@janpass/contracts';

import { apiClient, ApiError } from '@/lib/api-client';
import {
  MapPin,
  Building2,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Search,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

interface PartnerLocatorProps {
  schemeCode?: string;
  initialDistrict?: string;
  initialState?: string;
}

export const PartnerLocator: React.FC<PartnerLocatorProps> = ({
  schemeCode,
  initialDistrict = 'Nagpur',
  initialState = 'Maharashtra',
}) => {
  const [district, setDistrict] = useState<string>(initialDistrict);
  const [state, setState] = useState<string>(initialState);
  const [radiusKm, setRadiusKm] = useState<number>(100);

  const [partnerResponse, setPartnerResponse] = useState<PartnerSpatialQueryResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const searchPartners = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await apiClient.searchPartners({
        state: state.trim() || undefined,
        district: district.trim() || undefined,
        scheme_code: schemeCode,
        max_radius_km: radiusKm,
      });
      setPartnerResponse(res);
    } catch (err: any) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Unable to search partner directories.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    searchPartners();
  }, [schemeCode, state, district]);

  const getFreshnessBadge = (status: string) => {
    if (status === 'VERIFIED_OFFICIAL') {
      return (
        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span>Verified Official</span>
        </span>
      );
    }
    if (status === 'BRANCH_PHYSICAL_VERIFICATION_REQUIRED') {
      return (
        <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
          <AlertTriangle className="w-3 h-3 text-amber-600" />
          <span>Physical Confirmation Recommended</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
        <span>Directory Listed</span>
      </span>
    );
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 mt-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-gov-blue">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              Authorized Channel Partner Locator & SCA Branches
            </h4>
            <p className="text-xs text-slate-500 font-mono">
              Proximity Routing Engine • NSFDC & State SC Development Corporations
            </p>
          </div>
        </div>
      </div>

      {/* Search Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-3.5 rounded-lg border border-slate-200 shadow-sm">
        <div>
          <label htmlFor="partner-state-select" className="block text-xs font-semibold text-slate-700 mb-1">
            State / UT
          </label>
          <select
            id="partner-state-select"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full p-2 border border-slate-300 rounded-md text-xs bg-white focus:ring-2 focus:ring-amber-500 font-medium"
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
          <label htmlFor="partner-district-input" className="block text-xs font-semibold text-slate-700 mb-1">
            District Name
          </label>
          <input
            id="partner-district-input"
            type="text"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="e.g. Nagpur, Varanasi, Bhopal"
            className="w-full p-2 border border-slate-300 rounded-md text-xs focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={searchPartners}
            disabled={isLoading}
            className="w-full bg-gov-blue hover:bg-blue-900 text-white p-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            {isLoading ? (
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Search className="w-3.5 h-3.5" />
            )}
            <span>Filter Partners</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Partners List */}
      {partnerResponse && (
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs text-slate-600 font-semibold px-1">
            <span>
              Found {partnerResponse.matched_count} Authorized Channel Partner(s) in {state}
            </span>
            {schemeCode && <span>Filtered for {schemeCode}</span>}
          </div>

          {partnerResponse.partners.length === 0 ? (
            <div className="bg-white p-6 rounded-lg border border-slate-200 text-center text-slate-500 text-xs">
              No authorized branches found matching the selected district. Try broadening your search or selecting a neighboring district.
            </div>
          ) : (
            <div className="space-y-3">
              {partnerResponse.partners.map((partner) => (
                <div
                  key={partner.partner_id}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-gov-blue flex-shrink-0" />
                      <h5 className="font-bold text-slate-900 text-sm">{partner.partner_name}</h5>
                    </div>

                    {getFreshnessBadge(partner.freshness_status)}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                      <span>{partner.office_address}</span>
                    </div>

                    {partner.contact_phone && (
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="font-mono">{partner.contact_phone}</span>
                      </div>
                    )}
                  </div>

                  {/* Supported Schemes Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 text-[11px]">
                    <span className="font-semibold text-slate-500 mr-1">Supported Schemes:</span>
                    {partner.supported_scheme_codes.map((code) => (
                      <span
                        key={code}
                        className={`px-2 py-0.5 rounded font-mono font-semibold ${
                          code === schemeCode
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Mandatory Routing Notice */}
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-gov-blue flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800 block mb-0.5">Official Routing Notice</strong>
              <span>{partnerResponse.notice}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
