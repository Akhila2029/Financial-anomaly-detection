import pandas as pd
import numpy as np

def create_comparison(iso, svm):

    data = {
        "Model": ["Isolation Forest", "One-Class SVM"],
        "Anomalies Detected": [
            np.sum(iso == -1),
            np.sum(svm == -1)
        ]
    }

    df = pd.DataFrame(data)
    return df