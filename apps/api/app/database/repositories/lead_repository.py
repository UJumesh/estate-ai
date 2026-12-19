from datetime import datetime, timezone

from app.database.mongodb import get_database


def create_lead_record(lead_data: dict) -> dict:
    db = get_database()

    lead = dict(lead_data)
    lead["created_at"] = datetime.now(timezone.utc)

    result = db.leads.insert_one(lead)

    saved_lead = db.leads.find_one({"_id": result.inserted_id})

    saved_lead["id"] = str(saved_lead.pop("_id"))

    return saved_lead