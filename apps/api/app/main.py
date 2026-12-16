
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router
from app.api.v1.leads import router as leads_router

app = FastAPI(
    title="EstateAI API",
    version="0.1.0",
    description="Real estate sales assistant API",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_router.include_router(leads_router)
app.include_router(api_router, prefix="/api/v1")


@app.get("/", tags=["Health"])
async def home():
    return {"message": "EstateAI API is running"}


@app.get("/health", tags=["Health"])
async def health():
    return {"status": "healthy"}
