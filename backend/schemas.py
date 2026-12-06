
from pydantic import BaseModel, ConfigDict, Field
from typing import Optional


# FARMER REGISTRATION
class FarmerRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=5, max_length=150)
    password: str = Field(min_length=6, max_length=100)
    district: str = Field(min_length=2, max_length=100)
    preferred_language: str = "en"


# FARMER RESPONSE
class FarmerResponse(BaseModel):
    farmer_id: str
    full_name: str
    email: str
    district: str
    preferred_language: str
    message: str


# FARMER LOGIN
class FarmerLogin(BaseModel):
    email: str
    password: str


# PROFILE UPDATE
class FarmerProfileUpdate(BaseModel):
    full_name: Optional[str] = Field(
        default=None,
        min_length=2,
        max_length=100
    )

    district: Optional[str] = Field(
        default=None,
        min_length=2,
        max_length=100
    )

    preferred_language: Optional[str] = None
