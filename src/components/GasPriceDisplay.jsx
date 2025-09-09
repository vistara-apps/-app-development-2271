import React from 'react';
import { TrendingUp, TrendingDown, Zap, Clock, DollarSign } from 'lucide-react';

const GasPriceCard = ({ title, price, subtitle, trend, icon: Icon, color }) => (
  <div className={`gradient-card rounded-lg p-4 ${color}`}>
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <Icon className="w-5 h-5" />
        <span className="font-medium text-sm">{title}</span>
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${
          trend > 0 ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'
        }`}>
          {trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
    <div className="text-2xl font-bold mb-1">{price}</div>
    <div className="text-sm text-dark-text-secondary">{subtitle}</div>
  </div>
);

const GasPriceDisplay = ({ gasData, selectedChain, loading }) => {
  if (loading || !gasData) {
    return (
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Gas Prices - {selectedChain.name}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="gradient-card rounded-lg p-4 animate-pulse">
              <div className="h-4 bg-gray-700 rounded mb-3"></div>
              <div className="h-8 bg-gray-700 rounded mb-2"></div>
              <div className="h-3 bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const ethPrice = 3200; // Mock ETH price
  const lowCostUSD = ((gasData.low * 21000 * gasData.baseFee) / 1e18 * ethPrice).toFixed(2);
  const avgCostUSD = ((gasData.average * 21000 * gasData.baseFee) / 1e18 * ethPrice).toFixed(2);
  const highCostUSD = ((gasData.high * 21000 * gasData.baseFee) / 1e18 * ethPrice).toFixed(2);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Gas Prices - {selectedChain.name}</h2>
        <div className="text-sm text-dark-text-secondary">
          Last updated: {new Date(gasData.timestamp).toLocaleTimeString()}
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <GasPriceCard
          title="Slow"
          price={`${gasData.low} gwei`}
          subtitle={`~$${lowCostUSD} • 5+ min`}
          trend={-2.5}
          icon={Clock}
          color="border-l-4 border-green-500"
        />
        <GasPriceCard
          title="Standard"
          price={`${gasData.average} gwei`}
          subtitle={`~$${avgCostUSD} • 2-3 min`}
          trend={1.2}
          icon={Zap}
          color="border-l-4 border-yellow-500"
        />
        <GasPriceCard
          title="Fast"
          price={`${gasData.high} gwei`}
          subtitle={`~$${highCostUSD} • <1 min`}
          trend={5.8}
          icon={TrendingUp}
          color="border-l-4 border-red-500"
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="bg-dark-surface rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-purple-400" />
            <span className="font-medium">Base Fee</span>
          </div>
          <div className="text-lg font-bold">{gasData.baseFee} gwei</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="font-medium">Priority Fee</span>
          </div>
          <div className="text-lg font-bold">{gasData.priorityFee} gwei</div>
        </div>
      </div>
    </div>
  );
};

export default GasPriceDisplay;