from datetime import datetime
from typing import Dict


def normalize_contact(data: Dict) -> Dict:
    """
    Normalizes a validated contact submission.

    Purpose of this layer:
    - Create a stable internal representation
    - Add server-side metadata
    - Decouple routes from future persistence logic

    Security principles:
    - Never trust raw request objects
    - Never mutate input in-place
    - Never add user-controlled fields
    """

    return {
        # User-provided fields (already validated by schema)
        "name": data.get("name"),
        "email": data.get("email"),
        "company": data.get("company"),
        "message": data.get("message"),

        # Server-controlled metadata
        "received_at": datetime.utcnow().isoformat(),
    }
