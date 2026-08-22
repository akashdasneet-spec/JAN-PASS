"""
PyTest Test Suite for JAN-PASS AI Conversational Extraction (Stage 5)
"""

import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.schemas.profile import LifeGoalCategory, SocialCategoryType, ValueState

client = TestClient(app)


def test_ai_extract_hinglish_micro_entrepreneur():
    payload = {
        "message": "Mera naam Ramesh hai, Nagpur se hoon. SC category. Ek chhota workshop shuru karna chahta hoon ₹1 lakh ka, family income lagbhag 1.8 lakh hai."
    }

    response = client.post("/api/v1/ai/extract-profile", json=payload)
    assert response.status_code == 200
    data = response.json()

    profile = data["extracted_profile"]
    assert profile["identity"]["social_category"]["value"] == "SC"
    assert profile["identity"]["district"]["value"] == "Nagpur"
    assert profile["financial"]["proposed_project_cost"]["value"] == 100000.0
    assert profile["financial"]["annual_family_income"]["value"] == 180000.0
    assert data["is_deterministic_fallback"] is True


def test_ai_extract_female_tailoring_entrepreneur():
    payload = {
        "message": "I am Savitri, 38 years woman from Varanasi. SC caste. Want to expand tailoring shop with cost 1.25 lakh. Family income 2.4 lakh."
    }

    response = client.post("/api/v1/ai/extract-profile", json=payload)
    assert response.status_code == 200
    data = response.json()

    profile = data["extracted_profile"]
    assert profile["identity"]["gender"]["value"] == "Female"
    assert profile["identity"]["district"]["value"] == "Varanasi"
    assert profile["identity"]["age"]["value"] == 38
    assert profile["financial"]["proposed_project_cost"]["value"] == 125000.0


def test_ai_extract_student_education_goal():
    payload = {
        "message": "I am an SC student from Bhopal studying BTech engineering. Need educational assistance of 4 lakh. Family income 3 lakh."
    }

    response = client.post("/api/v1/ai/extract-profile", json=payload)
    assert response.status_code == 200
    data = response.json()

    profile = data["extracted_profile"]
    assert profile["life_goal"] == "education"
    assert profile["education"]["student_status"]["value"] is True
    assert profile["financial"]["proposed_project_cost"]["value"] == 400000.0


def test_ai_extract_unknown_income_preserved():
    payload = {
        "message": "I am from Nagpur, SC category, age 25, starting business for 1 lakh, but income pata nahi hai."
    }

    response = client.post("/api/v1/ai/extract-profile", json=payload)
    assert response.status_code == 200
    data = response.json()

    profile = data["extracted_profile"]
    assert profile["financial"]["annual_family_income"]["state"] == "UNKNOWN"
    assert profile["financial"]["annual_family_income"]["value"] is None
    assert "financial.annual_family_income" in data["uncertain_fields"]
