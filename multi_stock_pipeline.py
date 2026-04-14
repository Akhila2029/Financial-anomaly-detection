import os
import pandas as pd
import os
import pandas as pd
from src.feature_engineering import create_features
from src.models import scale_features, isolation_forest_model, one_class_svm_model

# Folder path
folder_path = "data/sample"

results = []

files = [f for f in os.listdir(folder_path) if f.endswith(".txt")]

for file in files:
    print("Processing:", file)

    file_path = os.path.join(folder_path, file)

    # ---- Load Data ----
    try:
        df = pd.read_csv(file_path)
        # Normalize columns to lowercase for feature_engineering
        df.columns = [c.lower() for c in df.columns]
    except Exception as e:
        print(f"Error loading {file}: {e}")
        continue

    # Skip empty or corrupted files
    if df is None or df.empty:
        print("Skipped (Empty/Corrupted):", file)
        continue

    # ---- Feature Engineering ----
    try:
        df = create_features(df)
    except Exception as e:
        print(f"Error in feature engineering for {file}: {e}")
        continue

    # Skip very small datasets
    if len(df) < 50:
        print("Skipped (Too Small):", file)
        continue

    feature_columns = ['return', 'volatility', 'close'] # Adjusted to match available features
    try:
        X_scaled = scale_features(df, feature_columns)
    except Exception as e:
        print(f"Error scaling features for {file}: {e}")
        continue

    # ---- Isolation Forest ----
    df['anomaly_if'] = isolation_forest_model(X_scaled)
    
    # ---- One-Class SVM ----
    df['anomaly_svm'] = one_class_svm_model(X_scaled)

    total_points = len(df)
    
    if_anomalies = len(df[df['anomaly_if'] == -1])
    if_percentage = (if_anomalies / total_points) * 100

    svm_anomalies = len(df[df['anomaly_svm'] == -1])
    svm_percentage = (svm_anomalies / total_points) * 100

    results.append({
        "Stock": file,
        "Total Points": total_points,
        "IF Anomalies": if_anomalies,
        "IF Anomaly %": round(if_percentage, 2),
        "SVM Anomalies": svm_anomalies,
        "SVM Anomaly %": round(svm_percentage, 2)
    })

# ---- Create Summary DataFrame ----
summary_df = pd.DataFrame(results)

if not summary_df.empty:
    summary_df = summary_df.sort_values(by="IF Anomaly %", ascending=False)

    os.makedirs("outputs", exist_ok=True)
    summary_df.to_csv("outputs/anomaly_summary.csv", index=False)
    # Also copy to root for the API (since app.py uses root by default in some states)
    summary_df.to_csv("results_summary.csv", index=False)

    print("\n✅ Processing Complete!")
    print(summary_df.head())

else:
    print("\n⚠ No valid stock data processed.")