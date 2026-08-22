"""
JAN-PASS Main FastAPI Application Entrypoint (Stage 3.8)
"""

from datetime import datetime, timezone
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError

from app.routers import (
    ai_router,
    ars_router,
    financial_router,
    partners_router,
    profile_router,
    schemes_router,
)
from app.seeds.seed_loader import get_all_schemes

app = FastAPI(
    title="JAN-PASS Discovery & Application Readiness API",
    description=(
        "Production-oriented backend API for Smart Scheme Matching, Concessional Financial "
        "Calculations, Application Readiness Scoring (ARS), and Channel Partner Routing. "
        "SIH Problem Statement 26092."
    ),
    version="2026.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS Configuration
# In same-origin production on Vercel, requests are same-origin.
# For local dev and external clients, configure safe origins.
import os

env_origins = os.environ.get("ALLOWED_ORIGINS")
allowed_origins = (
    [o.strip() for o in env_origins.split(",") if o.strip()]
    if env_origins
    else [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
    ]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS", "HEAD"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(schemes_router)
app.include_router(financial_router)
app.include_router(ars_router)
app.include_router(partners_router)
app.include_router(profile_router)
app.include_router(ai_router)


# RFC 7807 Standardized Validation Error Handler
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "type": "https://janpass.gov.in/errors/validation-error",
            "title": "Validation Error",
            "status": 422,
            "detail": "The request body failed canonical schema validation.",
            "instance": str(request.url),
            "errors": exc.errors(),
        },
    )


@app.get("/health", tags=["System Health"])
@app.get("/api/health", tags=["System Health"])
def health_check():
    """Returns system operational health, seed status, and timestamp."""
    active_schemes = get_all_schemes()
    return {
        "status": "HEALTHY",
        "service": "JAN-PASS Backend API",
        "version": "2026.1.0",
        "active_schemes_loaded": len(active_schemes),
        "zero_cost_infrastructure": True,
        "ai_authority": "DISABLED_DETERMINISTIC_CORE",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }

