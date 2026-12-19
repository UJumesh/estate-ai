
from fastapi import APIRouter, HTTPException

from app.agents.orchestrator import process_user_message
from app.schemas.orchestrator import (
    OrchestratorRequest,
    OrchestratorResponse,
)

router = APIRouter(prefix="/assistant", tags=["Assistant"])


@router.post("/chat", response_model=OrchestratorResponse)
async def assistant_chat(request: OrchestratorRequest):
    try:
        result = process_user_message(
    message=request.message,
    language=request.language or "auto",
    session_id=request.session_id,
)

        return OrchestratorResponse(
            reply=result["reply"],
            intent=result["intent"],
            selected_agent=result["selected_agent"],
            session_id=request.session_id,
        )

    except RuntimeError:
        raise HTTPException(
            status_code=503,
            detail="AI service is currently unavailable. Please try again.",
        )
