import pandas as pd
import matplotlib.pyplot as plt
from pathlib import Path


def plot_stock_anomalies(df, predictions, stock_name):
    """
    Plot stock prices with anomaly highlights and save as PNG.
    
    Parameters:
    -----------
    df : pd.DataFrame
        DataFrame with 'Date' and 'Close' columns
    predictions : array-like
        Model predictions where -1 = outlier, 1 = normal
    stock_name : str
        Stock ticker for filename and title (e.g., 'AAPL')
    
    Returns:
    --------
    None
        Saves plot to outputs/plots/{stock_name}_plot.png
    """
    Path("outputs/plots").mkdir(parents=True, exist_ok=True)
    
    plot_df = df.copy()
    plot_df['Prediction'] = predictions
    
    fig, ax = plt.subplots(figsize=(13, 6))
    
    ax.plot(plot_df['Date'], plot_df['Close'], linewidth=2, color='#1f77b4', 
            label='Stock Price', zorder=1)
    
    anomalies = plot_df[plot_df['Prediction'] == -1]
    if len(anomalies) > 0:
        ax.scatter(anomalies['Date'], anomalies['Close'], color='#d62728', 
                   s=120, label='Anomaly', zorder=2, edgecolors='darkred', linewidth=0.8)
    
    ax.set_xlabel('Date', fontsize=11, fontweight='bold')
    ax.set_ylabel('Close Price ($)', fontsize=11, fontweight='bold')
    ax.set_title(f'{stock_name} - Stock Price Anomaly Detection', 
                 fontsize=13, fontweight='bold', pad=20)
    
    ax.legend(fontsize=10, loc='best', framealpha=0.95)
    ax.grid(True, alpha=0.3, linestyle='--', linewidth=0.7)
    
    plt.xticks(rotation=45, ha='right', fontsize=9)
    plt.yticks(fontsize=9)
    plt.tight_layout()
    
    filename = f"outputs/plots/{stock_name}_plot.png"
    plt.savefig(filename, dpi=150, bbox_inches='tight')
    plt.close()


def plot_multiple_stocks(data_dict, output_dir="outputs/plots"):
    """
    Plot multiple stocks in a batch.
    
    Parameters:
    -----------
    data_dict : dict
        Dictionary with structure: {stock_name: {'df': df, 'predictions': predictions}}
    output_dir : str
        Directory to save plots
    
    Example:
    --------
    data_dict = {
        'AAPL': {'df': df_aapl, 'predictions': pred_aapl},
        'MSFT': {'df': df_msft, 'predictions': pred_msft}
    }
    plot_multiple_stocks(data_dict)
    """
    for stock_name, data in data_dict.items():
        plot_stock_anomalies(data['df'], data['predictions'], stock_name)
