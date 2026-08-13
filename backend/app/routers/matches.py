from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.models.lost_item import LostItem
from app.models.found_item import FoundItem


router = APIRouter(
    prefix="/matches",
    tags=["Matches"]
)


@router.get("/")
def get_matches(
    db: Session = Depends(get_db)
):

    lost_items = db.query(LostItem).all()
    found_items = db.query(FoundItem).all()

    matches = []


    for lost in lost_items:

        for found in found_items:

            score = 0


            # Category matching
            if lost.category.lower() == found.category.lower():
                score += 50


            # Item name matching
            if lost.item_name.lower() == found.item_name.lower():
                score += 30


            # Description matching
            if lost.description.lower() == found.description.lower():
                score += 20



            if score >= 50:

                matches.append(
                    {
                        "lost_id": lost.id,
                        "found_id": found.id,

                        "lost_item": lost.item_name,
                        "found_item": found.item_name,

                        "category": lost.category,

                        "similarity": score,

                        "status": "Possible Match"
                    }
                )


    return matches