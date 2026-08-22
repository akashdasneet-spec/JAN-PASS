"""
JAN-PASS API Routers Package Init
"""

from app.routers.schemes import router as schemes_router
from app.routers.financial import router as financial_router
from app.routers.ars import router as ars_router
from app.routers.partners import router as partners_router
from app.routers.profile import router as profile_router
from app.routers.ai_extraction import router as ai_router

__all__ = [
    "schemes_router",
    "financial_router",
    "ars_router",
    "partners_router",
    "profile_router",
    "ai_router",
]
