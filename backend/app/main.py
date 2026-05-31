from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from app.core.config import get_settings
from app.routers import health, images

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
)

Path("storage/uploads").mkdir(parents=True, exist_ok=True)
Path("storage/results").mkdir(parents=True, exist_ok=True)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/storage", StaticFiles(directory="storage"), name="storage")

app.include_router(health.router)
app.include_router(images.router)
