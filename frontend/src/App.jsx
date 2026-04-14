import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Search, TrendingUp, AlertCircle, BarChart3, Filter } from 'lucide-react';
import StatCard from './components/StatCard';
import AnomalyChart from './components/AnomalyChart';
import AnomalyTable from './components/AnomalyTable';

const API_URL = 'http://127.0.0.1:5000/api/anomalies';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showTop5, setShowTop5] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/anomalies")
      .then((res) => res.json())
      .then((data) => {
        console.log("RAW API DATA:", data);

        const cleanedData = data.map((item) => ({
          stock: (item["Stock"] || "").replace(".us.txt", ""),
          totalPoints: Number(item["Total Points"]) || 0,
          ifAnomalies: Number(item["IF Anomalies"]) || 0,
          ifPercent: Number(item["IF Anomaly %"]) || 0,
          svmAnomalies: Number(item["SVM Anomalies"]) || 0,
          svmPercent: Number(item["SVM Anomaly %"]) || 0
        }));

        console.log("CLEANED DATA:", cleanedData);
        setData(cleanedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message || 'Failed to fetch data');
        setLoading(false);
      });
  }, []);

  const stats = useMemo(() => {
    if (!data.length) return { totalStocks: 0, avgIFPercent: 0, avgSVMPercent: 0, ifAnomalies: 0, svmAnomalies: 0 };
    const totalStocks = data.length;
    
    const ifAnomalies = data.reduce((sum, item) => sum + item.ifAnomalies, 0);
    const svmAnomalies = data.reduce((sum, item) => sum + item.svmAnomalies, 0);
    const avgIFPercent = (data.reduce((sum, item) => sum + item.ifPercent, 0) / totalStocks).toFixed(2);
    const avgSVMPercent = (data.reduce((sum, item) => sum + item.svmPercent, 0) / totalStocks).toFixed(2);
    
    return { totalStocks, avgIFPercent, avgSVMPercent, ifAnomalies, svmAnomalies };
  }, [data]);

  const insights = useMemo(() => {
    if (!data.length) return null;
    const diff = stats.svmAnomalies - stats.ifAnomalies;
    const moreModel = diff > 0 ? "One-Class SVM" : "Isolation Forest";
    const percentDiff = Math.abs((diff / (stats.ifAnomalies || 1)) * 100).toFixed(1);
    
    return { moreModel, percentDiff, diff: Math.abs(diff) };
  }, [data, stats]);

  const filteredData = useMemo(() => {
    let result = data;

    if (searchTerm) {
      result = result.filter(item => 
        item.stock.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (showTop5) {
      result = [...result].sort((a, b) => b.ifPercent - a.ifPercent).slice(0, 5);
    }
    return result;
  }, [data, searchTerm, showTop5]);

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading comparative dashboard...</div>;
  if (error) return <div className="flex items-center justify-center min-h-screen text-red-500">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-text tracking-tight">Comparative Model Analysis</h1>
          <p className="text-gray-500 text-lg">Isolation Forest vs One-Class SVM Anomaly Detection</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search stocks..." 
              className="pl-10 pr-4 py-2 bg-white rounded-full border-none shadow-sm focus:ring-2 focus:ring-primary w-full md:w-64 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setShowTop5(!showTop5)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium ${showTop5 ? 'bg-primary text-white shadow-lg' : 'bg-white text-gray-600 shadow-sm'}`}
          >
            <Filter className="w-4 h-4" />
            Top 5 (IF)
          </button>
        </div>
      </header>

      {insights && (
        <div className="bg-blue-50 border-l-4 border-primary p-4 mb-8 rounded-r-lg shadow-sm">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-primary w-5 h-5" />
            <p className="text-primary font-medium">
              Comparison Insight: <span className="font-bold">{insights.moreModel}</span> detected <span className="font-bold">{insights.percentDiff}%</span> more anomalies ({insights.diff} points) compared to its counterpart across all processed stocks.
            </p>
          </div>
        </div>
      )}

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Stocks" value={stats.totalStocks} icon={<BarChart3 />} color="bg-gray-100 text-gray-600" />
        <StatCard title="Avg IF Anomaly %" value={`${stats.avgIFPercent}%`} icon={<TrendingUp />} color="bg-blue-100 text-blue-600" />
        <StatCard title="Avg SVM Anomaly %" value={`${stats.avgSVMPercent}%`} icon={<TrendingUp />} color="bg-orange-100 text-orange-600" />
      </section>

      <div className="grid grid-cols-1 gap-8">
        <div className="card">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="text-primary w-5 h-5" />
            Model Comparison: Anomaly Distribution
          </h2>
          <div className="flex items-center gap-6 mb-4 text-sm font-medium">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#3b82f6] rounded-full"></div> Isolation Forest</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#f59e0b] rounded-full"></div> One-Class SVM</div>
          </div>
          <AnomalyChart data={data} />
        </div>

        <div className="card overflow-hidden h-fit">
           <h2 className="text-xl font-bold p-6 border-b border-gray-100 flex items-center gap-2">
            <Filter className="text-primary w-5 h-5" />
            Stock Comparison Details
          </h2>
          <AnomalyTable data={filteredData} />
        </div>
      </div>
    </div>
  );
}

export default App;
