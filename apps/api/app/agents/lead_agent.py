
import re
from datetime import datetime, timezone

from app.database.mongodb import get_database
from app.database.repositories.lead_repository import create_lead_record


def handle_lead_message(message: str, session_id: str) -> dict:
    db = get_database()
    sessions = db.lead_sessions

    session = sessions.find_one({"session_id": session_id})

    if not session:
        sessions.insert_one({
            "session_id": session_id,
            "status": "awaiting_consent",
            "created_at": datetime.now(timezone.utc),
        })

        return {
            "reply": (
                "Main aapki property requirement ke liye lead bana sakta hoon. "
                "Kya aap apna naam, phone aur property details EstateAI mein "
                "save karne ki permission dete hain? Yes ya No batayein."
            ),
            "intent": "lead",
            "selected_agent": "lead_agent",
        }

    status = session["status"]
    answer = message.strip()

    if status == "awaiting_consent":
        if answer.lower() in ["yes", "haan", "ha", "ji haan", " अनुमति है"]:
            sessions.update_one(
                {"session_id": session_id},
                {"$set": {"status": "collecting_name", "consent": True}},
            )
            return {
                "reply": "Dhanyavaad! Sabse pehle apna poora naam batayein.",
                "intent": "lead",
                "selected_agent": "lead_agent",
            }

        if answer.lower() in ["no", "nahi", "nahin", "ji nahi"]:
            sessions.delete_one({"session_id": session_id})
            return {
                "reply": "Koi baat nahi. Aapki details save nahi ki jayengi.",
                "intent": "conversation",
                "selected_agent": "conversation_agent",
            }

        return {
            "reply": "Kripya Yes ya No mein permission confirm karein.",
            "intent": "lead",
            "selected_agent": "lead_agent",
        }

    fields = {
        "collecting_name": ("name", "Apna contact number batayein."),
        "collecting_phone": ("phone", "Aapka property budget kitna hai?"),
        "collecting_budget": ("budget", "Aapko kis type ki property chahiye?"),
        "collecting_property_type": ("property_type", "Aap kis location mein property chahte hain?"),
        "collecting_location": ("location", None),
    }

    if status not in fields:
        sessions.delete_one({"session_id": session_id})
        return {
            "reply": "Session reset ho gaya hai. Kripya dobara apni requirement batayein.",
            "intent": "conversation",
            "selected_agent": "conversation_agent",
        }

    field_name, next_question = fields[status]

    if field_name == "name" and len(answer) < 2:
        return {
            "reply": "Kripya apna valid naam batayein.",
            "intent": "lead",
            "selected_agent": "lead_agent",
        }

    if field_name == "phone":
        phone = re.sub(r"[\s\-+]", "", answer)
        if not re.fullmatch(r"\d{10,15}", phone):
            return {
                "reply": "Kripya valid phone number batayein (10–15 digits).",
                "intent": "lead",
                "selected_agent": "lead_agent",
            }
        answer = phone

    sessions.update_one(
        {"session_id": session_id},
        {
            "$set": {
                field_name: answer,
                "status": (
                    "completed"
                    if field_name == "location"
                    else list(fields.keys())[list(fields.keys()).index(status) + 1]
                ),
            }
        },
    )

    if field_name == "location":
        updated = sessions.find_one({"session_id": session_id})

        lead = {
            "name": updated["name"],
            "phone": updated["phone"],
            "budget": updated["budget"],
            "property_type": updated["property_type"],
            "location": updated["location"],
            "source": "website",
            "status": "new",
            "notes": "Customer consented to lead storage.",
        }

        saved = create_lead_record(lead)
        sessions.delete_one({"session_id": session_id})

        return {
            "reply": "Dhanyavaad! Aapki permission ke saath aapki lead successfully save ho gayi hai.",
            "intent": "lead",
            "selected_agent": "lead_agent",
            "lead_id": saved["id"],
        }

    return {
        "reply": next_question,
        "intent": "lead",
        "selected_agent": "lead_agent",
    }
