import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler

def load_and_preprocess(filepath):
    try:
        df = pd.read_csv(filepath)
    except:
        return None, None

    # Basic safety check
    if df.empty or len(df) < 30:
        return None, None

    df['Date'] = pd.to_datetime(df['Date'])
    df.sort_values('Date', inplace=True)

    # Feature Engineering
    df['return'] = df['Close'].pct_change()
    df['vol_change'] = df['Volume'].pct_change()
    df['rolling_mean'] = df['Close'].rolling(7).mean()
    df['rolling_std'] = df['Close'].rolling(7).std()

    # Remove inf values
    df.replace([np.inf, -np.inf], np.nan, inplace=True)

    # Drop NaNs
    df.dropna(inplace=True)

    # If too small after cleaning
    if len(df) < 30:
        return None, None

    features = ['return', 'vol_change', 'rolling_mean', 'rolling_std']

    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(df[features])

    return df, X_scaled