"""
Comprehensive PyTest Unit & Boundary Test Suite for JAN-PASS Deterministic Rules Engine (Stage 3.1)
"""

import pytest
from app.engine.rules_engine import (
    evaluate_scheme_eligibility,
    evaluate_single_condition,
    resolve_profile_field,
)
from app.schemas.eligibility import EligibilityStatus
from app.schemas.profile import (
    ApplicantProfile,
    FinancialProfile,
    IdentityDemographicProfile,
    LifeGoalCategory,
    SocialCategoryType,
    ValueState,
    ValueWrapper,
)
from app.schemas.scheme import (
    RuleOperator,
    SchemeRule,
    SchemeRuleSet,
)


def create_sample_profile(
    social_category: str = "SC",
    income: float = 240000.0,
    income_state: ValueState = ValueState.KNOWN,
    age: int = 25,
    project_cost: float = 300000.0,
    gender: str = "Male",
) -> ApplicantProfile:
    """Helper to build test profiles."""
    return ApplicantProfile(
        profile_id="prof_test_01",
        created_at="2026-08-22T19:00:00Z",
        updated_at="2026-08-22T19:00:00Z",
        life_goal=LifeGoalCategory.MICRO_ENTERPRISE,
        identity=IdentityDemographicProfile(
            social_category=ValueWrapper(value=SocialCategoryType(social_category), state=ValueState.KNOWN),
            income=ValueWrapper(value=income, state=income_state),
            age=ValueWrapper(value=age, state=ValueState.KNOWN),
            gender=ValueWrapper(value=gender, state=ValueState.KNOWN),
            state=ValueWrapper(value="Maharashtra", state=ValueState.KNOWN),
            district=ValueWrapper(value="Nagpur", state=ValueState.KNOWN),
        ),
        financial=FinancialProfile(
            annual_family_income=ValueWrapper(value=income, state=income_state),
            proposed_project_cost=ValueWrapper(value=project_cost, state=ValueState.KNOWN),
            applicant_margin_contribution=ValueWrapper(value=project_cost * 0.10, state=ValueState.KNOWN),
        ),
        documents={
            "caste_certificate": "AVAILABLE",
            "income_certificate": "AVAILABLE",
        },
    )


# ============================================================================
# 1. FIELD RESOLUTION TESTS
# ============================================================================

def test_resolve_profile_field_dot_notation():
    profile = create_sample_profile(income=400000.0)
    
    # Dot notation on ValueWrapper
    val, state = resolve_profile_field(profile, "financial.annual_family_income.value")
    assert val == 400000.0
    assert state == ValueState.KNOWN

    # Direct Enum resolution
    val, state = resolve_profile_field(profile, "identity.social_category.value")
    assert val == SocialCategoryType.SC
    assert state == ValueState.KNOWN

    # Non-existent field returns NOT_PROVIDED
    val, state = resolve_profile_field(profile, "non_existent.field")
    assert val is None
    assert state == ValueState.NOT_PROVIDED


# ============================================================================
# 2. BASIC OPERATOR TESTS
# ============================================================================

def test_operator_equals():
    assert evaluate_single_condition(RuleOperator.EQUALS, "SC", "SC") is True
    assert evaluate_single_condition(RuleOperator.EQUALS, "sc", "SC") is True
    assert evaluate_single_condition(RuleOperator.EQUALS, "OBC", "SC") is False


def test_operator_not_equals():
    assert evaluate_single_condition(RuleOperator.NOT_EQUALS, "OBC", "SC") is True
    assert evaluate_single_condition(RuleOperator.NOT_EQUALS, "SC", "SC") is False


def test_operator_less_than():
    assert evaluate_single_condition(RuleOperator.LESS_THAN, 499999.0, 500000.0) is True
    assert evaluate_single_condition(RuleOperator.LESS_THAN, 500000.0, 500000.0) is False


def test_operator_less_than_or_equal():
    assert evaluate_single_condition(RuleOperator.LESS_THAN_OR_EQUAL, 500000.0, 500000.0) is True
    assert evaluate_single_condition(RuleOperator.LESS_THAN_OR_EQUAL, 500001.0, 500000.0) is False


def test_operator_greater_than():
    assert evaluate_single_condition(RuleOperator.GREATER_THAN, 18, 17) is True
    assert evaluate_single_condition(RuleOperator.GREATER_THAN, 18, 18) is False


def test_operator_greater_than_or_equal():
    assert evaluate_single_condition(RuleOperator.GREATER_THAN_OR_EQUAL, 18, 18) is True
    assert evaluate_single_condition(RuleOperator.GREATER_THAN_OR_EQUAL, 17, 18) is False


def test_operator_between():
    assert evaluate_single_condition(RuleOperator.BETWEEN, 250000, [140001, 5000000]) is True
    assert evaluate_single_condition(RuleOperator.BETWEEN, 100000, [140001, 5000000]) is False


def test_operator_in_array():
    assert evaluate_single_condition(RuleOperator.IN_ARRAY, "SC", ["SC", "ST"]) is True
    assert evaluate_single_condition(RuleOperator.IN_ARRAY, "OBC", ["SC", "ST"]) is False


def test_operator_not_in_array():
    assert evaluate_single_condition(RuleOperator.NOT_IN_ARRAY, "OBC", ["SC", "ST"]) is True
    assert evaluate_single_condition(RuleOperator.NOT_IN_ARRAY, "SC", ["SC", "ST"]) is False


# ============================================================================
# 3. THRESHOLD BOUNDARY TESTS (499999 vs 500000 vs 500001)
# ============================================================================

@pytest.mark.parametrize(
    "income_val, expected_status",
    [
        (499999.0, EligibilityStatus.ELIGIBLE),
        (500000.0, EligibilityStatus.ELIGIBLE),
        (500001.0, EligibilityStatus.NOT_ELIGIBLE),
    ],
)
def test_income_ceiling_boundary(income_val: float, expected_status: EligibilityStatus):
    profile = create_sample_profile(income=income_val)
    rule_set = SchemeRuleSet(
        rule_set_id="rs_nsfdc_tl_01",
        scheme_id="sch_nsfdc_tl",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_nsfdc_01",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_income_ceiling",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Income exceeds ₹5,00,000 ceiling.",
                is_mandatory=True,
            )
        ],
    )

    res = evaluate_scheme_eligibility(profile, rule_set)
    assert res.status == expected_status
    assert res.rule_set_version == "2026.1.0"


# ============================================================================
# 4. VALUE STATE BEHAVIOR TESTS (UNKNOWN, REQUIRES_VERIFICATION)
# ============================================================================

def test_unknown_income_triggers_insufficient_information():
    profile = create_sample_profile(income=0.0, income_state=ValueState.UNKNOWN)
    rule_set = SchemeRuleSet(
        rule_set_id="rs_nsfdc_01",
        scheme_id="sch_nsfdc_tl",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_01",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_income",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Income exceeds ceiling.",
                is_mandatory=True,
            )
        ],
    )

    res = evaluate_scheme_eligibility(profile, rule_set)
    assert res.status == EligibilityStatus.INSUFFICIENT_INFORMATION
    assert len(res.missing_information) == 1
    assert res.missing_information[0].target_field == "financial.annual_family_income.value"


def test_requires_verification_triggers_requires_verification_status():
    profile = create_sample_profile(income=300000.0, income_state=ValueState.REQUIRES_VERIFICATION)
    rule_set = SchemeRuleSet(
        rule_set_id="rs_nsfdc_01",
        scheme_id="sch_nsfdc_tl",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_01",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_income",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Income exceeds ceiling.",
                is_mandatory=True,
            )
        ],
    )

    res = evaluate_scheme_eligibility(profile, rule_set)
    assert res.status == EligibilityStatus.REQUIRES_VERIFICATION
    assert len(res.verification_requirements) == 1


# ============================================================================
# 5. LOGICAL OPERATORS & NESTED RULES (AND, OR, NOT)
# ============================================================================

def test_logical_and_rules():
    profile = create_sample_profile(social_category="SC", income=200000.0)
    rule_set = SchemeRuleSet(
        rule_set_id="rs_nsfdc_and",
        scheme_id="sch_nsfdc",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_01",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_composite_and",
                logical_operator=RuleOperator.AND,
                failure_reason="Both SC category and Income <= ₹5L are required.",
                is_mandatory=True,
                nested_rules=[
                    SchemeRule(
                        rule_id="r_caste",
                        target_field="identity.social_category.value",
                        operator=RuleOperator.EQUALS,
                        expected_value="SC",
                    ),
                    SchemeRule(
                        rule_id="r_income",
                        target_field="financial.annual_family_income.value",
                        operator=RuleOperator.LESS_THAN_OR_EQUAL,
                        expected_value=500000.0,
                    ),
                ],
            )
        ],
    )

    res = evaluate_scheme_eligibility(profile, rule_set)
    assert res.status == EligibilityStatus.ELIGIBLE


def test_logical_or_rules():
    # Beneficiary qualifies if female OR project cost < ₹1.40L
    profile = create_sample_profile(gender="Male", project_cost=100000.0)
    rule_set = SchemeRuleSet(
        rule_set_id="rs_nsfdc_or",
        scheme_id="sch_nsfdc",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_01",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_composite_or",
                logical_operator=RuleOperator.OR,
                failure_reason="Must be Female OR micro-project cost < ₹1.40L.",
                is_mandatory=True,
                nested_rules=[
                    SchemeRule(
                        rule_id="r_gender",
                        target_field="identity.gender.value",
                        operator=RuleOperator.EQUALS,
                        expected_value="Female",
                    ),
                    SchemeRule(
                        rule_id="r_cost",
                        target_field="financial.proposed_project_cost.value",
                        operator=RuleOperator.LESS_THAN,
                        expected_value=140000.0,
                    ),
                ],
            )
        ],
    )

    res = evaluate_scheme_eligibility(profile, rule_set)
    assert res.status == EligibilityStatus.ELIGIBLE


# ============================================================================
# 6. EDGE CASES & FAILURE MODES
# ============================================================================

def test_missing_profile_field_handing():
    profile = create_sample_profile()
    rule_set = SchemeRuleSet(
        rule_set_id="rs_nsfdc_edge",
        scheme_id="sch_nsfdc",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_01",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_missing_field",
                target_field="education.annual_tuition_fee.value", # Missing for business profile
                operator=RuleOperator.LESS_THAN,
                expected_value=100000.0,
                failure_reason="Tuition fee missing.",
                is_mandatory=True,
            )
        ],
    )

    res = evaluate_scheme_eligibility(profile, rule_set)
    assert res.status == EligibilityStatus.INSUFFICIENT_INFORMATION


def test_invalid_operator_fallback():
    assert evaluate_single_condition(RuleOperator.LESS_THAN, "INVALID_NUM", 500000) is False
