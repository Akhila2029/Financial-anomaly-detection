import React from 'react';

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="card flex items-center gap-5">
      <div className={`p-4 rounded-2xl ${color}`}>
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-text">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
