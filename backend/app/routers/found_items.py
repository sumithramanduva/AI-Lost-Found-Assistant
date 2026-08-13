import os
import shutil
from datetime import date

from fastapi import APIRouter, Depends, File, Form, UploadFile, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.found_item import FoundItemCreate
from app.services.found_item_service import create_found_item
from sqlalchemy.orm import Session
router = APIRouter(
    prefix="/found-items",
    tags=["Found Items"]
)

ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp"
]

@router.post("/")
def add_found_item(
    item_name: str = Form(...),
    category: str = Form(...),
    description: str = Form(...),
    date_found: date = Form(...),
    location: str = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    if image.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, PNG and WEBP images are allowed."
        )

    os.makedirs("uploads", exist_ok=True)

    image_path = f"uploads/{image.filename}"

    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    item = FoundItemCreate(
        item_name=item_name,
        category=category,
        description=description,
        date_found=date_found,
        location=location
    )

    found_item = create_found_item(
        db=db,
        item=item,
        image_path=image_path
    )

    return {
        "message": "Found item reported successfully",
        "item": found_item
    }
@router.get("/")
def get_found_items(
    db: Session = Depends(get_db)
):
    from app.models.found_item import FoundItem

    items = db.query(FoundItem).all()

    return items