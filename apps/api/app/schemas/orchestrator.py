from pydantic import BaseModel, Field
from typing import Optional


class OrchestratorRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000)
    language: Optional[str] = "auto"
    session_id: Optional[str] = None


class OrchestratorResponse(BaseModel):
    reply: str
    intent: str
    selected_agent: str
    session_id: Optional[str] = None
