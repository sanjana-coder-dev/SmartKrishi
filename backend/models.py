
from sqlalchemy import Column, Integer, String
from database import Base


class Farmer(Base):
    __tablename__ = "farmers"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    full_name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(150),
        unique=True,
        index=True,
        nullable=False
    )

    hashed_password = Column(
        String(255),
        nullable=False
    )

    district = Column(
        String(100),
        nullable=False
    )

    preferred_language = Column(
        String(10),
        default="en",
        nullable=False
    )

    @property
    def farmer_id(self):
        return f"SKF{self.id:04d}"
