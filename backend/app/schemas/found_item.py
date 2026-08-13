from datetime import date
from pydantic import BaseModel


class FoundItemCreate(BaseModel):
    item_name: str
    category: str
    description: str
    date_found: date
    location: str


class FoundItemResponse(FoundItemCreate):
    id: int
    image_path: str | None = None

    class Config:
        from_attributes = True