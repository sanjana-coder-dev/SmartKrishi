
from getpass import getpass

from database import SessionLocal
from models import Farmer
from auth import verify_password

db = SessionLocal()

try:
    email = input("Enter registered email: ").strip().lower()
    password = getpass("Enter registered password: ")

    farmer = db.query(Farmer).filter(
        Farmer.email == email
    ).first()

    if farmer is None:
        print("RESULT: Farmer email not found in database.")
    else:
        print("RESULT: Farmer email found.")
        print("Farmer ID:", farmer.farmer_id)

        if verify_password(password, farmer.hashed_password):
            print("PASSWORD: Correct")
        else:
            print("PASSWORD: Does not match stored hash.")

finally:
    db.close()
