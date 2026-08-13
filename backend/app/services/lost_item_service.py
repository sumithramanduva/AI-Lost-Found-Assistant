from sqlalchemy.orm import Session

from app.models.lost_item import LostItem
from app.schemas.lost_item import LostItemCreate


def create_lost_item(
    db: Session,
    item: LostItemCreate,
    image_path: str
):
    new_item = LostItem(
        item_name=item.item_name,
        category=item.category,
        description=item.description,
        date_lost=item.date_lost,
        location=item.location,
        image_path=image_path
    )

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item