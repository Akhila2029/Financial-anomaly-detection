import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const AnomalyTable = ({ data }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'ifPercent', direction: 'desc' });

  const columns = [
    { key: 'stock', label: 'Stock' },
    { key: 'totalPoints', label: 'Points' },
    { key: 'ifAnomalies', label: 'IF Cnt' },
    { key: 'ifPercent', label: 'IF %' },
    { key: 'svmAnomalies', label: 'SVM Cnt' },
    { key: 'svmPercent', label: 'SVM %' }
  ];

  const sortedData = [...data].sort((a, b) => {
    let aVal = a[sortConfig.key];
    let bVal = b[sortConfig.key];
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return null;
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
  };

  const top5Threshold = [...data]
    .sort((a, b) => b.ifPercent - a.ifPercent)
    .slice(0, 5)
    .pop()?.ifPercent || 0;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-50/50">
          <tr>
            {columns.map((col) => (
              <th 
                key={col.key}
                className={`px-4 py-4 text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors ${col.key.startsWith('if') ? 'text-blue-600' : col.key.startsWith('svm') ? 'text-orange-600' : 'text-gray-500'}`}
                onClick={() => requestSort(col.key)}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  <SortIcon column={col.key} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sortedData.map((row, idx) => {
            const isTop5 = row.ifPercent >= top5Threshold && row.ifPercent > 0;
            
            return (
              <tr key={idx} className="hover:bg-gray-50/50 transition-colors text-sm">
                <td className="px-4 py-4 font-medium text-text">
                  <div className="flex items-center gap-1">
                    {row.stock}
                    {isTop5 && (
                      <span className="bg-blue-100 text-blue-600 text-[8px] px-1 py-0.5 rounded font-bold uppercase">Top IF</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-4 text-gray-500">{row.totalPoints}</td>
                <td className="px-4 py-4 text-blue-600 font-medium">{row.ifAnomalies}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: `${row.ifPercent * 5}%` }} />
                    </div>
                    <span>{row.ifPercent.toFixed(1)}%</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-orange-600 font-medium">{row.svmAnomalies}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500" style={{ width: `${row.svmPercent * 5}%` }} />
                    </div>
                    <span>{row.svmPercent.toFixed(1)}%</span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AnomalyTable;
