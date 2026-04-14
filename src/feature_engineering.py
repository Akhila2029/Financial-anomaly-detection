import pandas as pd

def create_features(df):

    df['return'] = df['close'].pct_change()
    df['volatility'] = df['return'].rolling(window=10).std()
    df['price_change'] = df['close'] - df['open']

    df = df.dropna()

    return df