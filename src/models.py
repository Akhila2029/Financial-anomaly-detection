from sklearn.ensemble import IsolationForest
from sklearn.svm import OneClassSVM
from sklearn.preprocessing import StandardScaler

def scale_features(df, feature_columns):
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(df[feature_columns])
    return X_scaled

def isolation_forest_model(X_scaled, contamination=0.02):
    model = IsolationForest(contamination=contamination, random_state=42)
    predictions = model.fit_predict(X_scaled)
    return predictions

def one_class_svm_model(X_scaled, nu=0.02):
    model = OneClassSVM(kernel='rbf', gamma='scale', nu=nu)
    predictions = model.fit_predict(X_scaled)
    return predictions