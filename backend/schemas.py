
from typing import Optional, Literal

from pydantic import BaseModel, Field


# =========================================
# 1. FARMER REGISTRATION
# =========================================

class FarmerRegister(BaseModel):
    full_name: str = Field(
        min_length=2,
        max_length=100
    )

    email: str = Field(
        min_length=5,
        max_length=150
    )

    password: str = Field(
        min_length=6,
        max_length=100
    )

    district: str = Field(
        min_length=2,
        max_length=100
    )

    preferred_language: Literal["en", "kn"] = "en"


# =========================================
# 2. FARMER RESPONSE
# =========================================

class FarmerResponse(BaseModel):
    farmer_id: str
    full_name: str
    email: str
    district: str
    preferred_language: str
    message: str


# =========================================
# 3. FARMER LOGIN
# =========================================

class FarmerLogin(BaseModel):
    email: str = Field(
        min_length=5,
        max_length=150
    )

    password: str = Field(
        min_length=1,
        max_length=100
    )


# =========================================
# 4. PROFILE UPDATE
# =========================================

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

    preferred_language: Optional[Literal["en", "kn"]] = None
