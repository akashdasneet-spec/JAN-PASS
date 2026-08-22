"""
JAN-PASS Concessional Financial Engine (Stage 3.3)

Pure Python execution engine for calculating concessional loan financing, margin money,
reducing balance EMI, interest rebates, and moratorium schedules.
ZERO AI dependencies. ZERO network calls. ZERO database dependencies during calculation.
"""

from datetime import datetime, timezone
import math
import uuid
from typing import List

from app.schemas.financial import FinancialCalculationInput, FinancialResult
from app.schemas.scheme import FinancialParameter

FINANCIAL_CALCULATION_VERSION = "2026.1.0-REDUCING_EMI"
MANDATORY_FINANCIAL_DISCLAIMER = (
    "This financial calculation is an indicative estimate based on official NSFDC concessional "
    "scheme guidelines (Version 2026.1.0). Actual sanctioned loan amounts, margin money requirements, "
    "and moratorium terms are finalized by the respective State Channelising Agency (SCA) or participating bank "
    "upon official document verification."
)


def calculate_concessional_financing(
    calc_input: FinancialCalculationInput,
    params: FinancialParameter,
) -> FinancialResult:
    """
    Computes concessional loan math for NSFDC schemes.
    Pure function with zero side-effects or AI dependencies.
    """
    project_cost = float(calc_input.project_cost)
    if project_cost <= 0:
        raise ValueError("Project cost must be greater than zero.")

    # 1. Loan Share & Margin Money Math
    max_cost_allowed = params.max_project_cost
    effective_project_cost = min(project_cost, max_cost_allowed)
    
    max_loan_pct = params.max_loan_percentage / 100.0
    loan_principal = round(effective_project_cost * max_loan_pct, 2)
    applicant_margin = round(project_cost - loan_principal, 2)
    margin_percentage = round((applicant_margin / project_cost) * 100.0, 2)

    # 2. Interest Rate & Female Rebate Math
    base_rate = float(params.base_interest_rate)
    female_rebate = float(params.female_rebate_percentage) if calc_input.is_female_applicant else 0.0
    applied_rate = max(0.0, round(base_rate - female_rebate, 2))

    # 3. Tenure & Moratorium Math
    tenure_years = calc_input.override_tenure_years if calc_input.override_tenure_years is not None else params.max_tenure_years
    tenure_years = max(1, tenure_years)
    tenure_months = tenure_years * 12

    moratorium_months = calc_input.override_moratorium_months if calc_input.override_moratorium_months is not None else params.default_moratorium_months
    moratorium_months = max(0, moratorium_months)

    # 4. Reducing Balance Monthly EMI Formula
    # E = P * [ i * (1+i)^n / ((1+i)^n - 1) ]
    if applied_rate > 0:
        monthly_rate = applied_rate / (12.0 * 100.0)
        compound_factor = math.pow(1.0 + monthly_rate, tenure_months)
        estimated_emi = round(loan_principal * ((monthly_rate * compound_factor) / (compound_factor - 1.0)), 2)
    else:
        estimated_emi = round(loan_principal / tenure_months, 2)

    total_repayment = round(estimated_emi * tenure_months, 2)
    total_interest = round(max(0.0, total_repayment - loan_principal), 2)

    # 5. Assumptions Tracking
    assumptions: List[str] = [
        f"NSFDC Maximum Loan Share: {params.max_loan_percentage}% of project cost.",
        f"Concessional Interest Rate: {applied_rate}% per annum (Base: {base_rate}%" + (f", Female Rebate: -{female_rebate}%" if female_rebate > 0 else "") + ").",
        f"Repayment Tenure: {tenure_years} years ({tenure_months} monthly installments post-moratorium).",
        f"Moratorium Period: {moratorium_months} months (Principal payment grace period).",
    ]

    if project_cost > max_cost_allowed:
        assumptions.append(
            f"Project cost ₹{project_cost:,.2f} exceeds scheme ceiling of ₹{max_cost_allowed:,.2f}. "
            f"Loan calculation capped at maximum project limit."
        )

    return FinancialResult(
        calculation_id=f"calc_{uuid.uuid4().hex[:12]}",
        scheme_code=calc_input.scheme_code,
        calculation_type="INDICATIVE_CALCULATION",
        calculation_version=FINANCIAL_CALCULATION_VERSION,
        project_cost=project_cost,
        eligible_loan_amount=loan_principal,
        applicant_contribution=applicant_margin,
        margin_percentage=margin_percentage,
        base_interest_rate=base_rate,
        female_rebate_applied=female_rebate,
        applied_interest_rate=applied_rate,
        tenure_months=tenure_months,
        moratorium_months=moratorium_months,
        estimated_monthly_emi=estimated_emi,
        total_interest_payable=total_interest,
        total_repayment_amount=total_repayment,
        assumptions=assumptions,
        disclaimer=MANDATORY_FINANCIAL_DISCLAIMER,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
