# 📊 Financial Anomaly Detection System

## 📌 Overview

This project focuses on detecting anomalies in financial time series data using unsupervised machine learning techniques. It analyzes stock price and volume data to identify unusual patterns that may indicate market irregularities, fraud, or abnormal trading behavior.

The system integrates a complete pipeline including data preprocessing, anomaly detection, and optional API-based interaction.

---

## 🚀 Features

* Detects anomalies in stock market data
* Implements **Isolation Forest** and **Autoencoder models**
* End-to-end pipeline for preprocessing and model training
* Backend API for model interaction
* Supports multi-stock analysis
* Visualizes anomaly trends in time-series data

---

## 🛠️ Tech Stack

* **Language:** Python
* **ML Libraries:** Scikit-learn, TensorFlow/Keras
* **Data Processing:** Pandas, NumPy
* **Visualization:** Matplotlib
* **Backend:** Flask (or FastAPI if used)
* **Tools:** VS Code, Git, GitHub

---

## 📂 Project Structure

```
FINANCIAL_ANOMALY_PROJECT/
 ├── backend/
 │    └── app.py                # API for serving predictions
 ├── frontend/                  # (Optional UI components)
 ├── src/
 │    ├── preprocessing.py      # Data cleaning & feature engineering
 │    ├── model.py              # ML models (Isolation Forest, Autoencoder)
 │    ├── pipeline.py           # Main pipeline execution
 ├── sample_data/
 │    └── sample.csv            # Small sample dataset
 ├── requirements.txt
 ├── README.md
 ├── .gitignore
```

---

## 📊 Dataset

* Stock Price & Volume Data (Kaggle)
* Includes historical stock prices, trading volumes, and timestamps

> ⚠️ Dataset is not included due to size limitations.
> You can use any financial time-series dataset or download from Kaggle.

---

## ⚙️ How to Run

### 1️⃣ Clone the Repository

```
git clone https://github.com/yourusername/financial-anomaly-detection.git
cd financial-anomaly-detection
```

### 2️⃣ Install Dependencies

```
pip install -r requirements.txt
```

### 3️⃣ Run ML Pipeline

```
python src/pipeline.py
```

### 4️⃣ Run Backend API (Optional)

```
python backend/app.py
```

---

## 📈 Results

* Successfully detected anomalies in stock price trends
* Isolation Forest efficiently identified outliers in high-dimensional data
* Autoencoder captured reconstruction errors for anomaly detection
* Clear visualization of abnormal spikes and deviations in time-series

---

## 📸 Output

* Time-series plots highlighting anomalies
* Model-based anomaly scores
* Detection of unusual spikes in stock trends

---

## 💡 Future Improvements

* Real-time anomaly detection using live stock data
* Deploy as a web app using Streamlit
* Add more advanced deep learning models
* Integrate financial indicators (RSI, MACD, etc.)

---

## 👩‍💻 Author

**Akhila Krishnan**

* LinkedIn: https://www.linkedin.com/in/akhila-krishnan-a70030304
* GitHub: https://github.com/akhilakrishnan

---

⭐ If you found this project useful, consider giving it a star!
