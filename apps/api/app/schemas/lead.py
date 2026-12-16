
from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime, timezone


class LeadCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=20)
    email: Optional[EmailStr] = None
    budget: Optional[str] = None
    property_type: Optional[str] = None
    location: Optional[str] = None
    source: str = "website"
    status: str = "new"
    notes: Optional[str] = None


class LeadResponse(LeadCreate):
    id: str
    created_at: datetime


class LeadUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    phone: Optional[str] = Field(None, min_length=10, max_length=20)
    email: Optional[EmailStr] = None
    budget: Optional[str] = None
    property_type: Optional[str] = None
    location: Optional[str] = None
    source: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None
