
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from PIL import Image, UnidentifiedImageError
import io

router = APIRouter(
    prefix="/disease-detection",
    tags=["Disease Detection"]
)

MAX_FILE_SIZE = 5 * 1024 * 1024

ALLOWED_CROPS = [
    "Tomato",
    "Potato",
    "Pepper",
    "Ragi",
    "Maize",
    "Paddy",
    "Cotton",
    "Groundnut"
]


@router.post("/predict")
async def predict_disease(
    file: UploadFile = File(...),
    crop: str = Form(...),
    language: str = Form("en")
):
    if crop not in ALLOWED_CROPS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported crop selection"
        )

    if language not in ["en", "kn"]:
        raise HTTPException(
            status_code=400,
            detail="Language must be en or kn"
        )

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image"
        )

    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty"
        )

    if len(image_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image must be smaller than 5 MB"
        )

    try:
        image = Image.open(io.BytesIO(image_bytes))
        image.verify()

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Unable to read the uploaded image"
        )

    return {
        "status": "image_received",
        "message": (
            "Image received successfully. AI model connection is the next step."
            if language == "en"
            else "ಚಿತ್ರ ಯಶಸ್ವಿಯಾಗಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. AI ಮಾದರಿಯನ್ನು ಸಂಪರ್ಕಿಸುವುದು ಮುಂದಿನ ಹಂತವಾಗಿದೆ."
        ),
        "crop": crop,
        "filename": file.filename,
        "model_connected": False
    }
