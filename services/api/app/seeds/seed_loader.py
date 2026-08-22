"""
JAN-PASS Seed Loader & Typed Repository Access (Stage 3.7)
"""

from typing import Dict, List, Optional
from app.schemas.partner import PartnerLocationRecord
from app.schemas.scheme import EvidenceClaim, FinancialParameter, Scheme, SchemeRuleSet
from app.seeds.evidence_seed import OFFICIAL_EVIDENCE_CLAIMS_SEED
from app.seeds.financial_params_seed import OFFICIAL_FINANCIAL_PARAMS_SEED
from app.seeds.partners_seed import OFFICIAL_PARTNERS_SEED
from app.seeds.rulesets_seed import OFFICIAL_RULESETS_SEED
from app.seeds.schemes_seed import OFFICIAL_SCHEMES_SEED


def get_all_schemes() -> List[Scheme]:
    """Returns all active official NSFDC schemes."""
    return [s for s in OFFICIAL_SCHEMES_SEED if s.is_active]


def get_scheme_by_code(scheme_code: str) -> Optional[Scheme]:
    """Finds a scheme by its official scheme_code (e.g. 'NSFDC-TL')."""
    target = scheme_code.strip().upper()
    for s in OFFICIAL_SCHEMES_SEED:
        if s.scheme_code.upper() == target:
            return s
    return None


def get_scheme_by_id(scheme_id: str) -> Optional[Scheme]:
    """Finds a scheme by its unique ID."""
    for s in OFFICIAL_SCHEMES_SEED:
        if s.scheme_id == scheme_id:
            return s
    return None


def get_ruleset_by_scheme_id(scheme_id: str) -> Optional[SchemeRuleSet]:
    """Finds the active SchemeRuleSet for a given scheme_id."""
    for rs in OFFICIAL_RULESETS_SEED:
        if rs.scheme_id == scheme_id:
            return rs
    return None


def get_financial_params_by_scheme_id(scheme_id: str) -> Optional[FinancialParameter]:
    """Finds the FinancialParameter for a given scheme_id."""
    for fp in OFFICIAL_FINANCIAL_PARAMS_SEED:
        if fp.scheme_id == scheme_id:
            return fp
    return None


def get_all_evidence_claims() -> Dict[str, EvidenceClaim]:
    """Returns a map of evidence_id -> EvidenceClaim."""
    return {ev.evidence_id: ev for ev in OFFICIAL_EVIDENCE_CLAIMS_SEED}


def get_all_partners() -> List[PartnerLocationRecord]:
    """Returns all authorized Channel Partner location records."""
    return OFFICIAL_PARTNERS_SEED
