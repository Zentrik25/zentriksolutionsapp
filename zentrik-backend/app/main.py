import os
import logging

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from slowapi import Limiter
from slowapi.middleware import SlowAPIMiddleware
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

from app.config import settings
from app.routes import router


# ======================================================
# ENVIRONMENT
# ======================================================
# Single source of truth for environment.
# Never rely on multiple env variable names.
APP_ENV = os.getenv("APP_ENV", "production")
IS_PROD = APP_ENV == "production"


# ======================================================
# LOGGING
# ======================================================
# Keep logs minimal but useful.
# Never log request bodies or secrets.
logging.basicConfig(
    level=logging.INFO if IS_PROD else logging.DEBUG,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("zentrik-backend")


# ======================================================
# RATE LIMITING (GLOBAL SAFETY NET)
# ======================================================
# SlowAPI protects against:
# - bot floods
# - contact form abuse
# - brute-force behavior
#
# Uses client IP as key.
limiter = Limiter(key_func=get_remote_address)


# ======================================================
# FASTAPI APP INITIALIZATION
# ======================================================
app = FastAPI(
    title=settings.PROJECT_NAME,

    # NEVER expose documentation or schema in production.
    # Bots scrape /openapi.json even if /docs is hidden.
    docs_url=None if IS_PROD else "/docs",
    redoc_url=None if IS_PROD else "/redoc",
    openapi_url=None if IS_PROD else "/openapi.json",
)


# ======================================================
# MIDDLEWARE REGISTRATION
# ======================================================

# Attach rate limiting middleware
app.state.limiter = limiter
app.add_middleware(SlowAPIMiddleware)

# Strict CORS policy.
# Only your frontend domain is allowed.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


# ======================================================
# RATE LIMIT ERROR HANDLER
# ======================================================
# Do NOT leak details.
# Same response regardless of endpoint.
@app.exception_handler(RateLimitExceeded)
async def rate_limit_exceeded_handler(request: Request, exc: RateLimitExceeded):
    return JSONResponse(
        status_code=429,
        content={"detail": "Too many requests"},
    )


# ======================================================
# GENERIC ERROR SANITIZATION
# ======================================================
# This prevents stack traces or internal errors
# from ever reaching the client.
@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    logger.error("Unhandled exception", exc_info=exc)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"},
    )


# ======================================================
# ROUTES
# ======================================================
# All public endpoints must live under /api.
# This prevents accidental exposure later.
app.include_router(router, prefix="/api")


# ======================================================
# HEALTH CHECK
# ======================================================
# Minimal endpoint.
# No JSON, no metadata, no tags.
@app.get("/health")
def health_check():
    return "ok"


# ======================================================
# APPLICATION LIFECYCLE
# ======================================================
@app.on_event("startup")
def on_startup():
    logger.info("Backend started | env=%s", APP_ENV)


@app.on_event("shutdown")
def on_shutdown():
    logger.info("Backend shutting down")
