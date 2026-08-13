from datetime import date
from pydantic import BaseModel


class LostItemCreate(BaseModel):
    item_name: str
    category: str
    description: str
    date_lost: date
    location: str


class LostItemResponse(LostItemCreate):
    id: int
    image_path: str | None = None

    class Config:
        from_attributes = True
