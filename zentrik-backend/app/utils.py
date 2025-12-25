# #app/utils.py
# import time
# import smtplib
# from email.mime.text import MIMEText
# from email.mime.multipart import MIMEMultipart
# from app.config import settings

# # ------------------------------------------------------------------
# # RATE LIMITING (BEST-EFFORT, IN-MEMORY)
# # ------------------------------------------------------------------

# _RATE_LIMIT_STORE: dict[str, list[float]] = {}
# _RATE_LIMIT_WINDOW = 60   # seconds
# _RATE_LIMIT_MAX = 5       # requests per window


# def is_rate_limited(ip: str) -> bool:
#     """
#     Best-effort in-memory rate limiting.

#     NOTE:
#     This implementation is not suitable for multi-worker or
#     horizontally scaled environments. It is intentionally simple
#     and will be replaced with a persistent store if needed.
#     """
#     now = time.time()
#     history = _RATE_LIMIT_STORE.get(ip, [])

#     history = [t for t in history if now - t < _RATE_LIMIT_WINDOW]

#     if len(history) >= _RATE_LIMIT_MAX:
#         _RATE_LIMIT_STORE[ip] = history
#         return True

#     history.append(now)
#     _RATE_LIMIT_STORE[ip] = history
#     return False


# # ------------------------------------------------------------------
# # EMAIL NOTIFICATION
# # ------------------------------------------------------------------

# def send_email(contact: dict) -> None:
#     """
#     Sends an internal notification email for a contact request.

#     This function assumes configuration has already been validated
#     at application startup.
#     """

#     subject = "New Contact Request – Zentrik Solutions"

#     body = (
#         "New contact request received:\n\n"
#         f"Name: {contact.get('name')}\n"
#         f"Email: {contact.get('email')}\n"
#         f"Company: {contact.get('company', '')}\n\n"
#         "Message:\n"
#         f"{contact.get('message')}\n"
#     )

#     msg = MIMEMultipart()
#     msg["From"] = settings.EMAIL_USER
#     msg["To"] = settings.EMAIL_TO
#     msg["Subject"] = subject
#     msg.attach(MIMEText(body, "plain"))

#     with smtplib.SMTP(settings.EMAIL_HOST, settings.EMAIL_PORT, timeout=10) as server:
#         server.ehlo()
#         server.starttls()
#         server.ehlo()
#         server.login(settings.EMAIL_USER, settings.EMAIL_PASSWORD)
#         server.send_message(msg)
