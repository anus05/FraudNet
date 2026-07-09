import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
df = pd.read_csv("training/creditcard.csv")

print(df.head())

print(df.shape)
X = df.drop("Class", axis=1)

y = df["Class"]
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(
    X_train,
    y_train
)
prediction = model.predict(X_test)

print(
    accuracy_score(
        y_test,
        prediction
    )
)
joblib.dump(
    model,
    "models/real_fraud_model.pkl"
)