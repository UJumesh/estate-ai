from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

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

@app.get("/", tags=["Health"])
async def home():
    return {"message": "EstateAI API is running"}

@app.get("/health", tags=["Health"])
async def health():
    return {"status": "healthy"}
