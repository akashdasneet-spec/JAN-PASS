"""
JAN-PASS Financial Simulator API Router (Stage 3.8)
"""

from fastapi import APIRouter, HTTPException, status

from app.engine.financial_engine import calculate_concessional_financing
from app.schemas.financial import FinancialCalculationInput, FinancialResult
from app.seeds.seed_loader import (
    get_financial_params_by_scheme_id,
    get_scheme_by_code,
    get_scheme_by_id,
)

router = APIRouter(prefix="/api/v1/financial", tags=["Financial Simulator"])


@router.post("/calculate", response_model=FinancialResult)
def calculate_financing(input_data: FinancialCalculationInput):
    """
    Computes concessional loan math (90% NSFDC loan share, margin money, reducing EMI, moratorium).
    100% deterministic calculation.
    """
    scheme = get_scheme_by_code(input_data.scheme_code) or get_scheme_by_id(input_data.scheme_id)
    if not scheme:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Scheme '{input_data.scheme_code}' not found.",
        )

    params = get_financial_params_by_scheme_id(scheme.scheme_id)
    if not params:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Financial parameters not found for scheme '{scheme.scheme_code}'.",
        )

    try:
        result = calculate_concessional_financing(input_data, params)
        return result
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(e))
