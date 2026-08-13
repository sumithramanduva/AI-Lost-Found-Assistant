from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

from app.config.database import Base, engine

# Import Models
from app.models.user import User
from app.models.lost_item import LostItem
from app.models.found_item import FoundItem

# Import Routers
from app.routers.users import router as users_router
from app.routers.auth import router as auth_router
from app.routers.lost_items import router as lost_items_router
from app.routers.found_items import router as found_items_router
from app.routers import matches


# Create Database Tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI Lost & Found Assistant",
    description="AI Powered Lost & Found System",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Serve uploaded images
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


# Include Routers
app.include_router(users_router)
app.include_router(auth_router)
app.include_router(lost_items_router)
app.include_router(found_items_router)
app.include_router(matches.router)   # ✅ Added


@app.get("/")
def home():
    return {
        "message": "Welcome to AI Lost & Found Assistant"
    }


@app.get("/health")
def health():
    return {
        "status": "Server Running Successfully"
    }