/**
 * JAN-PASS Canonical Partner & GIS Spatial Contract
 */

export type PartnerCategoryType = 'SCA' | 'PSB' | 'RRB' | 'NBFC-MFI';

export type PartnerDataFreshnessStatus = 
  | 'VERIFIED_OFFICIAL' 
  | 'BRANCH_PHYSICAL_VERIFICATION_REQUIRED' 
  | 'STALE_DATA' 
  | 'UNVERIFIED';

export interface PartnerLocationRecord {
  partner_id: string;
  partner_name: string;
  category: PartnerCategoryType;
  office_address: string;
  district: string;
  state: string;
  contact_phone?: string;
  latitude: number;
  longitude: number;
  supported_scheme_codes: string[];
  distance_km?: number;
  freshness_status: PartnerDataFreshnessStatus;
  verification_date: string;
}

export interface PartnerSpatialQueryRequest {
  latitude?: number;
  longitude?: number;
  district?: string;
  state?: string;
  scheme_code?: string;
  max_radius_km?: number;
}

export interface PartnerSpatialQueryResponse {
  query_timestamp: string;
  matched_count: number;
  partners: PartnerLocationRecord[];
  notice: string;
}
