"""
PyTest Test Suite for JAN-PASS FastAPI REST Endpoints (Stage 3.8)
"""

import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "HEALTHY"
    assert data["active_schemes_loaded"] == 5
    assert data["zero_cost_infrastructure"] is True


def test_list_schemes_endpoint():
    response = client.get("/api/v1/schemes")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 5
    codes = [s["scheme_code"] for s in data]
    assert "NSFDC-TL" in codes
    assert "NSFDC-ELS" in codes


def test_scheme_detail_endpoint():
    response = client.get("/api/v1/schemes/NSFDC-TL")
    assert response.status_code == 200
    data = response.json()
    assert data["scheme"]["scheme_code"] == "NSFDC-TL"
    assert data["financial_parameters"]["base_interest_rate"] == 8.0
    assert data["rule_set_version"] == "2026.1.0"


def test_scheme_detail_not_found():
    response = client.get("/api/v1/schemes/NON_EXISTENT_SCHEME")
    assert response.status_code == 404


def test_evaluate_profile_endpoint():
    profile_payload = {
        "profile": {
            "profile_id": "prof_api_test",
            "created_at": "2026-08-22T19:00:00Z",
            "updated_at": "2026-08-22T19:00:00Z",
            "life_goal": "micro_enterprise",
            "identity": {
                "social_category": {"value": "SC", "state": "KNOWN"},
                "age": {"value": 26, "state": "KNOWN"},
                "gender": {"value": "Male", "state": "KNOWN"},
                "state": {"value": "Maharashtra", "state": "KNOWN"},
                "district": {"value": "Nagpur", "state": "KNOWN"},
            },
            "financial": {
                "annual_family_income": {"value": 220000.0, "state": "KNOWN"},
                "proposed_project_cost": {"value": 300000.0, "state": "KNOWN"},
                "applicant_margin_contribution": {"value": 30000.0, "state": "KNOWN"},
            },
            "documents": {
                "caste_certificate": "AVAILABLE",
                "income_certificate": "AVAILABLE",
            },
        }
    }

    response = client.post("/api/v1/schemes/evaluate", json=profile_payload)
    assert response.status_code == 200
    data = response.json()
    assert data["is_deterministic"] is True
    assert data["ai_assisted"] is False
    assert data["evaluated_count"] == 5

    # Verify Term Loan matched as ELIGIBLE
    tl_match = next((s for s in data["matched_schemes"] if s["scheme_code"] == "NSFDC-TL"), None)
    assert tl_match is not None
    assert tl_match["status"] == "ELIGIBLE"
    assert len(tl_match["passed_rules"]) == 4


def test_financial_calculate_endpoint_default_tenure():
    payload = {
        "scheme_id": "sch_nsfdc_tl",
        "scheme_code": "NSFDC-TL",
        "project_cost": 500000.0,
        "is_female_applicant": False,
    }

    response = client.post("/api/v1/financial/calculate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["eligible_loan_amount"] == 450000.0
    assert data["applicant_contribution"] == 50000.0
    assert data["tenure_months"] == 84  # 7 years default
    assert data["estimated_monthly_emi"] == 7013.8
    assert data["calculation_type"] == "INDICATIVE_CALCULATION"


def test_financial_calculate_endpoint_override_tenure():
    payload = {
        "scheme_id": "sch_nsfdc_tl",
        "scheme_code": "NSFDC-TL",
        "project_cost": 500000.0,
        "is_female_applicant": False,
        "override_tenure_years": 5,
    }

    response = client.post("/api/v1/financial/calculate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["tenure_months"] == 60  # 5 years overridden
    assert data["estimated_monthly_emi"] == 9124.38


def test_financial_calculate_not_found():
    payload = {
        "scheme_id": "sch_invalid",
        "scheme_code": "INVALID",
        "project_cost": 500000.0,
    }
    response = client.post("/api/v1/financial/calculate", json=payload)
    assert response.status_code == 404


def test_ars_calculate_endpoint():
    payload = {
        "eligibility_result": {
            "scheme_id": "sch_nsfdc_tl",
            "scheme_code": "NSFDC-TL",
            "status": "ELIGIBLE",
            "rule_set_version": "2026.1.0",
            "passed_rules": [],
            "failed_rules": [],
            "missing_information": [],
            "verification_requirements": [],
            "evidence_claims": [],
            "evaluation_timestamp": "2026-08-22T19:00:00Z",
        },
        "profile": {
            "profile_id": "prof_01",
            "created_at": "2026-08-22T19:00:00Z",
            "updated_at": "2026-08-22T19:00:00Z",
            "life_goal": "micro_enterprise",
            "identity": {
                "social_category": {"value": "SC", "state": "KNOWN"},
                "age": {"value": 30, "state": "KNOWN"},
                "gender": {"value": "Female", "state": "KNOWN"},
                "state": {"value": "Maharashtra", "state": "KNOWN"},
                "district": {"value": "Nagpur", "state": "KNOWN"},
            },
            "financial": {
                "annual_family_income": {"value": 200000.0, "state": "KNOWN"},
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
        },
        "financial_result": {
            "calculation_id": "c_1",
            "scheme_code": "NSFDC-TL",
            "calculation_type": "INDICATIVE_CALCULATION",
            "calculation_version": "2026.1.0",
            "project_cost": 100000.0,
            "eligible_loan_amount": 90000.0,
            "applicant_contribution": 10000.0,
            "margin_percentage": 10.0,
            "base_interest_rate": 8.0,
            "female_rebate_applied": 0.0,
            "applied_interest_rate": 8.0,
            "tenure_months": 60,
            "moratorium_months": 6,
            "estimated_monthly_emi": 1824.0,
            "total_interest_payable": 19440.0,
            "total_repayment_amount": 109440.0,
            "assumptions": [],
            "disclaimer": "",
            "timestamp": "2026-08-22T19:00:00Z",
        },
        "nearest_partner": {
            "partner_id": "p_01",
            "partner_name": "Nagpur SCA Office",
            "category": "SCA",
            "office_address": "Civil Lines, Nagpur",
            "district": "Nagpur",
            "state": "Maharashtra",
            "latitude": 21.1458,
            "longitude": 79.0882,
            "supported_scheme_codes": ["NSFDC-TL"],
            "distance_km": 5.0,
            "freshness_status": "VERIFIED_OFFICIAL",
            "verification_date": "2026-08-22",
        },
    }

    response = client.post("/api/v1/ars/calculate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["final_ars_score"] == 100
    assert "disclaimer" in data


def test_partners_endpoints():
    # 1. List all partners
    res_list = client.get("/api/v1/partners")
    assert res_list.status_code == 200
    assert len(res_list.json()) >= 5

    # 2. Search partners by coordinates
    search_payload = {
        "latitude": 21.1458,
        "longitude": 79.0882,
        "max_radius_km": 100.0,
    }
    res_search = client.post("/api/v1/partners/search", json=search_payload)
    assert res_search.status_code == 200
    data = res_search.json()
    assert data["matched_count"] >= 1
    assert data["partners"][0]["district"] == "Nagpur"


def test_profile_validate_endpoint():
    valid_payload = {
        "profile_id": "prof_valid",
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
            "annual_family_income": {"value": 200000.0, "state": "KNOWN"},
            "proposed_project_cost": {"value": 150000.0, "state": "KNOWN"},
            "applicant_margin_contribution": {"value": 15000.0, "state": "KNOWN"},
        },
        "documents": {},
    }
    res = client.post("/api/v1/profile/validate", json=valid_payload)
    assert res.status_code == 200
    data = res.json()
    assert data["is_valid"] is True
    assert data["is_complete"] is True
    assert len(data["missing_required_fields"]) == 0
