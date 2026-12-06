
import os

import httpx
from fastapi import APIRouter, HTTPException, Query

router = APIRouter(
    prefix="/market-prices",
    tags=["Market Prices"]
)

RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070"

API_URL = (
    f"https://api.data.gov.in/resource/{RESOURCE_ID}"
)


@router.get("/")
async def get_market_prices(
    district: str | None = Query(default=None),
    commodity: str | None = Query(default=None),
    limit: int = Query(default=100, ge=1, le=1000)
):
    api_key = os.getenv("DATA_GOV_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="Government API key is not configured."
        )

    params = {
        "api-key": api_key,
        "format": "json",
        "limit": limit,
        "filters[state.keyword]": "Karnataka"
    }

    if district:
        params["filters[district]"] = district

    if commodity:
        params["filters[commodity]"] = commodity

    try:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.get(
                API_URL,
                params=params
            )

            response.raise_for_status()
            result = response.json()

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=502,
            detail=f"Government data API returned HTTP {error.response.status_code}."
        )

    except (httpx.RequestError, ValueError):
        raise HTTPException(
            status_code=502,
            detail="Could not retrieve valid data from the government API."
        )

    records = result.get("records", [])

    return {
        "status": "success",
        "source": "data.gov.in - AGMARKNET",
        "state": "Karnataka",
        "total_records": result.get("total", len(records)),
        "count": len(records),
        "records": records
    }
