from sklearn.ensemble import IsolationForest

def run_isolation_forest(X):
    model = IsolationForest(contamination=0.02, random_state=42)
    predictions = model.fit_predict(X)
    return predictions