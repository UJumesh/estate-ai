
import json

from app.services.ollama_service import generate_ai_response
from app.agents.lead_agent import handle_lead_message
from app.database.mongodb import get_database


ALLOWED_AGENTS = {
    "lead": "lead_agent",
    "property": "property_agent",
    "booking": "booking_agent",
    "followup": "followup_agent",
    "conversation": "conversation_agent",
}


def process_user_message(
    message: str,
    language: str = "auto",
    session_id: str | None = None,
) -> dict:
    message_lower = message.lower()

    # Continue an existing lead-capture conversation.
    if session_id:
        db = get_database()
        active_session = db.lead_sessions.find_one({
            "session_id": session_id,
            "status": {"$ne": "completed"},
        })

        if active_session:
            result = handle_lead_message(message, session_id)
            return {
                "intent": result["intent"],
                "selected_agent": result["selected_agent"],
                "reply": result["reply"],
            }

    lead_keywords = [
        "mera naam",
        "my name",
        "my phone",
        "my email",
        "contact me",
        "mujhe contact",
        "mera number",
    ]

    if any(keyword in message_lower for keyword in lead_keywords):
        if not session_id:
            return {
                "intent": "lead",
                "selected_agent": "lead_agent",
                "reply": "Lead capture shuru karne ke liye session ID zaroori hai. Kripya dobara try karein.",
            }

        result = handle_lead_message(message, session_id)
        return {
            "intent": result["intent"],
            "selected_agent": result["selected_agent"],
            "reply": result["reply"],
        }

    prompt = f"""
You are the central AI orchestrator of EstateAI,
a real estate assistant.

Understand the user's message and select exactly one intent:

- lead: customer details, lead capture, lead qualification
- property: property search, price, location, BHK, recommendations
- booking: site visits and appointments
- followup: reminders and customer follow-ups
- conversation: greetings and general questions

Return ONLY valid JSON in this format:
{{
  "intent": "conversation",
  "reply": "Your helpful response in the user's language"
}}

Rules:
- Reply in the language used by the user.
- Be polite and helpful.
- Never invent property listings or availability.
- Do not claim an appointment or follow-up was completed.
- Do not execute actions or request sensitive information unnecessarily.
- Select only one allowed intent.

Language preference: {language}
User message: {message}
"""

    raw_response = generate_ai_response(prompt)

    try:
        result = json.loads(raw_response)
        intent = result.get("intent", "conversation")
        reply = result.get("reply", "")

        if intent not in ALLOWED_AGENTS:
            intent = "conversation"

        if not isinstance(reply, str) or not reply.strip():
            raise ValueError("AI reply is empty")

    except (json.JSONDecodeError, ValueError, AttributeError):
        intent = "conversation"
        reply = raw_response.strip() or (
            "Sorry, I could not understand that. Please try again."
        )

    if intent == "lead" and session_id:
        result = handle_lead_message(message, session_id)
        reply = result["reply"]

    return {
        "intent": intent,
        "selected_agent": ALLOWED_AGENTS[intent],
        "reply": reply,
    }
