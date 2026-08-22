"""
Official NSFDC Scheme Versioned Rule Sets Seed Data (Stage 3.7)
"""

from typing import List
from app.schemas.scheme import RuleOperator, SchemeRule, SchemeRuleSet

OFFICIAL_RULESETS_SEED: List[SchemeRuleSet] = [
    # 1. Term Loan (TL) Ruleset
    SchemeRuleSet(
        rule_set_id="rs_nsfdc_tl_2026_1",
        scheme_id="sch_nsfdc_tl",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_nsfdc_tl_2026",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_tl_caste",
                target_field="identity.social_category.value",
                operator=RuleOperator.EQUALS,
                expected_value="SC",
                failure_reason="Applicant must belong to the Scheduled Caste community.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_tl_income",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Annual family income exceeds the NSFDC ceiling of ₹5,00,000 p.a.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_tl_age",
                target_field="identity.age.value",
                operator=RuleOperator.GREATER_THAN_OR_EQUAL,
                expected_value=18,
                failure_reason="Applicant must be at least 18 years of age.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_tl_cost_range",
                target_field="financial.proposed_project_cost.value",
                operator=RuleOperator.BETWEEN,
                expected_value=[140001.0, 5000000.0],
                failure_reason="Project cost must be between ₹1.40 Lakh and ₹50.00 Lakh for Term Loan.",
                is_mandatory=True,
            ),
        ],
    ),

    # 2. Micro Credit Finance (MCF) Ruleset
    SchemeRuleSet(
        rule_set_id="rs_nsfdc_mcf_2026_1",
        scheme_id="sch_nsfdc_mcf",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_nsfdc_mcf_2026",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_mcf_caste",
                target_field="identity.social_category.value",
                operator=RuleOperator.EQUALS,
                expected_value="SC",
                failure_reason="Applicant must belong to the Scheduled Caste community.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_mcf_income",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Annual family income exceeds the NSFDC ceiling of ₹5,00,000 p.a.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_mcf_age",
                target_field="identity.age.value",
                operator=RuleOperator.GREATER_THAN_OR_EQUAL,
                expected_value=18,
                failure_reason="Applicant must be at least 18 years of age.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_mcf_cost_max",
                target_field="financial.proposed_project_cost.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=140000.0,
                failure_reason="Project cost must not exceed ₹1,40,000 for Micro Credit Finance.",
                is_mandatory=True,
            ),
        ],
    ),

    # 3. Mahila Samriddhi Yojana (MSY) Ruleset
    SchemeRuleSet(
        rule_set_id="rs_nsfdc_msy_2026_1",
        scheme_id="sch_nsfdc_msy",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_nsfdc_msy_2026",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_msy_caste",
                target_field="identity.social_category.value",
                operator=RuleOperator.EQUALS,
                expected_value="SC",
                failure_reason="Applicant must belong to the Scheduled Caste community.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_msy_gender",
                target_field="identity.gender.value",
                operator=RuleOperator.EQUALS,
                expected_value="Female",
                failure_reason="Mahila Samriddhi Yojana is exclusively for SC female entrepreneurs.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_msy_income",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Annual family income exceeds the NSFDC ceiling of ₹5,00,000 p.a.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_msy_cost_max",
                target_field="financial.proposed_project_cost.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=140000.0,
                failure_reason="Project cost must not exceed ₹1,40,000 for MSY.",
                is_mandatory=True,
            ),
        ],
    ),

    # 4. Mahila Kisan Yojana (MKY) Ruleset
    SchemeRuleSet(
        rule_set_id="rs_nsfdc_mky_2026_1",
        scheme_id="sch_nsfdc_mky",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_nsfdc_mky_2026",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_mky_caste",
                target_field="identity.social_category.value",
                operator=RuleOperator.EQUALS,
                expected_value="SC",
                failure_reason="Applicant must belong to the Scheduled Caste community.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_mky_gender",
                target_field="identity.gender.value",
                operator=RuleOperator.EQUALS,
                expected_value="Female",
                failure_reason="Mahila Kisan Yojana is exclusively for SC women farmers.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_mky_income",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Annual family income exceeds the NSFDC ceiling of ₹5,00,000 p.a.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_mky_cost_max",
                target_field="financial.proposed_project_cost.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=50000.0,
                failure_reason="Project cost must not exceed ₹50,000 for Mahila Kisan Yojana.",
                is_mandatory=True,
            ),
        ],
    ),

    # 5. Educational Loan Scheme (ELS) Ruleset
    SchemeRuleSet(
        rule_set_id="rs_nsfdc_els_2026_1",
        scheme_id="sch_nsfdc_els",
        rule_set_version="2026.1.0",
        effective_from="2026-01-01",
        source_id="src_nsfdc_els_2026",
        source_verified_at="2026-08-22",
        rules=[
            SchemeRule(
                rule_id="r_els_caste",
                target_field="identity.social_category.value",
                operator=RuleOperator.EQUALS,
                expected_value="SC",
                failure_reason="Student applicant must belong to the Scheduled Caste community.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_els_income",
                target_field="financial.annual_family_income.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=500000.0,
                failure_reason="Annual family income exceeds the NSFDC ceiling of ₹5,00,000 p.a.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_els_student",
                target_field="education.student_status.value",
                operator=RuleOperator.EQUALS,
                expected_value=True,
                failure_reason="Applicant must be an admitted student in a recognized institution.",
                is_mandatory=True,
            ),
            SchemeRule(
                rule_id="r_els_cost_max",
                target_field="financial.proposed_project_cost.value",
                operator=RuleOperator.LESS_THAN_OR_EQUAL,
                expected_value=4000000.0,
                failure_reason="Education course expenditure exceeds maximum ELS ceiling of ₹40.00 Lakh.",
                is_mandatory=True,
            ),
        ],
    ),
]
