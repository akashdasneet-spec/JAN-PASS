"""
Tests verifying that the Vercel Python Adapter (api/index.py)
loads and exposes all endpoints cleanly.
"""

from fastapi.testclient import TestClient
from api.index import app

client = TestClient(app)


def test_vercel_adapter_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "HEALTHY"
    assert data["service"] == "JAN-PASS Backend API"


def test_vercel_adapter_api_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "HEALTHY"


def test_vercel_adapter_list_schemes():
    response = client.get("/api/v1/schemes")
    assert response.status_code == 200
    schemes = response.json()
    assert len(schemes) == 5


def test_vercel_adapter_evaluate_profile():
    payload = {
        "profile": {
            "profile_id": "test_vercel_01",
            "created_at": "2026-08-22T20:00:00Z",
            "updated_at": "2026-08-22T20:00:00Z",
            "life_goal": "micro_enterprise",
            "identity": {
                "social_category": {"value": "SC", "state": "KNOWN"},
                "age": {"value": 28, "state": "KNOWN"},
                "gender": {"value": "Male", "state": "KNOWN"},
                "state": {"value": "Maharashtra", "state": "KNOWN"},
                "district": {"value": "Nagpur", "state": "KNOWN"},
            },
            "financial": {
                "annual_family_income": {"value": 180000.0, "state": "KNOWN"},
                "proposed_project_cost": {"value": 100000.0, "state": "KNOWN"},
                "applicant_margin_contribution": {"value": 10000.0, "state": "KNOWN"},
            },
            "documents": {},
        }
    }
    response = client.post("/api/v1/schemes/evaluate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["evaluated_count"] == 5
    assert len(data["matched_schemes"]) == 5


def test_vercel_adapter_ai_extract_fallback_without_key():
    payload = {
        "message": "Mera naam Ramesh hai, Nagpur SC category, 1 lakh ka workshop chahiye, income 1.8 lakh."
    }
    response = client.post("/api/v1/ai/extract-profile", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["is_deterministic_fallback"] is True
    assert data["extracted_profile"]["identity"]["social_category"]["value"] == "SC"
