import smtplib
import logging
from email.message import EmailMessage

from app.config import settings


# ======================================================
# LOGGER
# ======================================================
# Separate logger so email failures are visible
# without leaking anything to clients.
logger = logging.getLogger("email")


def send_contact_email(contact: dict) -> None:
    """
    Sends an internal notification email for a contact request.

    CRITICAL SECURITY RULES:
    - This function must NEVER raise an exception outward
    - Recipients are INTERNAL ONLY
    - No user-controlled headers
    - No retries in request lifecycle
    - No response differences based on success/failure
    """

    # --------------------------------------------------
    # BUILD EMAIL
    # --------------------------------------------------
    msg = EmailMessage()

    # Fixed subject. Never user-controlled.
    msg["Subject"] = "New Contact Request – Zentrik Solutions"

    # Sender and recipient are the SAME internal mailbox.
    # This avoids open relay behavior and abuse.
    msg["From"] = settings.EMAIL_USER
    msg["To"] = settings.EMAIL_USER

    # Plain text only. No HTML.
    # HTML emails amplify injection and tracking risks.
    msg.set_content(
        f"New contact request received:\n\n"
        f"Name: {contact.get('name')}\n"
        f"Email: {contact.get('email')}\n"
        f"Company: {contact.get('company') or 'N/A'}\n\n"
        f"Message:\n"
        f"{contact.get('message')}\n\n"
        f"Received at (UTC): {contact.get('received_at')}"
    )

    # --------------------------------------------------
    # SEND EMAIL (FAIL-SAFE)
    # --------------------------------------------------
    try:
        with smtplib.SMTP(
            settings.EMAIL_HOST,
            settings.EMAIL_PORT,
            timeout=10,
        ) as server:

            # Secure connection
            server.starttls()

            # Authenticate using app password
            server.login(
                settings.EMAIL_USER,
                settings.EMAIL_PASSWORD,
            )

            # Send email
            server.send_message(msg)

    except Exception as exc:
        # Log internally only.
        # Never leak this to the client.
        logger.error("Failed to send contact email", exc_info=exc)
