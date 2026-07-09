from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.transaction import Transaction
from app.dependencies.auth_dependency import get_current_user

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)
@router.get("/stats")
def dashboard(
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    transactions = db.query(Transaction).filter(
        Transaction.user_email == current_user
    ).all()

    total_transactions = len(transactions)

    fraud_transactions = len([
        t for t in transactions
        if t.status == "Fraud"
    ])

    safe_transactions = len([
        t for t in transactions
        if t.status == "Safe"
    ])

    total_amount = sum(
        t.amount for t in transactions
    )

    return {
        "total_transactions": total_transactions,
        "fraud_transactions": fraud_transactions,
        "safe_transactions": safe_transactions,
        "total_amount": total_amount
    }