from fastapi import APIRouter, Request
import logging

from slowapi import Limiter
from slowapi.util import get_remote_address

from app.schemas import ContactCreate
from app.services.contact_service import normalize_contact
from app.services.email_service import send_contact_email


router = APIRouter()
limiter = Limiter(key_func=get_remote_address)
logger = logging.getLogger("contact")


@router.post("/contact")
@limiter.limit("3/minute")
def submit_contact(payload: ContactCreate, request: Request):
    """
    Contact form endpoint.

    `request` is REQUIRED by SlowAPI.
    We do not manually use it.
    """

    contact = normalize_contact(payload.model_dump())
    send_contact_email(contact)

    return {"message": "Received"}
