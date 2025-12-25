from pydantic import BaseModel, EmailStr, Field, field_validator


class ContactCreate(BaseModel):
    """
    Schema for incoming contact form submissions.

    Security goals:
    - Reject malformed or abusive payloads early
    - Enforce reasonable size limits
    - Normalize input to avoid downstream surprises
    - Never trust raw user input
    """

    # -----------------------------------------------
    # IDENTITY FIELDS
    # -----------------------------------------------
    name: str = Field(
        ...,
        min_length=2,
        max_length=100,
        description="Full name of the sender",
    )

    email: EmailStr = Field(
        ...,
        description="Valid email address of the sender",
    )

    company: str | None = Field(
        default=None,
        min_length=2,
        max_length=150,
        description="Company name (optional)",
    )

    # -----------------------------------------------
    # MESSAGE BODY
    # -----------------------------------------------
    message: str = Field(
        ...,
        min_length=10,
        max_length=2000,
        description="Contact message",
    )

    # -----------------------------------------------
    # NORMALIZATION & SAFETY
    # -----------------------------------------------
    @field_validator("name", "company", "message", mode="before")
    @classmethod
    def strip_and_reject_empty(cls, value):
        """
        Normalize string inputs:
        - Strip leading/trailing whitespace
        - Reject empty or whitespace-only values

        This prevents:
        - Blank submissions
        - Padding attacks
        - Accidental acceptance of meaningless input
        """
        if value is None:
            return value

        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("Field cannot be empty")

        return value

    @field_validator("message")
    @classmethod
    def reject_suspicious_payloads(cls, value: str):
        """
        Basic heuristic to reduce obvious spam payloads.
        This is NOT a full spam filter, just a cheap guard.
        """
        lowered = value.lower()

        banned_fragments = [
            "http://",
            "https://",
            "<script",
            "</script>",
        ]

        for fragment in banned_fragments:
            if fragment in lowered:
                raise ValueError("Invalid message content")

        return value
