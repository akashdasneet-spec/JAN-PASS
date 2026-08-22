"""
PyTest Test Suite for JAN-PASS Application Readiness Score (ARS) Engine (Stage 3.5)
"""

import pytest
from app.engine.ars_engine import calculate_application_readiness
from app.schemas.ars import ARSWeightConfiguration
from app.schemas.eligibility import (
    EligibilityStatus,
    SingleSchemeEligibilityResult,
)
from app.schemas.financial import FinancialResult
from app.schemas.partner import PartnerLocationRecord
from app.schemas.profile import (
    ApplicantProfile,
    FinancialProfile,
    IdentityDemographicProfile,
    LifeGoalCategory,
    SocialCategoryType,
    ValueState,
    ValueWrapper,
)


def create_sample_profile_for_ars(
    available_docs_count: int = 5,
    margin_state: ValueState = ValueState.KNOWN,
) -> ApplicantProfile:
    """Helper to build test profiles with document states."""
    all_docs = [
        "caste_certificate",
        "income_certificate",
        "aadhaar_card_proof",
        "project_viability_report",
        "bank_passbook_first_page",
    ]
    doc_map = {}
    for i, doc in enumerate(all_docs):
        doc_map[doc] = "AVAILABLE" if i < available_docs_count else "MISSING"

    return ApplicantProfile(
        profile_id="prof_ars_01",
        created_at="2026-08-22T19:00:00Z",
        updated_at="2026-08-22T19:00:00Z",
        life_goal=LifeGoalCategory.MICRO_ENTERPRISE,
        identity=IdentityDemographicProfile(
            social_category=ValueWrapper(value=SocialCategoryType.SC, state=ValueState.KNOWN),
            age=ValueWrapper(value=28, state=ValueState.KNOWN),
            gender=ValueWrapper(value="Male", state=ValueState.KNOWN),
            state=ValueWrapper(value="Maharashtra", state=ValueState.KNOWN),
            district=ValueWrapper(value="Nagpur", state=ValueState.KNOWN),
        ),
        financial=FinancialProfile(
            annual_family_income=ValueWrapper(value=240000.0, state=ValueState.KNOWN),
            proposed_project_cost=ValueWrapper(value=300000.0, state=ValueState.KNOWN),
            applicant_margin_contribution=ValueWrapper(value=30000.0, state=margin_state),
        ),
        documents=doc_map,
    )


def create_sample_eligibility_result(
    status: EligibilityStatus = EligibilityStatus.ELIGIBLE,
) -> SingleSchemeEligibilityResult:
    """Helper to build test eligibility results."""
    return SingleSchemeEligibilityResult(
        scheme_id="sch_nsfdc_tl",
        scheme_code="NSFDC-TL",
        status=status,
        rule_set_version="2026.1.0",
        passed_rules=[],
        failed_rules=[],
        missing_information=[],
        verification_requirements=["Tehsildar Income Certificate required."] if status == EligibilityStatus.REQUIRES_VERIFICATION else [],
        evidence_claims=[],
        evaluation_timestamp="2026-08-22T19:00:00Z",
    )


def create_sample_partner(distance_km: float = 12.0) -> PartnerLocationRecord:
    """Helper to build test partner location."""
    return PartnerLocationRecord(
        partner_id="part_01",
        partner_name="District SC Development Corporation",
        category="SCA",
        office_address="Station Road, Nagpur",
        district="Nagpur",
        state="Maharashtra",
        latitude=21.1458,
        longitude=79.0882,
        supported_scheme_codes=["NSFDC-TL", "NSFDC-MCF"],
        distance_km=distance_km,
        freshness_status="VERIFIED_OFFICIAL",
        verification_date="2026-08-22",
    )


# ============================================================================
# 1. MAXIMUM & MINIMUM ARS SCORE TESTS
# ============================================================================

def test_maximum_readiness_score_100():
    profile = create_sample_profile_for_ars(available_docs_count=5)
    elig_res = create_sample_eligibility_result(EligibilityStatus.ELIGIBLE)
    fin_res = FinancialResult(
        calculation_id="calc_1",
        scheme_code="NSFDC-TL",
        calculation_version="2026.1.0",
        project_cost=300000.0,
        eligible_loan_amount=270000.0,
        applicant_contribution=30000.0,
        margin_percentage=10.0,
        base_interest_rate=8.0,
        female_rebate_applied=0.0,
        applied_interest_rate=8.0,
        tenure_months=60,
        moratorium_months=6,
        estimated_monthly_emi=5474.0,
        total_interest_payable=58440.0,
        total_repayment_amount=328440.0,
        assumptions=[],
        disclaimer="",
        timestamp="2026-08-22T19:00:00Z",
    )
    partner = create_sample_partner(distance_km=8.5)

    ars = calculate_application_readiness(elig_res, profile, fin_res, partner)

    assert ars.final_ars_score == 100
    assert ars.subscores["eligibility"].raw_score == 100.0
    assert ars.subscores["document_readiness"].raw_score == 100.0
    assert ars.subscores["financial_feasibility"].raw_score == 100.0
    assert ars.subscores["partner_routing"].raw_score == 100.0
    assert len(ars.key_readiness_gaps) == 0


def test_ineligible_profile_low_score():
    profile = create_sample_profile_for_ars(available_docs_count=0)
    elig_res = create_sample_eligibility_result(EligibilityStatus.NOT_ELIGIBLE)

    ars = calculate_application_readiness(elig_res, profile, None, None)

    # Eligibility = 0, Documents = 0, Financial = ~70*0.20=14, Routing = 20*0.15=3 -> Total ~ 17
    assert ars.final_ars_score <= 20
    assert ars.subscores["eligibility"].status == "CRITICAL_MISSING"


# ============================================================================
# 2. INTERMEDIATE SCORE & GAPS BREAKDOWN TESTS
# ============================================================================

def test_intermediate_readiness_with_verification_and_missing_docs():
    # 3 of 5 documents available, requires verification
    profile = create_sample_profile_for_ars(available_docs_count=3)
    elig_res = create_sample_eligibility_result(EligibilityStatus.REQUIRES_VERIFICATION)
    partner = create_sample_partner(distance_km=15.0)

    ars = calculate_application_readiness(elig_res, profile, None, partner)

    # Eligibility: 60 * 0.35 = 21.0
    # Documents: 60 * 0.30 = 18.0
    # Financial: 70 * 0.20 = 14.0
    # Routing: 100 * 0.15 = 15.0
    # Total = 21.0 + 18.0 + 14.0 + 15.0 = 68.0
    assert ars.final_ars_score == 68
    assert len(ars.key_readiness_gaps) > 0
    assert any("Income Certificate" in gap for gap in ars.key_readiness_gaps)
    assert any("Missing document" in gap for gap in ars.key_readiness_gaps)


# ============================================================================
# 3. WEIGHT CONFIGURATION & REPRODUCIBILITY TESTS
# ============================================================================

def test_custom_weight_configuration():
    profile = create_sample_profile_for_ars(available_docs_count=5)
    elig_res = create_sample_eligibility_result(EligibilityStatus.ELIGIBLE)
    custom_weights = ARSWeightConfiguration(
        version="custom",
        w_eligibility=0.50,
        w_document=0.50,
        w_financial=0.0,
        w_routing=0.0,
    )

    ars = calculate_application_readiness(
        elig_res, profile, None, None, weights=custom_weights
    )

    # 100 * 0.50 + 100 * 0.50 = 100
    assert ars.final_ars_score == 100
    assert ars.subscores["eligibility"].weight == 0.50
    assert ars.subscores["document_readiness"].weight == 0.50


def test_ars_calculation_reproducibility():
    profile = create_sample_profile_for_ars(available_docs_count=4)
    elig_res = create_sample_eligibility_result(EligibilityStatus.ELIGIBLE)
    partner = create_sample_partner(distance_km=20.0)

    ars1 = calculate_application_readiness(elig_res, profile, None, partner)
    ars2 = calculate_application_readiness(elig_res, profile, None, partner)

    assert ars1.final_ars_score == ars2.final_ars_score
    assert ars1.subscores["document_readiness"].raw_score == ars2.subscores["document_readiness"].raw_score
    assert ars1.key_readiness_gaps == ars2.key_readiness_gaps
