"""
Official NSFDC Scheme Financial Parameters Seed Data (Stage 3.7)
"""

from typing import List
from app.schemas.scheme import FinancialParameter

OFFICIAL_FINANCIAL_PARAMS_SEED: List[FinancialParameter] = [
    # 1. Term Loan (TL)
    FinancialParameter(
        parameter_id="fp_nsfdc_tl_2026",
        scheme_id="sch_nsfdc_tl",
        min_project_cost=140001.0,
        max_project_cost=5000000.0,
        max_loan_percentage=90.0,
        base_interest_rate=8.0,
        female_rebate_percentage=0.0,
        max_tenure_years=7,
        default_moratorium_months=6,
        parameter_version="2026.1.0",
    ),
    # 2. Micro Credit Finance (MCF)
    FinancialParameter(
        parameter_id="fp_nsfdc_mcf_2026",
        scheme_id="sch_nsfdc_mcf",
        min_project_cost=0.0,
        max_project_cost=140000.0,
        max_loan_percentage=90.0,
        base_interest_rate=6.5,
        female_rebate_percentage=0.0,
        max_tenure_years=3,
        default_moratorium_months=3,
        parameter_version="2026.1.0",
    ),
    # 3. Mahila Samriddhi Yojana (MSY)
    FinancialParameter(
        parameter_id="fp_nsfdc_msy_2026",
        scheme_id="sch_nsfdc_msy",
        min_project_cost=0.0,
        max_project_cost=140000.0,
        max_loan_percentage=90.0,
        base_interest_rate=4.0,
        female_rebate_percentage=0.0,
        max_tenure_years=3,
        default_moratorium_months=3,
        parameter_version="2026.1.0",
    ),
    # 4. Mahila Kisan Yojana (MKY)
    FinancialParameter(
        parameter_id="fp_nsfdc_mky_2026",
        scheme_id="sch_nsfdc_mky",
        min_project_cost=0.0,
        max_project_cost=50000.0,
        max_loan_percentage=90.0,
        base_interest_rate=5.0,
        female_rebate_percentage=0.0,
        max_tenure_years=3,
        default_moratorium_months=3,
        parameter_version="2026.1.0",
    ),
    # 5. Educational Loan Scheme (ELS)
    FinancialParameter(
        parameter_id="fp_nsfdc_els_2026",
        scheme_id="sch_nsfdc_els",
        min_project_cost=50000.0,
        max_project_cost=4000000.0,
        max_loan_percentage=90.0,
        base_interest_rate=4.0,
        female_rebate_percentage=0.5,  # 0.5% special rebate for female students -> effective 3.5%
        max_tenure_years=15,
        default_moratorium_months=12,
        parameter_version="2026.1.0",
    ),
]
