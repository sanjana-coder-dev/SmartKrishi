
# --------------------------------------------------
# 1. LOAD ENVIRONMENT VARIABLES
# --------------------------------------------------

from dotenv import load_dotenv

load_dotenv()


# --------------------------------------------------
# 2. IMPORTS
# --------------------------------------------------

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from sqlalchemy.orm import Session
from sqlalchemy import text

from jose import JWTError

# Database
from database import engine, SessionLocal, Base, get_db

# Database model
from models import Farmer

# Pydantic schemas
from schemas import (
    FarmerRegister,
    FarmerLogin,
    FarmerProfileUpdate
)

# Authentication functions
from auth import (
    hash_password,
    verify_password,
    create_access_token,
    verify_access_token
)

# Feature routers
from soil_analysis import router as soil_analysis_router
from market_prices import router as market_prices_router
from scheme_updates import router as scheme_updates_router


# --------------------------------------------------
# 3. CREATE FASTAPI APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="SmartKrishi API",
    description="AI-Powered Agriculture System",
    version="1.0.0"
)


# --------------------------------------------------
# 4. CORS CONFIGURATION
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# 5. CREATE DATABASE TABLES
# --------------------------------------------------

Base.metadata.create_all(bind=engine)


# --------------------------------------------------
# 6. AUTHENTICATION CONFIGURATION
# --------------------------------------------------

security = HTTPBearer()


# --------------------------------------------------
# 7. GET CURRENT LOGGED-IN FARMER
# --------------------------------------------------

def get_current_farmer(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):

    token = credentials.credentials

    try:
        payload = verify_access_token(token)

        farmer_id = payload.get("sub")

        if farmer_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication token"
            )

    except (JWTError, ValueError, TypeError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token"
        )

    farmer = db.query(Farmer).filter(
        Farmer.id == int(farmer_id)
    ).first()

    if farmer is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Farmer account not found"
        )

    return farmer


# --------------------------------------------------
# 8. FARMER RESPONSE HELPER
# --------------------------------------------------

def farmer_details(farmer: Farmer):

    return {
        "farmer_id": farmer.farmer_id,
        "full_name": farmer.full_name,
        "email": farmer.email,
        "district": farmer.district,
        "preferred_language": farmer.preferred_language
    }


# --------------------------------------------------
# 9. HOME ROUTE
# --------------------------------------------------

@app.get("/")
def home():

    return {
        "message": "Welcome to SmartKrishi API",
        "project": "SmartKrishi",
        "version": "1.0.0"
    }


# --------------------------------------------------
# 10. HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "message": "SmartKrishi backend is running"
    }


# --------------------------------------------------
# 11. DATABASE STATUS
# --------------------------------------------------

@app.get("/database-status")
def database_status(
    db: Session = Depends(get_db)
):

    try:
        db.execute(text("SELECT 1"))

        return {
            "status": "success",
            "message": "SQLite database connected successfully"
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )


# --------------------------------------------------
# 12. FARMER REGISTRATION
# --------------------------------------------------

@app.post("/register")
def register_farmer(
    data: FarmerRegister,
    db: Session = Depends(get_db)
):

    existing_farmer = db.query(Farmer).filter(
        Farmer.email == data.email.strip().lower()
    ).first()

    if existing_farmer:
        raise HTTPException(
            status_code=400,
            detail="Email is already registered"
        )

    hashed_password = hash_password(data.password)

    new_farmer = Farmer(
        full_name=data.full_name.strip(),
        email=data.email.strip().lower(),
        hashed_password=hashed_password,
        district=data.district.strip(),
        preferred_language=data.preferred_language
    )

    try:
        db.add(new_farmer)
        db.commit()
        db.refresh(new_farmer)

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Farmer registration failed"
        )

    return {
        "message": "Farmer registered successfully",
        "farmer": farmer_details(new_farmer)
    }


# --------------------------------------------------
# 13. FARMER LOGIN
# --------------------------------------------------

@app.post("/login")
def login_farmer(
    data: FarmerLogin,
    db: Session = Depends(get_db)
):

    farmer = db.query(Farmer).filter(
        Farmer.email == data.email.strip().lower()
    ).first()

    if farmer is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    password_correct = verify_password(
        data.password,
        farmer.hashed_password
    )

    if not password_correct:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={
            "sub": str(farmer.id)
        }
    )

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "farmer": farmer_details(farmer)
    }


# --------------------------------------------------
# 14. GET LOGGED-IN FARMER PROFILE
# --------------------------------------------------

@app.get("/me")
def get_my_profile(
    farmer: Farmer = Depends(get_current_farmer)
):

    return farmer_details(farmer)


# --------------------------------------------------
# 15. UPDATE FARMER PROFILE
# --------------------------------------------------

@app.put("/profile")
def update_profile(
    data: FarmerProfileUpdate,
    farmer: Farmer = Depends(get_current_farmer),
    db: Session = Depends(get_db)
):

    if data.full_name is not None:
        farmer.full_name = data.full_name.strip()

    if data.district is not None:
        farmer.district = data.district.strip()

    if data.preferred_language is not None:

        if data.preferred_language not in ["en", "kn"]:
            raise HTTPException(
                status_code=400,
                detail="Language must be en or kn"
            )

        farmer.preferred_language = data.preferred_language

    try:
        db.commit()
        db.refresh(farmer)

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Profile update failed"
        )

    return {
        "message": "Profile updated successfully",
        "farmer": farmer_details(farmer)
    }


# --------------------------------------------------
# 16. FARMER LOGOUT
# --------------------------------------------------

@app.post("/logout")
def logout_farmer(
    farmer: Farmer = Depends(get_current_farmer)
):

    return {
        "message": "Logout successful. Please clear the token on the frontend.",
        "farmer_id": farmer.farmer_id
    }


# --------------------------------------------------
# 17. REGISTER FEATURE ROUTERS
# --------------------------------------------------

app.include_router(soil_analysis_router)
app.include_router(market_prices_router)
app.include_router(scheme_updates_router)


# --------------------------------------------------
# 18. STARTUP MESSAGE
# --------------------------------------------------

@app.on_event("startup")
def startup_event():

    print("-----------------------------------")
    print("SmartKrishi Backend Started")
    print("Database: SQLite")
    print("Authentication: JWT")
    print("Crop Recommendation: Enabled")
    print("Soil Analysis: Enabled")
    print("Market Prices: Enabled")
    print("Government Scheme Updates: Enabled")
    print("-----------------------------------")
