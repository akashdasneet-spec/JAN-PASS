"""
JAN-PASS Vercel Serverless Python Function Adapter

Exposes the canonical FastAPI application (services/api/app/main.py)
to Vercel's serverless runtime without duplicating backend code or logic.
"""

import os
import sys

# Ensure services/api is in sys.path so 'import app...' works identically in all environments
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
SERVICES_API_DIR = os.path.abspath(os.path.join(CURRENT_DIR, "..", "services", "api"))

if SERVICES_API_DIR not in sys.path:
    sys.path.insert(0, SERVICES_API_DIR)

from app.main import app
