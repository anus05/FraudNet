from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.transaction import Transaction
from app.schemas.transaction_schema import TransactionCreate
from app.services.fraud_service import predict_fraud
from app.dependencies.auth_dependency import get_current_user
from fastapi import HTTPException

router = APIRouter(
    prefix="/transactions",
    tags=["Transactions"]
)


@router.post("/")
def create_transaction(
    transaction: TransactionCreate,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    prediction, risk_score = predict_fraud(
        transaction.amount,
        transaction.location
    )

    reasons = []

    if transaction.amount > 50000:
        reasons.append("High Amount")

    if transaction.location in ["Unknown", "International"]:
        reasons.append("Suspicious Location")

    new_transaction = Transaction(
        user_email=current_user,
        amount=transaction.amount,
        merchant=transaction.merchant,
        location=transaction.location,
        status="Fraud" if prediction else "Safe"
    )

    db.add(new_transaction)
    db.commit()
    db.refresh(new_transaction)

    return {
        "message": "Transaction Created Successfully",
        "transaction_id": new_transaction.id,
        "status": new_transaction.status,
        "risk_score": risk_score,
        "reason": reasons
    }


@router.get("/")
def get_transactions(
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    transactions = (
        db.query(Transaction)
        .filter(Transaction.user_email == current_user)
        .order_by(Transaction.id.desc())
        .all()
    )

    return transactions
@router.delete("/{transaction_id}")
def delete_transaction(
    transaction_id: int,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    transaction = (
    db.query(Transaction)
    .filter(
        Transaction.id == transaction_id,
        Transaction.user_email == current_user
    )
    .first()
)
    if not transaction:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    db.delete(transaction)
    db.commit()

    return {
        "message": "Transaction Deleted Successfully"
    }