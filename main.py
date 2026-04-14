import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

from src.preprocessing import load_and_preprocess
from src.isolation_forest import run_isolation_forest
from src.oneclass_svm import run_oneclass_svm
from src.visualization import plot_stock_anomalies

# -----------------------------
# Create Required Folders
# -----------------------------
os.makedirs("data/processed", exist_ok=True)
os.makedirs("outputs/results", exist_ok=True)
os.makedirs("outputs/plots", exist_ok=True)

data_folder = "data/sample"

results = []

for file in os.listdir(data_folder):

    if file.endswith(".txt"):

        file_path = os.path.join(data_folder, file)

        print(f"\nProcessing {file}...")

        df, X_scaled = load_and_preprocess(file_path)

        # Skip bad files safely
        if df is None or X_scaled is None:
            print(f"Skipping {file} (insufficient clean data).")
            continue

        if len(X_scaled) < 20:
            print(f"Skipping {file} (too few samples).")
            continue

        try:
            iso_preds = run_isolation_forest(X_scaled)
            svm_preds = run_oneclass_svm(X_scaled)
        except:
            print(f"Skipping {file} (model error).")
            continue

        stock_name = file.replace(".txt", "")
        plot_stock_anomalies(df, iso_preds, f"{stock_name}_IF")
        plot_stock_anomalies(df, svm_preds, f"{stock_name}_SVM")

        # Save processed data
        processed_path = os.path.join("data/processed", file)
        df.to_csv(processed_path, index=False)

        total = len(iso_preds)

        iso_count = np.sum(iso_preds == -1)
        svm_count = np.sum(svm_preds == -1)

        overlap = np.sum((iso_preds == -1) & (svm_preds == -1))

        results.append({
            "Stock": file,
            "Total Points": total,
            "Isolation Forest %": round((iso_count/total)*100,2),
            "One-Class SVM %": round((svm_count/total)*100,2),
            "Overlap Count": overlap
        })

summary_df = pd.DataFrame(results)

print("\n===== FINAL COMPARISON ACROSS ALL STOCKS =====\n")
print(summary_df)

# Save summary CSV to outputs folder
summary_csv_path = "outputs/results/anomaly_summary.csv"
summary_df.to_csv(summary_csv_path, index=False)

# Ranking
if not summary_df.empty:

    ranked_df = summary_df.sort_values(
        by="Isolation Forest %",
        ascending=False
    )

    print("\n===== STOCK RANKING (Based on Isolation Forest %) =====\n")
    print(ranked_df[["Stock","Isolation Forest %"]])

    # Bar chart comparison
    plt.figure(figsize=(12,6))

    ranked_df.plot(
        x="Stock",
        y=["Isolation Forest %","One-Class SVM %"],
        kind="bar",
        ax=plt.gca()
    )

    plt.title("Anomaly Percentage Comparison Across Stocks")
    plt.ylabel("Anomaly Percentage")
    plt.xticks(rotation=60, fontsize=8)
    plt.grid(alpha=0.3)
    plt.tight_layout()

    # Save plot
    plot_path = "outputs/plots/anomaly_comparison.png"
    plt.savefig(plot_path)

    plt.show()

    print("\nResults saved to:")
    print(f"- {summary_csv_path}")
    print(f"- {plot_path}")

else:
    print("No valid stocks processed.")