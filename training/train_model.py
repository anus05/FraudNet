import os
import pandas as pd

from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier

import joblib

# Load dataset
df = pd.read_csv("training/dataset.csv")

# Encode location
encoder = LabelEncoder()
df["location"] = encoder.fit_transform(df["location"])

# Features
X = df[["amount", "location"]]

# Target
y = df["is_fraud"]

# Train model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)
os.makedirs("models", exist_ok=True)

# Save model
joblib.dump(model, "models/fraud_model.pkl")
joblib.dump(encoder, "models/label_encoder.pkl")

print("Model Trained Successfully")
print("Model Saved Successfully")