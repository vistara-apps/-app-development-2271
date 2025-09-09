import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, Lock } from 'lucide-react';

const HistoricalChart = ({ data, selectedChain, isPremium }) => {
  const [timeRange, setTimeRange] = useState('24h');
  
  const timeRanges = [
    { value: '24h', label: '24H' },
    { value: '7d', label: '7D', premium: true },
    { value: '30d', label: '30D', premium: true },
  ];

  const formatXAxis = (tickItem) => {
    const date = new Date(tickItem);
    return timeRange === '24h' 
      ? date.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
      : date.toLocaleDateString('en', { month: 'short', day: 'numeric' });
  };

  const formatTooltip = (value, name) => {
    if (name === 'low') return [`${value} gwei`, 'Low'];
    if (name === 'average') return [`${value} gwei`, 'Average'];
    if (name === 'high') return [`${value} gwei`, 'High'];
    return [value, name];
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-surface border border-gray-700 rounded-lg p-3 shadow-xl">
          <p className="text-sm text-dark-text-secondary mb-2">
            {new Date(label).toLocaleString()}
          </p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm font-medium">
              {formatTooltip(entry.value, entry.dataKey)[1]}: {formatTooltip(entry.value, entry.dataKey)[0]}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-400" />
          <h2 className="text-xl font-bold">Gas Price Trends</h2>
        </div>
        
        <div className="flex items-center gap-2">
          {timeRanges.map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              disabled={range.premium && !isPremium}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                timeRange === range.value
                  ? 'bg-purple-500 text-white'
                  : range.premium && !isPremium
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-dark-surface text-dark-text-secondary hover:bg-gray-700 hover:text-white'
              }`}
            >
              {range.premium && !isPremium && <Lock className="w-3 h-3 inline mr-1" />}
              {range.label}
            </button>
          ))}
        </div>
      </div>
      
      {!isPremium && timeRange !== '24h' ? (
        <div className="flex items-center justify-center h-64 bg-dark-surface rounded-lg">
          <div className="text-center">
            <Lock className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Premium Feature</h3>
            <p className="text-dark-text-secondary">Unlock extended historical data with premium</p>
          </div>
        </div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="time" 
                tickFormatter={formatXAxis}
                stroke="#9CA3AF"
                fontSize={12}
              />
              <YAxis 
                stroke="#9CA3AF"
                fontSize={12}
                label={{ value: 'Gas Price (gwei)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="low" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={false}
                name="Low"
              />
              <Line 
                type="monotone" 
                dataKey="average" 
                stroke="#F59E0B" 
                strokeWidth={2}
                dot={false}
                name="Average"
              />
              <Line 
                type="monotone" 
                dataKey="high" 
                stroke="#EF4444" 
                strokeWidth={2}
                dot={false}
                name="High"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      
      <div className="mt-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-dark-text-secondary">Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <span className="text-dark-text-secondary">Average</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-dark-text-secondary">High</span>
        </div>
      </div>
    </div>
  );
};

export default HistoricalChart;