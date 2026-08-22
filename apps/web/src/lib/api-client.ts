/**
 * JAN-PASS Centralized Typed API Client
 * Connects frontend to deterministic FastAPI backend endpoints.
 */

import {
  ApplicantProfile,
  SingleSchemeEligibilityResult,
  FinancialCalculationInput,
  FinancialResult,
  ARSResult,
  PartnerSpatialQueryRequest,
  PartnerSpatialQueryResponse,
  Scheme,
} from '@janpass/contracts';

function getApiBaseUrl(): string {

  if (process.env.NEXT_PUBLIC_API_BASE_URL !== undefined) {
    return process.env.NEXT_PUBLIC_API_BASE_URL;
  }
  // In production (e.g. Vercel deployment), use same-origin relative URLs
  if (process.env.NODE_ENV === 'production' || process.env.VERCEL) {
    return '';
  }
  // Local development fallback
  return 'http://localhost:8000';
}

const API_BASE_URL = getApiBaseUrl();
const DEFAULT_TIMEOUT_MS = 10000;


export interface RFC7807Error {
  type?: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
  errors?: any[];
}

export class ApiError extends Error {
  public status: number;
  public rfcError?: RFC7807Error;

  constructor(message: string, status: number, rfcError?: RFC7807Error) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.rfcError = rfcError;
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let rfcError: RFC7807Error | undefined;
      let errorMsg = `Server returned status ${response.status}`;
      try {
        rfcError = await response.json();
        if (rfcError && rfcError.detail) {
          errorMsg = typeof rfcError.detail === 'string' ? rfcError.detail : JSON.stringify(rfcError.detail);
        }
      } catch {
        // Response was not JSON
      }
      throw new ApiError(errorMsg, response.status, rfcError);
    }

    return (await response.json()) as T;
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err instanceof ApiError) {
      throw err;
    }
    if (err.name === 'AbortError') {
      throw new ApiError('Request timed out. Please check your internet connection and try again.', 408);
    }
    throw new ApiError(
      "We're unable to connect to the backend right now. Your information has not been lost. Please ensure the backend is running.",
      503
    );
  }
}

export interface SchemeEvaluationResponse {
  is_deterministic: boolean;
  ai_assisted: boolean;
  profile_id: string;
  evaluated_count: number;
  matched_schemes: SingleSchemeEligibilityResult[];
}

export interface ProfileValidationResponse {
  is_valid: boolean;
  is_complete: boolean;
  missing_required_fields: string[];
  uncertain_fields: string[];
  notice: string;
}

export const apiClient = {
  /**
   * Health check for system connectivity.
   */
  async checkHealth(): Promise<{ status: string; active_schemes_loaded: number }> {
    return request<{ status: string; active_schemes_loaded: number }>('/api/health');
  },


  /**
   * Fetch all active schemes.
   */
  async listSchemes(): Promise<Scheme[]> {
    return request<Scheme[]>('/api/v1/schemes');
  },

  /**
   * Evaluates an ApplicantProfile against deterministic rules.
   */
  async evaluateSchemes(profile: ApplicantProfile): Promise<SchemeEvaluationResponse> {
    return request<SchemeEvaluationResponse>('/api/v1/schemes/evaluate', {
      method: 'POST',
      body: JSON.stringify({ profile }),
    });
  },

  /**
   * Validates profile completeness and uncertain fields.
   */
  async validateProfile(profile: ApplicantProfile): Promise<ProfileValidationResponse> {
    return request<ProfileValidationResponse>('/api/v1/profile/validate', {
      method: 'POST',
      body: JSON.stringify(profile),
    });
  },

  /**
   * Computes concessional financing breakdown.
   */
  async calculateFinancing(input: FinancialCalculationInput): Promise<FinancialResult> {
    return request<FinancialResult>('/api/v1/financial/calculate', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  /**
   * Computes Application Readiness Score (ARS).
   */
  async calculateARS(req: {
    eligibility_result: SingleSchemeEligibilityResult;
    profile: ApplicantProfile;
    financial_result?: FinancialResult;
  }): Promise<ARSResult> {
    return request<ARSResult>('/api/v1/ars/calculate', {
      method: 'POST',
      body: JSON.stringify(req),
    });
  },

  /**
   * Extracts canonical profile from conversational natural language.
   */
  async extractProfileFromMessage(
    message: string,
    existingProfile?: ApplicantProfile
  ): Promise<{
    is_deterministic_fallback: boolean;
    extracted_profile: ApplicantProfile;
    ai_summary: string;
    uncertain_fields: string[];
    next_suggested_question?: string;
  }> {
    return request('/api/v1/ai/extract-profile', {
      method: 'POST',
      body: JSON.stringify({ message, existing_profile: existingProfile }),
    });
  },

  /**
   * Searches and ranks channel partners geographically.
   */
  async searchPartners(query: PartnerSpatialQueryRequest): Promise<PartnerSpatialQueryResponse> {
    return request<PartnerSpatialQueryResponse>('/api/v1/partners/search', {
      method: 'POST',
      body: JSON.stringify(query),
    });
  },
};

