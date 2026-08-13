from pydantic import BaseModel, EmailStr


# Schema for creating a new user
class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str


# Schema for user login
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# Schema for returning user details
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr

    class Config:
        from_attributes = True