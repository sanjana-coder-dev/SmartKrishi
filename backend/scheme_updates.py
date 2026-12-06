
import sqlite3
import time
import re
import html
import os
import hmac
import xml.etree.ElementTree as ET

from pathlib import Path
from typing import Optional

import feedparser
import httpx

from fastapi import (
    APIRouter,
    HTTPException,
    Query,
    Header
)


# =========================================
# 1. ROUTER CONFIGURATION
# =========================================

router = APIRouter(
    prefix="/scheme-updates",
    tags=["Government Scheme Updates"]
)


# =========================================
# 2. DATABASE CONFIGURATION
# =========================================

DB_PATH = Path(__file__).resolve().parent / "scheme_updates.db"


def create_scheme_table():

    with sqlite3.connect(DB_PATH) as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS scheme_updates (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                title_kn TEXT,
                department TEXT,
                announcement_date TEXT,
                status TEXT NOT NULL,
                summary TEXT,
                summary_kn TEXT,
                official_url TEXT NOT NULL UNIQUE,
                verified INTEGER DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        connection.commit()


create_scheme_table()


# =========================================
# 3. PIB RSS URL
# =========================================

PIB_RSS_URL = (
    "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1"
)


# =========================================
# 4. AGRICULTURE KEYWORDS
# =========================================

AGRICULTURE_KEYWORDS = [
    "agriculture",
    "agricultural",
    "farmer",
    "farmers",
    "farming",
    "crop",
    "crops",
    "kisan",
    "krishi",
    "irrigation",
    "fertilizer",
    "fertiliser",
    "soil health",
    "horticulture",
    "pm-kisan",
    "pm kisan",
    "crop insurance",
    "agriculture ministry",
    "minimum support price",
    "msp",
    "agricultural marketing",
    "food processing",
    "animal husbandry",
    "dairy",
    "fisheries",
    "rural development"
]


ALLOWED_SCHEME_STATUSES = [
    "Announced",
    "Approved",
    "Launched",
    "Applications Open"
]


# =========================================
# 5. ADMIN AUTHENTICATION
# =========================================

def check_admin_key(admin_key: str):

    expected_key = os.getenv("SCHEME_ADMIN_KEY")

    if not expected_key:

        raise HTTPException(
            status_code=503,
            detail="Admin key is not configured."
        )

    if not hmac.compare_digest(
        admin_key,
        expected_key
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid admin key."
        )


# =========================================
# 6. TEXT CLEANING
# =========================================

def clean_text(value):

    value = re.sub(
        r"<[^>]+>",
        " ",
        value or ""
    )

    value = html.unescape(value)

    return " ".join(value.split())


# =========================================
# 7. XML INSPECTION
# =========================================

def inspect_xml(response):

    print("\n========== XML INSPECTION ==========")

    print(
        "Response length:",
        len(response.content)
    )

    print("\nFirst 3000 characters of XML:")

    print(response.text[:3000])

    print("\nFeed parsing information:")

    feed = feedparser.parse(response.content)

    print("Feed version:", feed.version)

    print("Feed keys:", list(feed.keys()))

    print("Feed entries:", len(feed.entries))

    print("\nXML structure:")

    try:

        root = ET.fromstring(response.content)

        print("XML Root:", root.tag)

        print("\nXML Child Elements:")

        for child in root:

            print("Tag:", child.tag)

            print("Attributes:", child.attrib)

            print(
                "Text:",
                (child.text or "")[:300]
            )

    except ET.ParseError as error:

        print("XML parsing error:", error)

    print("====================================\n")

    return feed


# =========================================
# 8. FETCH OFFICIAL PIB ANNOUNCEMENTS
# =========================================

@router.post("/fetch")
async def fetch_pib_announcements(
    admin_key: str = Header(alias="X-Admin-Key")
):

    check_admin_key(admin_key)

    try:

        async with httpx.AsyncClient(
            timeout=30,
            follow_redirects=True,
            headers={
                "User-Agent": "SmartKrishi/1.0",
                "Accept": "application/rss+xml, application/xml, text/xml, */*"
            }
        ) as client:

            response = await client.get(
                PIB_RSS_URL
            )

            response.raise_for_status()

        print("\n========== PIB RSS DEBUG ==========")

        print(
            "HTTP Status:",
            response.status_code
        )

        print(
            "Content Type:",
            response.headers.get("content-type")
        )

        # Inspect the actual XML response
        feed = inspect_xml(response)

        print(
            "PIB RSS entries:",
            len(feed.entries)
        )

        for entry in feed.entries[:10]:

            print(
                "TITLE:",
                entry.get("title", "")
            )

            print(
                "SUMMARY:",
                clean_text(entry.get("summary", ""))
            )

            print(
                "LINK:",
                entry.get("link", "")
            )

            print("------------------------------")

        # Stop if no RSS entries were found.
        # Do not assume that an empty feed means
        # there are no agriculture announcements.

        if not feed.entries:

            return {
                "status": "inspection_required",
                "source": "Official PIB RSS",
                "total_rss_entries": 0,
                "agriculture_announcements_found": 0,
                "new_announcements_saved": 0,
                "message": (
                    "The PIB server responded, but no RSS entries "
                    "were parsed. Inspect the XML output in the "
                    "backend terminal."
                )
            }

        fetched = 0
        saved = 0

        # =================================
        # SAVE MATCHING ANNOUNCEMENTS
        # =================================

        with sqlite3.connect(DB_PATH) as connection:

            for entry in feed.entries:

                title = clean_text(
                    entry.get("title", "")
                )

                summary = clean_text(
                    entry.get("summary", "")
                )

                link = entry.get("link", "").strip()

                searchable_text = (
                    title + " " + summary
                ).lower()

                # Agriculture keyword filter

                if not any(
                    keyword in searchable_text
                    for keyword in AGRICULTURE_KEYWORDS
                ):

                    continue

                # Only official PIB URLs

                if not link.startswith(
                    (
                        "https://pib.gov.in/",
                        "https://www.pib.gov.in/"
                    )
                ):

                    continue

                fetched += 1

                published = entry.get(
                    "published_parsed"
                )

                if published:

                    announcement_date = time.strftime(
                        "%Y-%m-%d",
                        published
                    )

                else:

                    announcement_date = None

                existing = connection.execute(
                    """
                    SELECT id
                    FROM scheme_updates
                    WHERE official_url = ?
                    """,
                    (link,)
                ).fetchone()

                if existing:

                    continue

                connection.execute(
                    """
                    INSERT INTO scheme_updates (
                        title,
                        department,
                        announcement_date,
                        status,
                        summary,
                        official_url,
                        verified
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        title,
                        "Press Information Bureau",
                        announcement_date,
                        "Needs Review",
                        summary,
                        link,
                        0
                    )
                )

                saved += 1

            connection.commit()

        return {
            "status": "success",
            "source": "Official PIB RSS",
            "total_rss_entries": len(feed.entries),
            "agriculture_announcements_found": fetched,
            "new_announcements_saved": saved,
            "verification_status": "Pending manual review"
        }

    except HTTPException:

        raise

    except httpx.RequestError:

        raise HTTPException(
            status_code=502,
            detail="Could not connect to PIB RSS feed."
        )

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Fetching failed: {error}"
        )


# =========================================
# 9. GET VERIFIED ANNOUNCEMENTS
# =========================================

@router.get("/")
def get_scheme_updates(
    status: Optional[str] = Query(default=None),
    limit: int = Query(default=50, ge=1, le=100)
):

    try:

        with sqlite3.connect(DB_PATH) as connection:

            connection.row_factory = sqlite3.Row

            query = """
                SELECT
                    id,
                    title,
                    title_kn,
                    department,
                    announcement_date,
                    status,
                    summary,
                    summary_kn,
                    official_url,
                    verified
                FROM scheme_updates
                WHERE verified = 1
            """

            parameters = []

            if status:

                query += " AND status = ?"

                parameters.append(status)

            query += """
                ORDER BY announcement_date DESC
                LIMIT ?
            """

            parameters.append(limit)

            rows = connection.execute(
                query,
                parameters
            ).fetchall()

            return {
                "status": "success",
                "count": len(rows),
                "updates": [
                    dict(row)
                    for row in rows
                ]
            }

    except sqlite3.Error as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


# =========================================
# 10. ADMIN VERIFICATION
# =========================================

@router.put("/verify/{announcement_id}")
def verify_announcement(
    announcement_id: int,
    approved: bool = Query(...),
    scheme_status: Optional[str] = Query(default=None),
    admin_key: str = Header(alias="X-Admin-Key")
):

    check_admin_key(admin_key)

    if approved:

        if scheme_status not in ALLOWED_SCHEME_STATUSES:

            raise HTTPException(
                status_code=400,
                detail=(
                    "Choose a valid scheme status: "
                    + ", ".join(ALLOWED_SCHEME_STATUSES)
                )
            )

    else:

        scheme_status = "Needs Review"

    try:

        with sqlite3.connect(DB_PATH) as connection:

            cursor = connection.execute(
                """
                UPDATE scheme_updates
                SET verified = ?, status = ?
                WHERE id = ?
                """,
                (
                    1 if approved else 0,
                    scheme_status,
                    announcement_id
                )
            )

            connection.commit()

            if cursor.rowcount == 0:

                raise HTTPException(
                    status_code=404,
                    detail="Announcement not found."
                )

        return {
            "status": "success",
            "announcement_id": announcement_id,
            "verified": approved,
            "scheme_status": scheme_status,
            "message": (
                "Announcement approved."
                if approved
                else "Announcement rejected or hidden."
            )
        }

    except sqlite3.Error as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


# =========================================
# 11. HEALTH CHECK
# =========================================

@router.get("/health")
def scheme_updates_health():

    return {
        "status": "running",
        "message": "Government Scheme Updates API is working",
        "database": "Connected"
    }
