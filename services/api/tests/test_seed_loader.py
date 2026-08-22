"""
PyTest Test Suite for JAN-PASS Official Data Seeders (Stage 3.7)
"""

import pytest
from app.seeds.seed_loader import (
    get_all_evidence_claims,
    get_all_partners,
    get_all_schemes,
    get_financial_params_by_scheme_id,
    get_ruleset_by_scheme_id,
    get_scheme_by_code,
    get_scheme_by_id,
)


def test_get_all_schemes_returns_5_core_schemes():
    schemes = get_all_schemes()
    assert len(schemes) == 5
    codes = [s.scheme_code for s in schemes]
    assert "NSFDC-TL" in codes
    assert "NSFDC-MCF" in codes
    assert "NSFDC-MSY" in codes
    assert "NSFDC-MKY" in codes
    assert "NSFDC-ELS" in codes


def test_get_scheme_by_code():
    scheme = get_scheme_by_code("NSFDC-TL")
    assert scheme is not None
    assert scheme.official_name == "Term Loan (TL) Scheme"
    assert scheme.active_rule_set_version == "2026.1.0"
    assert scheme.source.confidence_status == "VERIFIED_OFFICIAL"


def test_rulesets_linked_to_each_scheme():
    schemes = get_all_schemes()
    for s in schemes:
        ruleset = get_ruleset_by_scheme_id(s.scheme_id)
        assert ruleset is not None
        assert ruleset.scheme_id == s.scheme_id
        assert len(ruleset.rules) >= 3


def test_financial_params_linked_to_each_scheme():
    schemes = get_all_schemes()
    for s in schemes:
        fp = get_financial_params_by_scheme_id(s.scheme_id)
        assert fp is not None
        assert fp.max_loan_percentage == 90.0
        assert fp.base_interest_rate > 0.0


def test_els_has_female_rebate():
    fp_els = get_financial_params_by_scheme_id("sch_nsfdc_els")
    assert fp_els is not None
    assert fp_els.female_rebate_percentage == 0.5


def test_all_partners_have_valid_coordinates():
    partners = get_all_partners()
    assert len(partners) >= 5
    for p in partners:
        assert -90.0 <= p.latitude <= 90.0
        assert -180.0 <= p.longitude <= 180.0
        assert p.category in ("SCA", "PSB", "RRB", "NBFC-MFI")
        assert len(p.supported_scheme_codes) > 0


def test_evidence_claims_map():
    evidence_map = get_all_evidence_claims()
    assert len(evidence_map) >= 5
    assert "ev_income_ceiling_2026" in evidence_map
    assert "https://nsfdc.nic.in" in evidence_map["ev_income_ceiling_2026"].source_url
