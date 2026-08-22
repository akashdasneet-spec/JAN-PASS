"""
JAN-PASS ARS Score Pydantic Schemas
"""

from typing import List, Dict
from pydantic import BaseModel

class ARSSubscoreDetail(BaseModel):
    raw_score: float
    weight: float
    weighted_score: float
    status: str
    explanation: str

class ARSResult(BaseModel):
    ars_id: str
    scheme_code: str
    final_ars_score: int
    calculation_version: str
    
    subscores: Dict[str, ARSSubscoreDetail]
    
    key_readiness_gaps: List[str]
    recommended_actions: List[str]
    disclaimer: str
    timestamp: str
