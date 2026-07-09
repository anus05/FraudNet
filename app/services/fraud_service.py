import joblib
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))

model = joblib.load(os.path.join(BASE_DIR, "models", "fraud_model.pkl"))
encoder = joblib.load(os.path.join(BASE_DIR, "models", "label_encoder.pkl"))


def predict_fraud(amount: float, location: str):

    if location not in encoder.classes_:
        location = "Unknown"

    location_encoded = encoder.transform([location])[0]

    probability = model.predict_proba(
        [[amount, location_encoded]]
    )[0]

    fraud_probability = probability[1]

    prediction = fraud_probability > 0.5

    return prediction, round(fraud_probability * 100, 2)