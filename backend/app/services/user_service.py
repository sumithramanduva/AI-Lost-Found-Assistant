from sqlalchemy.orm import Session
from passlib.context import CryptContext

from app.models.user import User

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_user(db: Session, full_name: str, email: str, password: str):
    hashed_password = pwd_context.hash(password)

    user = User(
        full_name=full_name,
        email=email,
        password=hashed_password
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user