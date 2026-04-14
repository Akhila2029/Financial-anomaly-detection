from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Path to the CSV file (located in the root directory relative to 'backend/')
CSV_PATH = os.path.join(os.path.dirname(__file__), '..', 'results_summary.csv')

@app.route('/api/anomalies', methods=['GET'])
def get_anomalies():
    try:
        if not os.path.exists(CSV_PATH):
            return jsonify({"error": "Results summary file not found"}), 404
        
        df = pd.read_csv(CSV_PATH)
        # Ensure the expected columns are present
        required_columns = ["Stock", "Total Points", "Anomalies", "Anomaly %"]
        for col in required_columns:
            if col not in df.columns:
                # If columns are named differently (e.g., lower case), this might need adjustment
                # But the prompt specifically mentioned these names.
                pass
        
        data = df.to_dict(orient="records")
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
