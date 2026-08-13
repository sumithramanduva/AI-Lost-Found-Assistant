from sqlalchemy import Column, Integer, String, Date

from app.config.database import Base


class LostItem(Base):
    __tablename__ = "lost_items"

    id = Column(Integer, primary_key=True, index=True)

    item_name = Column(String(100), nullable=False)

    category = Column(String(100), nullable=False)

    description = Column(String(500), nullable=False)

    date_lost = Column(Date, nullable=False)

    location = Column(String(200), nullable=False)

    image_path = Column(String(300), nullable=True)