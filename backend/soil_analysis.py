
from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException
)

from PIL import Image, UnidentifiedImageError

import io

router = APIRouter(
    prefix="/soil-analysis",
    tags=["Soil Analysis"]
)

MAX_FILE_SIZE = 5 * 1024 * 1024

ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp"
]


@router.post("/analyze")
async def analyze_soil(
    file: UploadFile = File(...)
):

    # 1. Check image format
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Upload a JPG, PNG or WEBP image."
        )

    # 2. Read uploaded image
    image_bytes = await file.read()

    # 3. Check empty image
    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty."
        )

    # 4. Check image size
    if len(image_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image must be smaller than 5 MB."
        )

    # 5. Validate actual image content
    try:
        image = Image.open(
            io.BytesIO(image_bytes)
        )

        image.verify()

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or damaged image."
        )

    finally:
        await file.close()

    # 6. Return response
    return {
        "status": "success",
        "filename": file.filename,
        "message": "Soil photograph received successfully!",
        "visual_analysis_available": False,
        "note": (
            "Automatic soil classification is not connected yet. "
            "A photograph cannot determine soil pH or NPK nutrients."
        )
    }
