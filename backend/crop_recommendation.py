
from fastapi import APIRouter
from pydantic import BaseModel, Field
from typing import Optional


router = APIRouter(
    prefix="/crop-recommendation",
    tags=["Crop Recommendation"]
)


# --------------------------------------------------
# 1. KARNATAKA CROP DATABASE
# --------------------------------------------------

CROPS = [
    {
        "name": "Cotton",
        "soil": ["black", "loamy"],
        "season": ["kharif"],
        "water": ["medium", "high"]
    },
    {
        "name": "Jowar",
        "soil": ["black", "red"],
        "season": ["kharif", "rabi"],
        "water": ["low", "medium"]
    },
    {
        "name": "Chickpea",
        "soil": ["black", "red", "loamy"],
        "season": ["rabi"],
        "water": ["low", "medium"]
    },
    {
        "name": "Ragi",
        "soil": ["red", "loamy"],
        "season": ["kharif"],
        "water": ["low", "medium"]
    },
    {
        "name": "Groundnut",
        "soil": ["red", "sandy", "loamy"],
        "season": ["kharif", "summer"],
        "water": ["low", "medium"]
    },
    {
        "name": "Tur Dal",
        "soil": ["black", "red"],
        "season": ["kharif"],
        "water": ["low", "medium"]
    },
    {
        "name": "Pearl Millet",
        "soil": ["sandy", "red"],
        "season": ["kharif"],
        "water": ["low"]
    },
    {
        "name": "Green Gram",
        "soil": ["sandy", "red", "loamy"],
        "season": ["kharif", "summer"],
        "water": ["low", "medium"]
    },
    {
        "name": "Maize",
        "soil": ["red", "black", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["medium", "high"]
    },
    {
        "name": "Paddy",
        "soil": ["clay", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["high"]
    },
    {
        "name": "Sunflower",
        "soil": ["black", "red", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["low", "medium"]
    },
    {
        "name": "Chilli",
        "soil": ["black", "red", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["medium"]
    },
    {
        "name": "Black Gram",
        "soil": ["black", "red", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["low", "medium"]
    },
    {
        "name": "Cowpea",
        "soil": ["sandy", "red", "loamy"],
        "season": ["kharif", "summer"],
        "water": ["low", "medium"]
    },
    {
        "name": "Safflower",
        "soil": ["black", "loamy"],
        "season": ["rabi"],
        "water": ["low"]
    },
    {
        "name": "Field Bean",
        "soil": ["red", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["medium"]
    },
    {
        "name": "Horse Gram",
        "soil": ["red", "sandy"],
        "season": ["kharif", "rabi"],
        "water": ["low"]
    },
    {
        "name": "Tomato",
        "soil": ["red", "black", "loamy"],
        "season": ["kharif", "rabi", "summer"],
        "water": ["medium"]
    },
    {
        "name": "Sugarcane",
        "soil": ["black", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["high"]
    },
    {
        "name": "Potato",
        "soil": ["loamy", "sandy"],
        "season": ["rabi"],
        "water": ["medium"]
    },
    {
        "name": "Turmeric",
        "soil": ["red", "loamy"],
        "season": ["kharif"],
        "water": ["medium", "high"]
    },
    {
        "name": "Wheat",
        "soil": ["black", "loamy"],
        "season": ["rabi"],
        "water": ["medium"]
    },
    {
        "name": "Soybean",
        "soil": ["black", "loamy"],
        "season": ["kharif"],
        "water": ["medium"]
    },
    {
        "name": "Onion",
        "soil": ["black", "red", "loamy"],
        "season": ["kharif", "rabi"],
        "water": ["medium"]
    },
    {
        "name": "Sesame",
        "soil": ["red", "sandy"],
        "season": ["kharif", "summer"],
        "water": ["low"]
    }
]


# --------------------------------------------------
# 2. DISTRICT-WISE CROP MAPPING
# --------------------------------------------------

DISTRICT_CROPS = {
    "dharwad": [
        "Cotton", "Jowar", "Chickpea", "Maize",
        "Soybean", "Sunflower", "Onion"
    ],
    "hubballi": [
        "Cotton", "Jowar", "Chickpea", "Maize",
        "Soybean", "Sunflower", "Onion"
    ],
    "belagavi": [
        "Sugarcane", "Maize", "Soybean",
        "Groundnut", "Chickpea", "Onion"
    ],
    "bagalkote": [
        "Jowar", "Chickpea", "Sunflower",
        "Cotton", "Maize", "Onion"
    ],
    "vijayapura": [
        "Jowar", "Chickpea", "Sunflower",
        "Safflower", "Tur Dal", "Onion"
    ],
    "chitradurga": [
        "Ragi", "Groundnut", "Jowar",
        "Horse Gram", "Sunflower", "Maize"
    ],
    "tumakuru": [
        "Ragi", "Groundnut", "Maize",
        "Horse Gram", "Tur Dal"
    ],
    "mandya": [
        "Paddy", "Sugarcane", "Ragi",
        "Maize", "Tomato", "Groundnut"
    ],
    "mysuru": [
        "Ragi", "Paddy", "Sugarcane",
        "Maize", "Tomato", "Turmeric"
    ],
    "haveri": [
        "Cotton", "Chilli", "Jowar",
        "Maize", "Groundnut", "Soybean"
    ],
    "raichur": [
        "Paddy", "Cotton", "Jowar",
        "Chilli", "Tur Dal", "Sunflower"
    ],
    "kalaburagi": [
        "Tur Dal", "Jowar", "Chickpea",
        "Cotton", "Sunflower", "Safflower"
    ]
}


# --------------------------------------------------
# 3. KANNADA CROP NAMES
# --------------------------------------------------

CROP_NAMES_KN = {
    "Cotton": "ಹತ್ತಿ",
    "Jowar": "ಜೋಳ",
    "Chickpea": "ಕಡಲೆ",
    "Ragi": "ರಾಗಿ",
    "Groundnut": "ಕಡಲೆಕಾಯಿ",
    "Tur Dal": "ತೊಗರಿ",
    "Pearl Millet": "ಸಜ್ಜೆ",
    "Green Gram": "ಹೆಸರುಕಾಳು",
    "Maize": "ಮೆಕ್ಕೆಜೋಳ",
    "Paddy": "ಭತ್ತ",
    "Sunflower": "ಸೂರ್ಯಕಾಂತಿ",
    "Chilli": "ಮೆಣಸಿನಕಾಯಿ",
    "Black Gram": "ಉದ್ದು",
    "Cowpea": "ಅಲಸಂದೆ",
    "Safflower": "ಕುಸುಬೆ",
    "Field Bean": "ಅವರೆ",
    "Horse Gram": "ಹುರುಳಿ",
    "Tomato": "ಟೊಮೇಟೊ",
    "Sugarcane": "ಕಬ್ಬು",
    "Potato": "ಆಲೂಗಡ್ಡೆ",
    "Turmeric": "ಅರಿಶಿನ",
    "Wheat": "ಗೋಧಿ",
    "Soybean": "ಸೋಯಾಬೀನ್",
    "Onion": "ಈರುಳ್ಳಿ",
    "Sesame": "ಎಳ್ಳು"
}


# --------------------------------------------------
# 4. CROP DESCRIPTIONS
# --------------------------------------------------

CROP_DESCRIPTIONS = {
    "Ragi": (
        "A nutritious millet crop suitable for several "
        "rainfed farming conditions.",
        "ರಾಗಿ ಪೌಷ್ಟಿಕ ಧಾನ್ಯ ಬೆಳೆಯಾಗಿದ್ದು ಮಳೆಯಾಶ್ರಿತ "
        "ಕೃಷಿಗೆ ಸೂಕ್ತವಾಗಬಹುದು."
    ),
    "Jowar": (
        "A millet crop commonly grown in dryland regions.",
        "ಜೋಳವು ಒಣಭೂಮಿ ಪ್ರದೇಶಗಳಲ್ಲಿ ಬೆಳೆಯುವ ಪ್ರಮುಖ ಧಾನ್ಯ ಬೆಳೆ."
    ),
    "Maize": (
        "A cereal crop used for food, feed and other purposes.",
        "ಮೆಕ್ಕೆಜೋಳವನ್ನು ಆಹಾರ ಮತ್ತು ಪಶು ಆಹಾರಕ್ಕಾಗಿ ಬೆಳೆಯಲಾಗುತ್ತದೆ."
    ),
    "Paddy": (
        "A cereal crop that generally needs reliable water availability.",
        "ಭತ್ತದ ಬೆಳೆಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಸಾಕಷ್ಟು ನೀರಿನ ಲಭ್ಯತೆ ಅಗತ್ಯ."
    ),
    "Groundnut": (
        "An oilseed and food crop.",
        "ಕಡಲೆಕಾಯಿ ಎಣ್ಣೆ ಮತ್ತು ಆಹಾರಕ್ಕಾಗಿ ಬೆಳೆಯುವ ಪ್ರಮುಖ ಬೆಳೆ."
    ),
    "Sunflower": (
        "An oilseed crop grown for sunflower oil.",
        "ಸೂರ್ಯಕಾಂತಿ ಎಣ್ಣೆ ಉತ್ಪಾದನೆಗಾಗಿ ಬೆಳೆಯುವ ಎಣ್ಣೆಕಾಳು ಬೆಳೆ."
    ),
    "Tur Dal": (
        "A pulse crop that is an important source of protein.",
        "ತೊಗರಿ ಪ್ರೋಟೀನ್ ಸಮೃದ್ಧ ಬೇಳೆ ಬೆಳೆಯಾಗಿದೆ."
    ),
    "Chickpea": (
        "A pulse crop commonly grown during the post-monsoon season.",
        "ಕಡಲೆ ಸಾಮಾನ್ಯವಾಗಿ ಮಳೆಗಾಲದ ನಂತರ ಬೆಳೆಯುವ ಬೇಳೆ ಬೆಳೆ."
    ),
    "Green Gram": (
        "A short-duration pulse crop.",
        "ಹೆಸರುಕಾಳು ಕಡಿಮೆ ಅವಧಿಯಲ್ಲಿ ಬೆಳೆಯುವ ಬೇಳೆ ಬೆಳೆ."
    ),
    "Black Gram": (
        "A pulse crop used in many traditional foods.",
        "ಉದ್ದು ಅನೇಕ ಆಹಾರ ಪದಾರ್ಥಗಳಲ್ಲಿ ಬಳಸುವ ಬೇಳೆ ಬೆಳೆ."
    ),
    "Cotton": (
        "A commercial fibre crop.",
        "ಹತ್ತಿ ಪ್ರಮುಖ ವಾಣಿಜ್ಯ ನಾರು ಬೆಳೆಯಾಗಿದೆ."
    ),
    "Sesame": (
        "An oilseed crop with relatively low water requirements.",
        "ಎಳ್ಳು ಕಡಿಮೆ ನೀರಿನ ಅವಶ್ಯಕತೆಯಿರುವ ಎಣ್ಣೆಕಾಳು ಬೆಳೆ."
    ),
    "Pearl Millet": (
        "A hardy millet crop suitable for dry regions.",
        "ಸಜ್ಜೆ ಒಣ ಪ್ರದೇಶಗಳಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ಧಾನ್ಯ ಬೆಳೆ."
    ),
    "Chilli": (
        "A commercial spice crop.",
        "ಮೆಣಸಿನಕಾಯಿ ಪ್ರಮುಖ ಮಸಾಲೆ ವಾಣಿಜ್ಯ ಬೆಳೆ."
    ),
    "Cowpea": (
        "A pulse and fodder crop.",
        "ಅಲಸಂದೆ ಬೇಳೆ ಮತ್ತು ಪಶು ಆಹಾರಕ್ಕಾಗಿ ಬಳಸುವ ಬೆಳೆ."
    ),
    "Safflower": (
        "An oilseed crop often grown in dryland farming.",
        "ಕುಸುಬೆ ಒಣಭೂಮಿ ಕೃಷಿಯಲ್ಲಿ ಬೆಳೆಯುವ ಎಣ್ಣೆಕಾಳು ಬೆಳೆ."
    ),
    "Field Bean": (
        "A pulse and vegetable crop.",
        "ಅವರೆ ಬೇಳೆ ಮತ್ತು ತರಕಾರಿಯಾಗಿ ಬಳಸುವ ಬೆಳೆ."
    ),
    "Horse Gram": (
        "A hardy pulse crop suitable for dry conditions.",
        "ಹುರುಳಿ ಒಣ ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ಬೇಳೆ ಬೆಳೆ."
    ),
    "Tomato": (
        "A widely cultivated vegetable crop.",
        "ಟೊಮೇಟೊ ವ್ಯಾಪಕವಾಗಿ ಬೆಳೆಯುವ ತರಕಾರಿ ಬೆಳೆ."
    ),
    "Sugarcane": (
        "A commercial crop used for sugar production.",
        "ಕಬ್ಬು ಸಕ್ಕರೆ ಉತ್ಪಾದನೆಗೆ ಬಳಸುವ ವಾಣಿಜ್ಯ ಬೆಳೆ."
    ),
    "Potato": (
        "A tuber crop used as a food crop.",
        "ಆಲೂಗಡ್ಡೆ ಪ್ರಮುಖ ಆಹಾರ ಗೆಡ್ಡೆ ಬೆಳೆ."
    ),
    "Turmeric": (
        "A spice crop valued for its rhizomes.",
        "ಅರಿಶಿನವು ಮಸಾಲೆಗಾಗಿ ಬೆಳೆಯುವ ಪ್ರಮುಖ ಬೆಳೆ."
    ),
    "Wheat": (
        "A cereal crop used for flour and food.",
        "ಗೋಧಿಯನ್ನು ಹಿಟ್ಟು ಮತ್ತು ಆಹಾರ ತಯಾರಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ."
    ),
    "Soybean": (
        "An oilseed and protein-rich crop.",
        "ಸೋಯಾಬೀನ್ ಎಣ್ಣೆ ಮತ್ತು ಪ್ರೋಟೀನ್ ಸಮೃದ್ಧ ಬೆಳೆ."
    ),
    "Onion": (
        "An important vegetable and commercial crop.",
        "ಈರುಳ್ಳಿ ಪ್ರಮುಖ ತರಕಾರಿ ಮತ್ತು ವಾಣಿಜ್ಯ ಬೆಳೆ."
    )
}


# --------------------------------------------------
# 5. FRONTEND REQUEST MODEL
# --------------------------------------------------

class CropRequest(BaseModel):
    district: str = Field(min_length=2)
    soil: str = Field(min_length=2)
    season: str = Field(min_length=2)
    water: str = Field(min_length=2)

    land_size: float = Field(gt=0)

    temperature: Optional[float] = None
    rainfall: Optional[float] = None

    previous_crop: Optional[str] = "None"
    language: str = "en"


# --------------------------------------------------
# 6. INPUT NORMALIZATION
# --------------------------------------------------

def normalize(value: Optional[str]) -> str:
    if not value:
        return ""

    value = value.lower().strip()

    aliases = {
        "black soil": "black",
        "ಕಪ್ಪು ಮಣ್ಣು": "black",

        "red soil": "red",
        "ಕೆಂಪು ಮಣ್ಣು": "red",

        "sandy soil": "sandy",
        "ಮರಳು ಮಣ್ಣು": "sandy",

        "loamy soil": "loamy",
        "ಮಿಶ್ರ ಮಣ್ಣು": "loamy",
        "ಮರಳು ಮಿಶ್ರಿತ ಫಲವತ್ತಾದ ಮಣ್ಣು": "loamy",

        "clay soil": "clay",
        "ಜೇಡಿ ಮಣ್ಣು": "clay",

        "no": "low",
        "no water": "low",
        "ನೀರು ಇಲ್ಲ": "low",
        "limited": "low",
        "low water": "low",
        "ಕಡಿಮೆ": "low",

        "medium water": "medium",
        "ನೀರಿದೆ": "medium",
        "ಮಧ್ಯಮ": "medium",

        "enough": "high",
        "plenty": "high",
        "ನೀರಿನ ಸೌಲಭ್ಯ ಇದೆ": "high",
        "ಹೆಚ್ಚು": "high",

        "ಮುಂಗಾರು": "kharif",
        "monsoon": "kharif",
        "ಮಳೆಗಾಲ": "kharif",

        "ಹಿಂಗಾರು": "rabi",
        "winter": "rabi",
        "ಚಳಿಗಾಲ": "rabi",

        "ಬೇಸಿಗೆ": "summer",
        "ಬೇಸಿಗೆ ಕಾಲ": "summer",
        "zaid": "summer"
    }

    return aliases.get(value, value)


# --------------------------------------------------
# 7. CROP RECOMMENDATION ALGORITHM
# --------------------------------------------------

def recommend_crops(data: CropRequest):

    soil = normalize(data.soil)
    water = normalize(data.water)
    season = normalize(data.season)

    district = data.district.lower().strip()

    district_crops = DISTRICT_CROPS.get(district)

    results = []

    for crop in CROPS:

        score = 0
        reasons = []

        # Soil matching
        if soil in crop["soil"]:
            score += 2
            reasons.append("Soil match")

        # Season matching
        if season in crop["season"]:
            score += 2
            reasons.append("Season match")

        # Water matching
        if water in crop["water"]:
            score += 2
            reasons.append("Water requirement match")

        # District matching
        if district_crops is not None:
            if crop["name"] in district_crops:
                score += 1
                reasons.append("District crop match")
            else:
                score -= 1

        if score > 0:
            results.append({
                "crop": crop,
                "score": score,
                "reasons": reasons
            })

    # Sort highest score first.
    results.sort(
        key=lambda item: item["score"],
        reverse=True
    )

    return results[:3]


# --------------------------------------------------
# 8. FORMAT FRONTEND RESPONSE
# --------------------------------------------------

def format_recommendations(results, language, requested_season, requested_water):

    recommendations = []

    for item in results:

        crop = item["crop"]
        crop_name = crop["name"]

        description_en, description_kn = CROP_DESCRIPTIONS.get(
            crop_name,
            ("Suitable crop option.", "ಸೂಕ್ತವಾಗಬಹುದಾದ ಬೆಳೆ.")
        )

        # Prefer the selected season if supported by the crop.
        selected_season = (
            requested_season
            if requested_season in crop["season"]
            else crop["season"][0]
        )

        # Prefer the selected water level if supported.
        selected_water = (
            requested_water
            if requested_water in crop["water"]
            else crop["water"][0]
        )

        # Frontend expects Kharif, Rabi or Zaid.
        season_value = (
            "Zaid" if selected_season == "summer"
            else selected_season.capitalize()
        )

        recommendations.append({
            "name": (
                CROP_NAMES_KN.get(crop_name, crop_name)
                if language == "kn"
                else crop_name
            ),
            "description": (
                description_kn if language == "kn"
                else description_en
            ),
            "season": season_value,
            "water": selected_water.capitalize(),
            "score": item["score"],
            "reasons": item["reasons"]
        })

    return recommendations


# --------------------------------------------------
# 9. API ENDPOINT
# --------------------------------------------------

@router.post("/")
@router.post("/recommend")
def get_recommendations(data: CropRequest):

    results = recommend_crops(data)

    language = "kn" if data.language == "kn" else "en"

    recommendations = format_recommendations(
        results,
        language,
        normalize(data.season),
        normalize(data.water)
    )

    if language == "kn":
        message = (
            "ನಿಮ್ಮ ಹೊಲದ ವಿವರಗಳ ಆಧಾರದ ಮೇಲೆ "
            "ಪ್ರಾಥಮಿಕ ಬೆಳೆ ಸಲಹೆಗಳನ್ನು ನೀಡಲಾಗಿದೆ."
        )

        disclaimer = (
            "ಇವು ಪ್ರಾಥಮಿಕ ನಿಯಮಗಳ ಆಧಾರದ ಮೇಲಿನ ಸಲಹೆಗಳು ಮಾತ್ರ. "
            "ಬಿತ್ತನೆಗೂ ಮುನ್ನ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಗಳ ಸಲಹೆ ಪಡೆಯಿರಿ."
        )
    else:
        message = (
            "Preliminary crop recommendations generated "
            "based on your farm details."
        )

        disclaimer = (
            "These are preliminary rule-based suggestions, "
            "not guaranteed farming advice. Verify local soil, "
            "rainfall, irrigation and agricultural recommendations "
            "before planting."
        )

    return {
        "message": message,
        "district": data.district,
        "recommendations": recommendations,
        "disclaimer": disclaimer,

        # Retained for compatibility with older API consumers.
        "recommended_crops": recommendations
    }
