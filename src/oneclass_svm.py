from sklearn.svm import OneClassSVM

def run_oneclass_svm(X):
    model = OneClassSVM(kernel='rbf', gamma='scale', nu=0.02)
    predictions = model.fit_predict(X)
    return predictions