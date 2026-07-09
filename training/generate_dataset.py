import random
import pandas as pd

locations = [
    "Kolkata",
    "Delhi",
    "Mumbai",
    "Bangalore",
    "Chennai",
    "Hyderabad",
    "Unknown",
    "International"
]

merchants = [
    "Amazon",
    "Flipkart",
    "Myntra",
    "Paytm",
    "PhonePe",
    "GooglePay",
    "Apple",
    "Netflix",
    "Steam",
    "Swiggy"
]

rows = []

for _ in range(10000):

    amount = random.randint(100, 100000)

    merchant = random.choice(merchants)

    location = random.choice(locations)

    fraud = 0

    if amount > 50000:
        fraud = 1

    if location in ["Unknown", "International"]:
        fraud = 1

    rows.append({
        "amount": amount,
        "merchant": merchant,
        "location": location,
        "is_fraud": fraud
    })

df = pd.DataFrame(rows)

df.to_csv(
    "training/big_dataset.csv",
    index=False
)

print("Dataset Created Successfully")
print(df.head())