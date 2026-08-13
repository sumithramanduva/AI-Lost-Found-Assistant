from sqlalchemy.orm import Session

from app.models.found_item import FoundItem
from app.schemas.found_item import FoundItemCreate


def create_found_item(
    db: Session,
    item: FoundItemCreate,
    image_path: str
):
    new_item = FoundItem(
        item_name=item.item_name,
        category=item.category,
        description=item.description,
        date_found=item.date_found,
        location=item.location,
        image_path=image_path
    )

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item