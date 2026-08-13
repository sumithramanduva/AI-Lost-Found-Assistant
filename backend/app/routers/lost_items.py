import os
import shutil
from datetime import date

from fastapi import APIRouter, Depends, File, Form, UploadFile, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.lost_item import LostItemCreate
from app.services.lost_item_service import create_lost_item
from app.models.lost_item import LostItem
router = APIRouter(
    prefix="/lost-items",
    tags=["Lost Items"]
)

ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp"
]

@router.post("/")
def add_lost_item(
    item_name: str = Form(...),
    category: str = Form(...),
    description: str = Form(...),
    date_lost: date = Form(...),
    location: str = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    # Check image type
    print("Filename:", image.filename)
    print("Content Type:", image.content_type)

    if image.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, PNG and WEBP images are allowed."
        )

    os.makedirs("uploads", exist_ok=True)

    image_path = f"uploads/{image.filename}"

    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    item = LostItemCreate(
        item_name=item_name,
        category=category,
        description=description,
        date_lost=date_lost,
        location=location
    )

    lost_item = create_lost_item(
        db=db,
        item=item,
        image_path=image_path
    )

    return {
        "message": "Lost item reported successfully",
        "item": lost_item
    }
@router.delete("/{item_id}")
def delete_lost_item(
    item_id: int,
    db: Session = Depends(get_db)
):

    item = db.query(LostItem).filter(
        LostItem.id == item_id
    ).first()

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Lost item not found"
        )

    # delete image from uploads folder
    if item.image_path:
        if os.path.exists(item.image_path):
            os.remove(item.image_path)

    db.delete(item)
    db.commit()

    return {
        "message": "Lost item deleted successfully"
    }
@router.get("/")
def get_lost_items(
    db: Session = Depends(get_db)
):

    items = db.query(LostItem).all()

    return items