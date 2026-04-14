import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const AnomalyChart = ({ data }) => {
  return (
    <div className="h-[450px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis 
            dataKey="stock" 
            angle={-45} 
            textAnchor="end" 
            interval={0} 
            height={100}
            stroke="#9ca3af"
            fontSize={10}
          />
          <YAxis 
            stroke="#9ca3af" 
            fontSize={12}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            formatter={(value) => [`${value.toFixed(2)}%`, '']}
          />
          <Legend verticalAlign="top" height={36}/>
          <Bar dataKey="ifPercent" name="Isolation Forest" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="svmPercent" name="One-Class SVM" fill="#f59e0b" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AnomalyChart;
