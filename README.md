# Fraud Detection Backend

This backend uses FastAPI and follows the structure below:

- app/api
- app/models
- app/schemas
- app/services
- app/database
- app/utils

## Run locally

```bash
cd Backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Health check

Open http://localhost:8000/health
