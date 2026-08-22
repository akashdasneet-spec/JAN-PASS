"""
PyTest Test Suite for JAN-PASS Concessional Financial Engine (Stage 3.4)
"""

import pytest
from app.engine.financial_engine import calculate_concessional_financing
from app.schemas.financial import FinancialCalculationInput
from app.schemas.scheme import FinancialParameter


def create_sample_financial_params(
    scheme_id: str = "sch_term_loan",
    min_cost: float = 140001.0,
    max_cost: float = 5000000.0,
    max_loan_pct: float = 90.0,
    base_rate: float = 8.0,
    female_rebate: float = 0.0,
    max_tenure: int = 5,
    default_moratorium: int = 6,
) -> FinancialParameter:
    """Helper to generate FinancialParameter schema instances."""
    return FinancialParameter(
        parameter_id="param_tl_01",
        scheme_id=scheme_id,
        min_project_cost=min_cost,
        max_project_cost=max_cost,
        max_loan_percentage=max_loan_pct,
        base_interest_rate=base_rate,
        female_rebate_percentage=female_rebate,
        max_tenure_years=max_tenure,
        default_moratorium_months=default_moratorium,
        parameter_version="2026.1.0",
    )


# ============================================================================
# 1. STANDARD FINANCIAL MATH TESTS
# ============================================================================

def test_term_loan_standard_math():
    calc_input = FinancialCalculationInput(
        scheme_id="sch_term_loan",
        scheme_code="NSFDC-TL",
        project_cost=500000.0,
        is_female_applicant=False,
    )
    params = create_sample_financial_params(base_rate=8.0, max_tenure=5, default_moratorium=6)

    res = calculate_concessional_financing(calc_input, params)

    assert res.calculation_type == "INDICATIVE_CALCULATION"
    assert res.project_cost == 500000.0
    assert res.eligible_loan_amount == 450000.0  # 90%
    assert res.applicant_contribution == 50000.0  # 10%
    assert res.margin_percentage == 10.0
    assert res.base_interest_rate == 8.0
    assert res.female_rebate_applied == 0.0
    assert res.applied_interest_rate == 8.0
    assert res.tenure_months == 60  # 5 years * 12
    assert res.moratorium_months == 6
    assert res.estimated_monthly_emi == 9124.38  # P=450k, r=8%, n=60 -> exact reducing EMI 9124.38
    assert res.total_repayment_amount == round(9124.38 * 60, 2)
    assert res.total_interest_payable == round(res.total_repayment_amount - 450000.0, 2)


def test_micro_credit_finance_math():
    calc_input = FinancialCalculationInput(
        scheme_id="sch_mcf",
        scheme_code="NSFDC-MCF",
        project_cost=100000.0,
        is_female_applicant=False,
    )
    params = create_sample_financial_params(
        scheme_id="sch_mcf",
        min_cost=0.0,
        max_cost=140000.0,
        max_loan_pct=90.0,
        base_rate=6.5,
        max_tenure=3,
        default_moratorium=3,
    )

    res = calculate_concessional_financing(calc_input, params)

    assert res.eligible_loan_amount == 90000.0
    assert res.applicant_contribution == 10000.0
    assert res.applied_interest_rate == 6.5
    assert res.tenure_months == 36
    assert res.moratorium_months == 3
    assert res.estimated_monthly_emi == 2758.41  # P=90k, r=6.5%, n=36 -> exact reducing EMI 2758.41



# ============================================================================
# 2. FEMALE INTEREST REBATE TEST (ELS 0.5% Discount)
# ============================================================================

def test_female_student_interest_rebate():
    calc_input_male = FinancialCalculationInput(
        scheme_id="sch_els",
        scheme_code="NSFDC-ELS",
        project_cost=400000.0,
        is_female_applicant=False,
    )
    calc_input_female = FinancialCalculationInput(
        scheme_id="sch_els",
        scheme_code="NSFDC-ELS",
        project_cost=400000.0,
        is_female_applicant=True,
    )
    params = create_sample_financial_params(
        scheme_id="sch_els",
        base_rate=4.0,
        female_rebate=0.5,
        max_tenure=10,
    )

    res_male = calculate_concessional_financing(calc_input_male, params)
    res_female = calculate_concessional_financing(calc_input_female, params)

    assert res_male.applied_interest_rate == 4.0
    assert res_female.female_rebate_applied == 0.5
    assert res_female.applied_interest_rate == 3.5  # 4.0 - 0.5
    assert res_female.estimated_monthly_emi < res_male.estimated_monthly_emi


# ============================================================================
# 3. ZERO INTEREST RATE & OVERRIDE TESTS
# ============================================================================

def test_zero_interest_rate_handling():
    calc_input = FinancialCalculationInput(
        scheme_id="sch_zero",
        scheme_code="NSFDC-ZERO",
        project_cost=120000.0,
    )
    params = create_sample_financial_params(base_rate=0.0, max_tenure=1)

    res = calculate_concessional_financing(calc_input, params)

    assert res.applied_interest_rate == 0.0
    assert res.eligible_loan_amount == 108000.0  # 90% of 120k
    assert res.estimated_monthly_emi == 9000.0  # 108000 / 12
    assert res.total_interest_payable == 0.0


def test_tenure_and_moratorium_overrides():
    calc_input = FinancialCalculationInput(
        scheme_id="sch_tl",
        scheme_code="NSFDC-TL",
        project_cost=200000.0,
        override_tenure_years=3,
        override_moratorium_months=12,
    )
    params = create_sample_financial_params(max_tenure=5, default_moratorium=6)

    res = calculate_concessional_financing(calc_input, params)

    assert res.tenure_months == 36  # Overridden from 5 years to 3 years
    assert res.moratorium_months == 12  # Overridden from 6 to 12


# ============================================================================
# 4. PROJECT COST CEILING & ZERO COST EXCEPTION TESTS
# ============================================================================

def test_project_cost_exceeds_ceiling_capped():
    calc_input = FinancialCalculationInput(
        scheme_id="sch_tl",
        scheme_code="NSFDC-TL",
        project_cost=6000000.0,  # 60 Lakhs (Exceeds 50 Lakh limit)
    )
    params = create_sample_financial_params(max_cost=5000000.0)

    res = calculate_concessional_financing(calc_input, params)

    # Effective project cost capped at 50 Lakhs -> Loan = 90% of 50L = 45 Lakhs
    assert res.eligible_loan_amount == 4500000.0
    assert res.applicant_contribution == 1500000.0  # 60L - 45L = 15L
    assert any("exceeds scheme ceiling" in a for a in res.assumptions)


def test_zero_or_negative_project_cost_raises_value_error():
    params = create_sample_financial_params()

    with pytest.raises(ValueError, match="Project cost must be greater than zero"):
        calculate_concessional_financing(
            FinancialCalculationInput(scheme_id="s", scheme_code="S", project_cost=0.0), params
        )

    with pytest.raises(ValueError, match="Project cost must be greater than zero"):
        calculate_concessional_financing(
            FinancialCalculationInput(scheme_id="s", scheme_code="S", project_cost=-5000.0), params
        )


# ============================================================================
# 5. REPRODUCIBILITY TEST
# ============================================================================

def test_financial_calculation_reproducibility():
    calc_input = FinancialCalculationInput(
        scheme_id="sch_tl",
        scheme_code="NSFDC-TL",
        project_cost=350000.0,
        is_female_applicant=True,
    )
    params = create_sample_financial_params(base_rate=8.0, female_rebate=0.5)

    res1 = calculate_concessional_financing(calc_input, params)
    res2 = calculate_concessional_financing(calc_input, params)

    assert res1.eligible_loan_amount == res2.eligible_loan_amount
    assert res1.applicant_contribution == res2.applicant_contribution
    assert res1.estimated_monthly_emi == res2.estimated_monthly_emi
    assert res1.applied_interest_rate == res2.applied_interest_rate == 7.5
