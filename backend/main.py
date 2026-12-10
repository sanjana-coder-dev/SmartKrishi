
# --------------------------------------------------
# 1. LOAD ENVIRONMENT VARIABLES
# --------------------------------------------------

from dotenv import load_dotenv
load_dotenv()

# --------------------------------------------------
# 2. IMPORTS
# --------------------------------------------------

from pathlib import Path

from fastapi import (
    FastAPI,
    Depends,
    HTTPException
)

from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from sqlalchemy.orm import Session
from sqlalchemy import text

# Database
from database import engine, Base, get_db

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
# 3. PATH CONFIGURATION
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIST = BASE_DIR.parent / "frontend" / "dist"


# --------------------------------------------------
# 4. CREATE FASTAPI APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="SmartKrishi API",
    description="AI-Powered Agriculture System",
    version="1.0.0"
)


# --------------------------------------------------
# 5. CORS CONFIGURATION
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
# 6. CREATE DATABASE TABLES
# --------------------------------------------------

Base.metadata.create_all(bind=engine)


# --------------------------------------------------
# 7. AUTHENTICATION CONFIGURATION
# --------------------------------------------------

security = HTTPBearer()


# --------------------------------------------------
# 8. GET CURRENT LOGGED-IN FARMER
# --------------------------------------------------

def get_current_farmer(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):

    token = credentials.credentials

    payload = verify_access_token(token)

    if not isinstance(payload, dict):

        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    farmer_id = payload.get("sub")

    try:
        farmer_id = int(farmer_id)

    except (ValueError, TypeError):

        raise HTTPException(
            status_code=401,
            detail="Invalid authentication token"
        )

    farmer = db.query(Farmer).filter(
        Farmer.id == farmer_id
    ).first()

    if farmer is None:

        raise HTTPException(
            status_code=401,
            detail="Farmer account not found"
        )

    return farmer


# --------------------------------------------------
# 9. FARMER RESPONSE HELPER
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
# 10. HOME ROUTE
# --------------------------------------------------

@app.get("/api")
@app.get("/api/")
def home():

    return {
        "message": "Welcome to SmartKrishi API",
        "project": "SmartKrishi",
        "version": "1.0.0"
    }


# --------------------------------------------------
# 11. HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
@app.get("/api/health")
def health_check():

    return {
        "status": "healthy",
        "message": "SmartKrishi backend is running"
    }


# --------------------------------------------------
# 12. DATABASE STATUS
# --------------------------------------------------

@app.get("/database-status")
@app.get("/api/database-status")
def database_status(db: Session = Depends(get_db)):

    try:

        db.execute(text("SELECT 1"))

        return {
            "status": "success",
            "message": "Database connected successfully"
        }

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )


# --------------------------------------------------
# 13. FARMER REGISTRATION
# --------------------------------------------------

@app.post("/api/register")
@app.post("/register")
def register_farmer(
    data: FarmerRegister,
    db: Session = Depends(get_db)
):

    email = data.email.strip().lower()

    existing_farmer = db.query(Farmer).filter(
        Farmer.email == email
    ).first()

    if existing_farmer:

        raise HTTPException(
            status_code=400,
            detail="Email is already registered"
        )

    hashed_password = hash_password(data.password)

    new_farmer = Farmer(
        full_name=data.full_name.strip(),
        email=email,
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
# 14. FARMER LOGIN
# --------------------------------------------------

@app.post("/api/login")
@app.post("/login")
def login_farmer(
    data: FarmerLogin,
    db: Session = Depends(get_db)
):

    email = data.email.strip().lower()

    farmer = db.query(Farmer).filter(
        Farmer.email == email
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
# 15. GET FARMER PROFILE
# --------------------------------------------------

@app.get("/api/me")
@app.get("/me")
def get_my_profile(
    farmer: Farmer = Depends(get_current_farmer)
):

    return farmer_details(farmer)


# --------------------------------------------------
# 16. UPDATE FARMER PROFILE
# --------------------------------------------------

@app.put("/api/profile")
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
# 17. FARMER LOGOUT
# --------------------------------------------------

@app.post("/api/logout")
@app.post("/logout")
def logout_farmer(
    farmer: Farmer = Depends(get_current_farmer)
):

    return {
        "message": "Logout successful. Please clear the token on the frontend.",
        "farmer_id": farmer.farmer_id
    }


# --------------------------------------------------
# 18. REGISTER FEATURE ROUTERS
# --------------------------------------------------

app.include_router(
    soil_analysis_router,
    prefix="/api"
)

app.include_router(
    market_prices_router,
    prefix="/api"
)

app.include_router(
    scheme_updates_router,
    prefix="/api"
)


# --------------------------------------------------
# 19. SERVE REACT FRONTEND
# --------------------------------------------------

if FRONTEND_DIST.exists():

    assets_dir = FRONTEND_DIST / "assets"

    if assets_dir.exists():

        app.mount(
            "/assets",
            StaticFiles(directory=str(assets_dir)),
            name="assets"
        )

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):

        # Do not return React HTML for unknown API requests.
        if full_path.startswith("api/") or full_path == "api":
            raise HTTPException(
                status_code=404,
                detail="API endpoint not found"
            )

        requested_file = FRONTEND_DIST / full_path

        if requested_file.is_file():

            return FileResponse(requested_file)

        index_file = FRONTEND_DIST / "index.html"

        if index_file.exists():

            return FileResponse(index_file)

        raise HTTPException(
            status_code=404,
            detail="Frontend build not found"
        )


# --------------------------------------------------
# 20. STARTUP MESSAGE
# --------------------------------------------------

@app.on_event("startup")
def startup_event():

    print("-----------------------------------")
    print("SmartKrishi Backend Started")
    print("Database: SQLite")
    print("Authentication: JWT")
    print("Soil Analysis: Enabled")
    print("Market Prices: Enabled")
    print("Government Schemes: Enabled")
    print("React Frontend: Checked")
    print("-----------------------------------")
