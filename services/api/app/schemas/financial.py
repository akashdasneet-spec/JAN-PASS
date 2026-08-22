"""
JAN-PASS Financial Result Pydantic Schemas
"""

from typing import List, Optional
from pydantic import BaseModel

class FinancialCalculationInput(BaseModel):
    scheme_id: str
    scheme_code: str
    project_cost: float
    is_female_applicant: bool = False
    override_tenure_years: Optional[int] = None
    override_moratorium_months: Optional[int] = None

class FinancialResult(BaseModel):
    calculation_id: str
    scheme_code: str
    calculation_type: str = "INDICATIVE_CALCULATION"
    calculation_version: str
    
    project_cost: float
    eligible_loan_amount: float
    applicant_contribution: float
    margin_percentage: float
    
    base_interest_rate: float
    female_rebate_applied: float
    applied_interest_rate: float
    tenure_months: int
    moratorium_months: int
    
    estimated_monthly_emi: float
    total_interest_payable: float
    total_repayment_amount: float
    
    assumptions: List[str]
    disclaimer: str
    timestamp: str
