"""
JAN-PASS Application Readiness Score (ARS) Engine (Stage 3.5)

Pure Python execution engine for calculating explainable 0-100 Application Readiness Index.
ZERO AI dependencies. ZERO network calls. ZERO database dependencies during calculation.
"""

from datetime import datetime, timezone
from typing import List, Optional
import uuid

from app.schemas.ars import ARSResult, ARSSubscoreDetail, ARSWeightConfiguration
from app.schemas.eligibility import EligibilityStatus, SingleSchemeEligibilityResult
from app.schemas.financial import FinancialResult
from app.schemas.partner import PartnerLocationRecord
from app.schemas.profile import ApplicantProfile, DocumentStatus, ValueState

ARS_CALCULATION_VERSION = "2026.1.0-ARS_WEIGHTED"
MANDATORY_ARS_DISCLAIMER = (
    "The Application Readiness Score (ARS) is an indicative readiness metric designed to help beneficiaries "
    "prepare their documentation and profile before visiting official State Channelising Agency (SCA) branches. "
    "ARS is NOT a credit score (e.g. CIBIL), NOT a government loan approval decision, and NOT a guarantee of loan sanction."
)

DEFAULT_MANDATORY_DOCUMENTS = [
    "caste_certificate",
    "income_certificate",
    "aadhaar_card_proof",
    "project_viability_report",
    "bank_passbook_first_page",
]


def calculate_application_readiness(
    eligibility_result: SingleSchemeEligibilityResult,
    profile: ApplicantProfile,
    financial_result: Optional[FinancialResult] = None,
    nearest_partner: Optional[PartnerLocationRecord] = None,
    weights: Optional[ARSWeightConfiguration] = None,
) -> ARSResult:
    """
    Calculates the 0-100 Application Readiness Score (ARS) and subscore breakdown.
    Pure function with zero AI dependencies.
    """
    weights = weights or ARSWeightConfiguration()

    readiness_gaps: List[str] = []
    recommended_actions: List[str] = []

    # =========================================================================
    # 1. Eligibility Subscore (Weight: 35%)
    # =========================================================================
    eligibility_status = eligibility_result.status
    if eligibility_status == EligibilityStatus.ELIGIBLE:
        raw_eligibility = 100.0
        elig_status_str = "EXCELLENT"
        elig_explanation = "Profile satisfies all verified scheme eligibility criteria."
    elif eligibility_status == EligibilityStatus.REQUIRES_VERIFICATION:
        raw_eligibility = 60.0
        elig_status_str = "GOOD"
        elig_explanation = "Baseline criteria met; official physical document verification required."
        for req in eligibility_result.verification_requirements:
            readiness_gaps.append(req)
            recommended_actions.append(f"Obtain official certificate: {req}")
    elif eligibility_status == EligibilityStatus.INSUFFICIENT_INFORMATION:
        raw_eligibility = 30.0
        elig_status_str = "NEEDS_WORK"
        elig_explanation = "Critical eligibility fields are missing or unknown."
        for missing in eligibility_result.missing_information:
            readiness_gaps.append(f"Missing field: {missing.target_field}")
            recommended_actions.append(missing.suggested_action)
    else:  # NOT_ELIGIBLE
        raw_eligibility = 0.0
        elig_status_str = "CRITICAL_MISSING"
        elig_explanation = "Profile does not satisfy one or more mandatory eligibility rules."
        for failed in eligibility_result.failed_rules:
            readiness_gaps.append(failed.failure_reason)

    weighted_eligibility = round(raw_eligibility * weights.w_eligibility, 2)

    # =========================================================================
    # 2. Document Readiness Subscore (Weight: 30%)
    # =========================================================================
    total_docs = len(DEFAULT_MANDATORY_DOCUMENTS)
    available_docs_count = 0
    missing_docs: List[str] = []

    for doc_name in DEFAULT_MANDATORY_DOCUMENTS:
        doc_status = profile.documents.get(doc_name)
        if doc_status in (DocumentStatus.AVAILABLE, "AVAILABLE"):
            available_docs_count += 1
        else:
            missing_docs.append(doc_name.replace("_", " ").title())

    raw_document = round((available_docs_count / float(total_docs)) * 100.0, 2)
    weighted_document = round(raw_document * weights.w_document, 2)

    if raw_document >= 80.0:
        doc_status_str = "EXCELLENT"
        doc_explanation = f"{available_docs_count} of {total_docs} mandatory documents ready."
    elif raw_document >= 50.0:
        doc_status_str = "GOOD"
        doc_explanation = f"{available_docs_count} of {total_docs} documents ready. Prepare remaining certificates."
    else:
        doc_status_str = "NEEDS_WORK"
        doc_explanation = f"Only {available_docs_count} of {total_docs} documents available."

    for md in missing_docs:
        readiness_gaps.append(f"Missing document: {md}")
        recommended_actions.append(f"Arrange valid copy of {md}.")

    # =========================================================================
    # 3. Financial Feasibility Subscore (Weight: 20%)
    # =========================================================================
    if financial_result is not None:
        margin_state = profile.financial.applicant_margin_contribution.state
        if financial_result.project_cost <= 5000000.0 and margin_state == ValueState.KNOWN:
            raw_financial = 100.0
            fin_status_str = "EXCELLENT"
            fin_explanation = "Project cost is within scheme limits and 10% beneficiary margin is confirmed."
        elif margin_state != ValueState.KNOWN:
            raw_financial = 60.0
            fin_status_str = "GOOD"
            fin_explanation = "Project cost valid; applicant self-contribution margin needs confirmation."
            readiness_gaps.append("Beneficiary margin money contribution unconfirmed.")
            recommended_actions.append(f"Confirm availability of ₹{financial_result.applicant_contribution:,.2f} margin money.")
        else:
            raw_financial = 40.0
            fin_status_str = "NEEDS_WORK"
            fin_explanation = "Project cost parameters require review against scheme ceilings."
    else:
        if profile.financial.annual_family_income.state == ValueState.KNOWN:
            raw_financial = 70.0
            fin_status_str = "GOOD"
            fin_explanation = "Income known; run financial simulation to verify margin requirement."
        else:
            raw_financial = 30.0
            fin_status_str = "NEEDS_WORK"
            fin_explanation = "Financial information incomplete."

    weighted_financial = round(raw_financial * weights.w_financial, 2)

    # =========================================================================
    # 4. Partner Routing Subscore (Weight: 15%)
    # =========================================================================
    if nearest_partner is not None:
        dist = nearest_partner.distance_km if nearest_partner.distance_km is not None else 10.0
        if nearest_partner.freshness_status == "VERIFIED_OFFICIAL" and dist <= 25.0:
            raw_routing = 100.0
            rout_status_str = "EXCELLENT"
            rout_explanation = f"Verified channel partner ({nearest_partner.partner_name}) located {dist:.1f} km away."
        elif dist <= 75.0:
            raw_routing = 75.0
            rout_status_str = "GOOD"
            rout_explanation = f"Authorized partner ({nearest_partner.partner_name}) located {dist:.1f} km away in neighboring area."
        else:
            raw_routing = 50.0
            rout_status_str = "NEEDS_WORK"
            rout_explanation = f"Partner ({nearest_partner.partner_name}) located {dist:.1f} km away. Physical confirmation recommended."
    else:
        raw_routing = 20.0
        rout_status_str = "NEEDS_WORK"
        rout_explanation = "No local channel partner selected yet. Locate nearest district SCA branch."
        recommended_actions.append("Select your district to find the nearest authorized State Channelising Agency.")

    weighted_routing = round(raw_routing * weights.w_routing, 2)

    # =========================================================================
    # 5. Composite Score Calculation
    # =========================================================================
    final_score = int(round(weighted_eligibility + weighted_document + weighted_financial + weighted_routing))
    final_score = max(0, min(100, final_score))

    # De-duplicate recommended actions and gaps
    readiness_gaps = list(dict.fromkeys(readiness_gaps))
    recommended_actions = list(dict.fromkeys(recommended_actions))

    return ARSResult(
        ars_id=f"ars_{uuid.uuid4().hex[:12]}",
        scheme_code=eligibility_result.scheme_code,
        final_ars_score=final_score,
        calculation_version=ARS_CALCULATION_VERSION,
        subscores={
            "eligibility": ARSSubscoreDetail(
                raw_score=raw_eligibility,
                weight=weights.w_eligibility,
                weighted_score=weighted_eligibility,
                status=elig_status_str,
                explanation=elig_explanation,
            ),
            "document_readiness": ARSSubscoreDetail(
                raw_score=raw_document,
                weight=weights.w_document,
                weighted_score=weighted_document,
                status=doc_status_str,
                explanation=doc_explanation,
            ),
            "financial_feasibility": ARSSubscoreDetail(
                raw_score=raw_financial,
                weight=weights.w_financial,
                weighted_score=weighted_financial,
                status=fin_status_str,
                explanation=fin_explanation,
            ),
            "partner_routing": ARSSubscoreDetail(
                raw_score=raw_routing,
                weight=weights.w_routing,
                weighted_score=weighted_routing,
                status=rout_status_str,
                explanation=rout_explanation,
            ),
        },
        key_readiness_gaps=readiness_gaps,
        recommended_actions=recommended_actions,
        disclaimer=MANDATORY_ARS_DISCLAIMER,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
