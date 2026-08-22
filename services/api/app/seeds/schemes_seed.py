"""
Official NSFDC Schemes Seed Data (Stage 3.7)
Source: NSFDC Official Guidelines 2026 (https://nsfdc.nic.in)
"""

from typing import List
from app.schemas.scheme import Scheme, SchemeCategoryType, SchemeSourceReference

OFFICIAL_SCHEMES_SEED: List[Scheme] = [
    Scheme(
        scheme_id="sch_nsfdc_tl",
        scheme_code="NSFDC-TL",
        official_name="Term Loan (TL) Scheme",
        category=SchemeCategoryType.TERM_LOAN,
        target_beneficiary="Scheduled Caste Entrepreneurs & Business Owners",
        description=(
            "Concessional financial assistance for viable income-generating projects across "
            "manufacturing, services, and commercial sectors with project cost between ₹1.40 Lakh to ₹50.00 Lakh."
        ),
        is_active=True,
        effective_date="2026-01-01",
        source=SchemeSourceReference(
            source_id="src_nsfdc_tl_2026",
            source_title="NSFDC Term Loan Scheme Compendium 2026",
            source_url="https://nsfdc.nic.in/en/term-loan-scheme",
            organization="NSFDC / Ministry of Social Justice and Empowerment",
            section_reference="Section 3.1 & 4.2",
            verified_at="2026-08-22",
            confidence_status="VERIFIED_OFFICIAL",
        ),
        active_rule_set_version="2026.1.0",
    ),
    Scheme(
        scheme_id="sch_nsfdc_mcf",
        scheme_code="NSFDC-MCF",
        official_name="Micro Credit Finance (MCF) Scheme",
        category=SchemeCategoryType.MICRO_CREDIT,
        target_beneficiary="Scheduled Caste Small Vendors & Micro-Entrepreneurs",
        description=(
            "Micro-credit financial assistance for small income-generating micro-activities, "
            "vending, and nano-enterprises with project cost up to ₹1.40 Lakh."
        ),
        is_active=True,
        effective_date="2026-01-01",
        source=SchemeSourceReference(
            source_id="src_nsfdc_mcf_2026",
            source_title="NSFDC Micro Credit Finance Guidelines 2026",
            source_url="https://nsfdc.nic.in/en/micro-credit-finance",
            organization="NSFDC / Ministry of Social Justice and Empowerment",
            section_reference="Section 2.1",
            verified_at="2026-08-22",
            confidence_status="VERIFIED_OFFICIAL",
        ),
        active_rule_set_version="2026.1.0",
    ),
    Scheme(
        scheme_id="sch_nsfdc_msy",
        scheme_code="NSFDC-MSY",
        official_name="Mahila Samriddhi Yojana (MSY)",
        category=SchemeCategoryType.WOMEN_MICRO_FINANCE,
        target_beneficiary="Scheduled Caste Female Micro-Entrepreneurs",
        description=(
            "Exclusive concessional micro-finance scheme for Scheduled Caste women entrepreneurs "
            "offering loans up to ₹1.25 Lakh at a highly subsidized 4% per annum interest rate."
        ),
        is_active=True,
        effective_date="2026-01-01",
        source=SchemeSourceReference(
            source_id="src_nsfdc_msy_2026",
            source_title="NSFDC Mahila Samriddhi Yojana Charter",
            source_url="https://nsfdc.nic.in/en/mahila-samriddhi-yojana",
            organization="NSFDC / Ministry of Social Justice and Empowerment",
            section_reference="Section 1.1",
            verified_at="2026-08-22",
            confidence_status="VERIFIED_OFFICIAL",
        ),
        active_rule_set_version="2026.1.0",
    ),
    Scheme(
        scheme_id="sch_nsfdc_mky",
        scheme_code="NSFDC-MKY",
        official_name="Mahila Kisan Yojana (MKY)",
        category=SchemeCategoryType.WOMEN_MICRO_FINANCE,
        target_beneficiary="Scheduled Caste Female Farmers & Agro-Entrepreneurs",
        description=(
            "Concessional loan and subsidy scheme for Scheduled Caste women engaged in agriculture, "
            "dairy, and allied rural livelihood activities with unit cost up to ₹50,000."
        ),
        is_active=True,
        effective_date="2026-01-01",
        source=SchemeSourceReference(
            source_id="src_nsfdc_mky_2026",
            source_title="NSFDC Mahila Kisan Yojana Scheme Guidelines",
            source_url="https://nsfdc.nic.in/en/mahila-kisan-yojana",
            organization="NSFDC / Ministry of Social Justice and Empowerment",
            section_reference="Section 3.2",
            verified_at="2026-08-22",
            confidence_status="VERIFIED_OFFICIAL",
        ),
        active_rule_set_version="2026.1.0",
    ),
    Scheme(
        scheme_id="sch_nsfdc_els",
        scheme_code="NSFDC-ELS",
        official_name="Educational Loan Scheme (ELS)",
        category=SchemeCategoryType.EDUCATION,
        target_beneficiary="Scheduled Caste Students in Higher Professional Education",
        description=(
            "Concessional education loans for full-time professional and technical courses in India (up to ₹30 Lakh) "
            "and Abroad (up to ₹40 Lakh) at 4% interest with a 0.5% special rebate for female students."
        ),
        is_active=True,
        effective_date="2026-01-01",
        source=SchemeSourceReference(
            source_id="src_nsfdc_els_2026",
            source_title="NSFDC Educational Loan Scheme Compendium 2026",
            source_url="https://nsfdc.nic.in/en/educational-loan-scheme",
            organization="NSFDC / Ministry of Social Justice and Empowerment",
            section_reference="Section 5.1",
            verified_at="2026-08-22",
            confidence_status="VERIFIED_OFFICIAL",
        ),
        active_rule_set_version="2026.1.0",
    ),
]
