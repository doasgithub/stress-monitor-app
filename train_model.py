import numpy as np
import pickle
from sklearn.ensemble import RandomForestClassifier

def train_and_save_model():
    # Set random seed for reproducibility
    np.random.seed(42)

    # 1. Generate Synthetic Dataset (100 samples each)

    # Relaxed Dataset
    # HR ~ normal(72,5), GSR ~ normal(2,0.5), Temp ~ normal(36.6,0.2)
    relaxed_hr = np.random.normal(72, 5, 100)
    relaxed_gsr = np.random.normal(2, 0.5, 100)
    relaxed_temp = np.random.normal(36.6, 0.2, 100)
    relaxed_features = np.column_stack((relaxed_hr, relaxed_gsr, relaxed_temp))
    # Label for Relaxed is 0
    relaxed_labels = np.zeros(100)

    # Stressed Dataset
    # HR ~ normal(100,10), GSR ~ normal(5,1), Temp ~ normal(37.2,0.3)
    stressed_hr = np.random.normal(100, 10, 100)
    stressed_gsr = np.random.normal(5, 1, 100)
    stressed_temp = np.random.normal(37.2, 0.3, 100)
    stressed_features = np.column_stack((stressed_hr, stressed_gsr, stressed_temp))
    # Label for Stressed is 1
    stressed_labels = np.ones(100)

    # Combine datasets
    X = np.vstack((relaxed_features, stressed_features))
    y = np.concatenate((relaxed_labels, stressed_labels))

    # 2. Train RandomForestClassifier
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X, y)

    # 3. Save model as model.pkl in api/ directory
    with open('api/model.pkl', 'wb') as f:
        pickle.dump(clf, f)

    print("Model trained and saved as api/model.pkl")

if __name__ == "__main__":
    train_and_save_model()
