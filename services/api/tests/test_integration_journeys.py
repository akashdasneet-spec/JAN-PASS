"""
JAN-PASS End-to-End Persona Integration Tests (Stage 3.9)

Validates complete multi-step backend journeys across Rules Engine, Financial Engine,
ARS Engine, Spatial Router, and Seed Data repositories.
"""

import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


# ============================================================================
# JOURNEY 1: RAMESH (FIRST-TIME SC MICRO-ENTREPRENEUR)
# ============================================================================

def test_journey_ramesh_micro_entrepreneur():
    """
    Ramesh: 24-year-old SC male from Nagpur, Maharashtra.
    Annual Income: ₹1,80,000, Project Cost: ₹1,00,000 (Motorcycle repair shop).
    Expected: Matches NSFDC-MCF as ELIGIBLE. Excluded from MSY (Female only) & Term Loan (Cost < 1.40L).
    """
    profile = {
        "profile_id": "prof_ramesh_01",
        "created_at": "2026-08-22T19:00:00Z",
        "updated_at": "2026-08-22T19:00:00Z",
        "life_goal": "micro_enterprise",
        "identity": {
            "social_category": {"value": "SC", "state": "KNOWN"},
            "age": {"value": 24, "state": "KNOWN"},
            "gender": {"value": "Male", "state": "KNOWN"},
            "state": {"value": "Maharashtra", "state": "KNOWN"},
            "district": {"value": "Nagpur", "state": "KNOWN"},
        },
        "financial": {
            "annual_family_income": {"value": 180000.0, "state": "KNOWN"},
            "proposed_project_cost": {"value": 100000.0, "state": "KNOWN"},
            "applicant_margin_contribution": {"value": 10000.0, "state": "KNOWN"},
        },
        "documents": {
            "caste_certificate": "AVAILABLE",
            "income_certificate": "AVAILABLE",
            "aadhaar_card_proof": "AVAILABLE",
            "project_viability_report": "AVAILABLE",
            "bank_passbook_first_page": "AVAILABLE",
        },
    }

    # Step 1: Validate Profile
    val_res = client.post("/api/v1/profile/validate", json=profile)
    assert val_res.status_code == 200
    assert val_res.json()["is_complete"] is True

    # Step 2: Evaluate Scheme Matches
    eval_res = client.post("/api/v1/schemes/evaluate", json={"profile": profile})
    assert eval_res.status_code == 200
    eval_data = eval_res.json()

    # Verify MCF matched as ELIGIBLE
    mcf_match = next((s for s in eval_data["matched_schemes"] if s["scheme_code"] == "NSFDC-MCF"), None)
    assert mcf_match is not None
    assert mcf_match["status"] == "ELIGIBLE"

    # Verify MSY failed (Gender != Female)
    msy_match = next((s for s in eval_data["matched_schemes"] if s["scheme_code"] == "NSFDC-MSY"), None)
    assert msy_match is not None
    assert msy_match["status"] == "NOT_ELIGIBLE"

    # Step 3: Concessional Financial Simulation for MCF
    fin_payload = {
        "scheme_id": "sch_nsfdc_mcf",
        "scheme_code": "NSFDC-MCF",
        "project_cost": 100000.0,
        "is_female_applicant": False,
    }
    fin_res = client.post("/api/v1/financial/calculate", json=fin_payload)
    assert fin_res.status_code == 200
    fin_data = fin_res.json()
    assert fin_data["eligible_loan_amount"] == 90000.0
    assert fin_data["applicant_contribution"] == 10000.0
    assert fin_data["applied_interest_rate"] == 6.5
    assert fin_data["estimated_monthly_emi"] == 2758.41
    assert fin_data["moratorium_months"] == 3

    # Step 4: Calculate ARS Score
    ars_payload = {
        "eligibility_result": mcf_match,
        "profile": profile,
        "financial_result": fin_data,
        "nearest_partner": {
            "partner_id": "part_mh_01",
            "partner_name": "Mahatma Phule BC Development Corp (Nagpur)",
            "category": "SCA",
            "office_address": "Civil Lines, Nagpur",
            "district": "Nagpur",
            "state": "Maharashtra",
            "latitude": 21.1458,
            "longitude": 79.0882,
            "supported_scheme_codes": ["NSFDC-MCF"],
            "distance_km": 4.2,
            "freshness_status": "VERIFIED_OFFICIAL",
            "verification_date": "2026-08-22",
        },
    }
    ars_res = client.post("/api/v1/ars/calculate", json=ars_payload)
    assert ars_res.status_code == 200
    assert ars_res.json()["final_ars_score"] == 100

    # Step 5: Route to Nearest SCA Office
    partner_search = client.post(
        "/api/v1/partners/search",
        json={"latitude": 21.1458, "longitude": 79.0882, "scheme_code": "NSFDC-MCF"},
    )
    assert partner_search.status_code == 200
    assert partner_search.json()["matched_count"] >= 1
    assert partner_search.json()["partners"][0]["district"] == "Nagpur"


# ============================================================================
# JOURNEY 2: SAVITRI BAI (SC FEMALE ENTREPRENEUR - TAILORING EXPANSION)
# ============================================================================

def test_journey_savitri_female_entrepreneur():
    """
    Savitri: 38-year-old SC female from Varanasi, UP.
    Income: ₹2,40,000, Project Cost: ₹1,25,000.
    Expected: Matches Mahila Samriddhi Yojana (MSY) @ 4.0% concessional rate.
    """
    profile = {
        "profile_id": "prof_savitri_01",
        "created_at": "2026-08-22T19:00:00Z",
        "updated_at": "2026-08-22T19:00:00Z",
        "life_goal": "micro_enterprise",
        "identity": {
            "social_category": {"value": "SC", "state": "KNOWN"},
            "age": {"value": 38, "state": "KNOWN"},
            "gender": {"value": "Female", "state": "KNOWN"},
            "state": {"value": "Uttar Pradesh", "state": "KNOWN"},
            "district": {"value": "Varanasi", "state": "KNOWN"},
        },
        "financial": {
            "annual_family_income": {"value": 240000.0, "state": "KNOWN"},
            "proposed_project_cost": {"value": 125000.0, "state": "KNOWN"},
            "applicant_margin_contribution": {"value": 12500.0, "state": "KNOWN"},
        },
        "documents": {
            "caste_certificate": "AVAILABLE",
            "income_certificate": "AVAILABLE",
            "aadhaar_card_proof": "AVAILABLE",
            "project_viability_report": "AVAILABLE",
            "bank_passbook_first_page": "AVAILABLE",
        },
    }

    # Step 1: Scheme Evaluation
    eval_res = client.post("/api/v1/schemes/evaluate", json={"profile": profile})
    eval_data = eval_res.json()

    msy_match = next((s for s in eval_data["matched_schemes"] if s["scheme_code"] == "NSFDC-MSY"), None)
    assert msy_match is not None
    assert msy_match["status"] == "ELIGIBLE"

    # Step 2: MSY Financial Simulation (4% Interest)
    fin_payload = {
        "scheme_id": "sch_nsfdc_msy",
        "scheme_code": "NSFDC-MSY",
        "project_cost": 125000.0,
        "is_female_applicant": True,
    }
    fin_res = client.post("/api/v1/financial/calculate", json=fin_payload)
    fin_data = fin_res.json()
    assert fin_data["eligible_loan_amount"] == 112500.0  # 90% of 1.25L
    assert fin_data["applied_interest_rate"] == 4.0
    assert fin_data["estimated_monthly_emi"] == 3321.45  # 4% reducing balance EMI for 36 months


# ============================================================================
# JOURNEY 3 & 4: ARJUN & ANANYA (STUDENT EDUCATION LOANS & FEMALE REBATE)
# ============================================================================

def test_journey_student_education_and_female_rebate():
    """
    Arjun (Male) vs Ananya (Female) applying for NSFDC-ELS.
    Demonstrates the 0.5% female interest rebate under ELS.
    """
    # 1. Male Student Simulation
    male_calc = client.post(
        "/api/v1/financial/calculate",
        json={
            "scheme_id": "sch_nsfdc_els",
            "scheme_code": "NSFDC-ELS",
            "project_cost": 400000.0,
            "is_female_applicant": False,
            "override_tenure_years": 10,
        },
    )
    male_data = male_calc.json()
    assert male_data["applied_interest_rate"] == 4.0
    assert male_data["estimated_monthly_emi"] == 3644.82


    # 2. Female Student Simulation (0.5% Rebate -> 3.5%)
    female_calc = client.post(
        "/api/v1/financial/calculate",
        json={
            "scheme_id": "sch_nsfdc_els",
            "scheme_code": "NSFDC-ELS",
            "project_cost": 400000.0,
            "is_female_applicant": True,
            "override_tenure_years": 10,
        },
    )
    female_data = female_calc.json()
    assert female_data["applied_interest_rate"] == 3.5
    assert female_data["female_rebate_applied"] == 0.5
    assert female_data["estimated_monthly_emi"] == 3559.89  # Lower EMI due to 0.5% discount
    assert female_data["estimated_monthly_emi"] < male_data["estimated_monthly_emi"]


# ============================================================================
# JOURNEY 5: HIGH-INCOME INELIGIBILITY BOUNDARY TEST
# ============================================================================

def test_journey_high_income_ineligible():
    """
    Applicant with income ₹6,50,000 (Exceeds ₹5.00L ceiling).
    All schemes must return NOT_ELIGIBLE with clear evidence citations.
    """
    profile = {
        "profile_id": "prof_high_income",
        "created_at": "2026-08-22T19:00:00Z",
        "updated_at": "2026-08-22T19:00:00Z",
        "life_goal": "micro_enterprise",
        "identity": {
            "social_category": {"value": "SC", "state": "KNOWN"},
            "age": {"value": 32, "state": "KNOWN"},
            "gender": {"value": "Male", "state": "KNOWN"},
            "state": {"value": "Delhi", "state": "KNOWN"},
            "district": {"value": "North West Delhi", "state": "KNOWN"},
        },
        "financial": {
            "annual_family_income": {"value": 650000.0, "state": "KNOWN"},
            "proposed_project_cost": {"value": 200000.0, "state": "KNOWN"},
            "applicant_margin_contribution": {"value": 20000.0, "state": "KNOWN"},
        },
        "documents": {},
    }

    eval_res = client.post("/api/v1/schemes/evaluate", json={"profile": profile})
    eval_data = eval_res.json()

    for scheme_res in eval_data["matched_schemes"]:
        assert scheme_res["status"] == "NOT_ELIGIBLE"
        assert any("exceeds the NSFDC ceiling" in f["failure_reason"] for f in scheme_res["failed_rules"])


# ============================================================================
# JOURNEY 6: UNCERTAIN & INSUFFICIENT INFORMATION FLOW
# ============================================================================

def test_journey_uncertain_income_insufficient_info():
    """
    Applicant whose income is UNKNOWN.
    Engine must return INSUFFICIENT_INFORMATION rather than false eligibility.
    """
    profile = {
        "profile_id": "prof_unknown_income",
        "created_at": "2026-08-22T19:00:00Z",
        "updated_at": "2026-08-22T19:00:00Z",
        "life_goal": "micro_enterprise",
        "identity": {
            "social_category": {"value": "SC", "state": "KNOWN"},
            "age": {"value": 25, "state": "KNOWN"},
            "gender": {"value": "Male", "state": "KNOWN"},
            "state": {"value": "Maharashtra", "state": "KNOWN"},
            "district": {"value": "Nagpur", "state": "KNOWN"},
        },
        "financial": {
            "annual_family_income": {"value": None, "state": "UNKNOWN"},
            "proposed_project_cost": {"value": 200000.0, "state": "KNOWN"},
            "applicant_margin_contribution": {"value": 20000.0, "state": "KNOWN"},
        },
        "documents": {},
    }

    eval_res = client.post("/api/v1/schemes/evaluate", json={"profile": profile})
    eval_data = eval_res.json()

    tl_match = next((s for s in eval_data["matched_schemes"] if s["scheme_code"] == "NSFDC-TL"), None)
    assert tl_match is not None
    assert tl_match["status"] == "INSUFFICIENT_INFORMATION"
    assert len(tl_match["missing_information"]) >= 1
    assert tl_match["missing_information"][0]["target_field"] == "financial.annual_family_income.value"
