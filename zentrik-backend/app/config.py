import os
from typing import List
from dotenv import load_dotenv


# ======================================================
# ENV LOADING
# ======================================================
# Load environment variables from .env ONLY in local/dev.
# In production, variables must come from the environment.
load_dotenv()


class Settings:
    """
    Centralized application configuration.

    Rules:
    - No secrets have defaults
    - Production must fail fast if required values are missing
    - No hardcoded localhost values in production
    """

    # --------------------------------------------------
    # CORE
    # --------------------------------------------------
    PROJECT_NAME: str = "Zentrik Backend"

    # Single source of truth for environment
    APP_ENV: str = os.getenv("APP_ENV", "production")
    IS_PROD: bool = APP_ENV == "production"

    # --------------------------------------------------
    # CORS
    # --------------------------------------------------
    # Comma-separated list in .env
    # Example:
    # ALLOWED_ORIGINS=https://yourdomain.com
    _origins = os.getenv("ALLOWED_ORIGINS", "")
    ALLOWED_ORIGINS: List[str] = (
        [origin.strip() for origin in _origins.split(",") if origin.strip()]
    )

    # --------------------------------------------------
    # EMAIL (INTERNAL NOTIFICATIONS ONLY)
    # --------------------------------------------------
    EMAIL_HOST: str | None = os.getenv("EMAIL_HOST")
    EMAIL_PORT: int | None = (
        int(os.getenv("EMAIL_PORT")) if os.getenv("EMAIL_PORT") else None
    )
    EMAIL_USER: str | None = os.getenv("EMAIL_USER")
    EMAIL_PASSWORD: str | None = os.getenv("EMAIL_PASSWORD")

    # --------------------------------------------------
    # VALIDATION
    # --------------------------------------------------
    def validate(self) -> None:
        """
        Validate critical configuration at startup.

        Production MUST fail fast.
        Silent misconfiguration is worse than downtime.
        """

        # CORS must never be empty in production
        if self.IS_PROD and not self.ALLOWED_ORIGINS:
            raise RuntimeError(
                "ALLOWED_ORIGINS must be set in production"
            )

        # Email config is required because contact form depends on it
        if self.IS_PROD:
            missing = []

            for key in [
                "EMAIL_HOST",
                "EMAIL_PORT",
                "EMAIL_USER",
                "EMAIL_PASSWORD",
            ]:
                if getattr(self, key) is None:
                    missing.append(key)

            if missing:
                raise RuntimeError(
                    f"Missing required email configuration: {', '.join(missing)}"
                )


# ======================================================
# SETTINGS INSTANCE
# ======================================================
settings = Settings()
settings.validate()
