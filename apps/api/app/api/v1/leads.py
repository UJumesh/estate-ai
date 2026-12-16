
from fastapi import APIRouter, HTTPException, Query
from bson import ObjectId
from datetime import datetime, timezone

from app.database.mongodb import get_database
from app.schemas.lead import LeadCreate, LeadUpdate

router = APIRouter(prefix="/leads", tags=["Leads"])


def serialize_lead(lead):
    lead["id"] = str(lead.pop("_id"))
    return lead


@router.post("/")
async def create_lead(data: LeadCreate):
    db = get_database()

    lead = data.model_dump()
    lead["created_at"] = datetime.now(timezone.utc)

    result = db.leads.insert_one(lead)

    saved_lead = db.leads.find_one({"_id": result.inserted_id})

    return serialize_lead(saved_lead)


@router.get("/")
async def get_leads(limit: int = Query(default=50, ge=1, le=100)):
    db = get_database()

    leads = list(
        db.leads.find().sort("created_at", -1).limit(limit)
    )

    return [serialize_lead(lead) for lead in leads]


@router.get("/{lead_id}")
async def get_lead(lead_id: str):
    if not ObjectId.is_valid(lead_id):
        raise HTTPException(status_code=400, detail="Invalid lead ID")

    db = get_database()
    lead = db.leads.find_one({"_id": ObjectId(lead_id)})

    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")

    return serialize_lead(lead)


@router.delete("/{lead_id}")
async def delete_lead(lead_id: str):
    if not ObjectId.is_valid(lead_id):
        raise HTTPException(status_code=400, detail="Invalid lead ID")

    db = get_database()
    result = db.leads.delete_one({"_id": ObjectId(lead_id)})

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")

    return {"message": "Lead deleted successfully"}

@router.put("/{lead_id}")
async def update_lead(lead_id: str, data: LeadUpdate):
    if not ObjectId.is_valid(lead_id):
        raise HTTPException(status_code=400, detail="Invalid lead ID")

    db = get_database()

    updates = data.model_dump(exclude_unset=True)

    if not updates:
        raise HTTPException(status_code=400, detail="No update data provided")

    result = db.leads.update_one(
        {"_id": ObjectId(lead_id)},
        {"$set": updates}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")

    updated_lead = db.leads.find_one({"_id": ObjectId(lead_id)})

    return serialize_lead(updated_lead)
