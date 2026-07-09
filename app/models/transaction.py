from sqlalchemy import Column, Integer, Float, String, DateTime
from datetime import datetime

from app.database.database import Base


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)

    user_email = Column(String)

    amount = Column(Float)

    merchant = Column(String)

    location = Column(String)

    status = Column(String, default="Pending")

    created_at = Column(DateTime, default=datetime.utcnow)