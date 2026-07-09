from fastapi import FastAPI, Depends

from app.database.database import engine
from app.models.user import User
from app.models.transaction import Transaction

from app.api.auth import router as auth_router
from app.api.transaction import router as transaction_router
from app.dependencies.auth_dependency import get_current_user
from app.api.dashboard import router as dashboard_router


# Create FastAPI application
app = FastAPI(title="FraudNet Backend")

# Create database tables
User.metadata.create_all(bind=engine)
Transaction.metadata.create_all(bind=engine)

# Register routers
app.include_router(auth_router)
app.include_router(transaction_router)
app.include_router(dashboard_router)


@app.get("/")
def home():
    return {
        "message": "FraudNet Backend Connected Successfully"
    }


@app.get("/profile")
def profile(current_user: str = Depends(get_current_user)):
    return {
        "message": "Welcome",
        "email": current_user
    }