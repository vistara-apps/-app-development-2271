import React, { useState } from 'react';
import { Bell, BellOff, Target } from 'lucide-react';

const AlertConfig = ({ selectedChain, currentGasPrice }) => {
  const [alertEnabled, setAlertEnabled] = useState(false);
  const [alertThreshold, setAlertThreshold] = useState(20);
  const [alertType, setAlertType] = useState('below');

  const handleSaveAlert = () => {
    if (alertEnabled) {
      // Save alert configuration
      console.log('Alert saved:', {
        chain: selectedChain.name,
        threshold: alertThreshold,
        type: alertType,
      });
    }
  };

  const isAlertTriggered = currentGasPrice && (
    (alertType === 'below' && currentGasPrice <= alertThreshold) ||
    (alertType === 'above' && currentGasPrice >= alertThreshold)
  );

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        {alertEnabled ? (
          <Bell className="w-5 h-5 text-purple-400" />
        ) : (
          <BellOff className="w-5 h-5 text-gray-500" />
        )}
        <h3 className="text-lg font-semibold">Price Alerts</h3>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Enable Alerts</span>
          <button
            onClick={() => setAlertEnabled(!alertEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              alertEnabled ? 'bg-purple-500' : 'bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                alertEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        
        {alertEnabled && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">Alert Condition</label>
              <select
                value={alertType}
                onChange={(e) => setAlertType(e.target.value)}
                className="w-full bg-dark-surface border border-gray-700 rounded-lg px-3 py-2 text-sm"
              >
                <option value="below">Gas price drops below</option>
                <option value="above">Gas price goes above</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">
                Threshold ({alertThreshold} gwei)
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={alertThreshold}
                onChange={(e) => setAlertThreshold(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-dark-text-secondary mt-1">
                <span>1 gwei</span>
                <span>100 gwei</span>
              </div>
            </div>
            
            <button
              onClick={handleSaveAlert}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Save Alert
            </button>
            
            {isAlertTriggered && (
              <div className="flex items-center gap-2 p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
                <Target className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-400">Alert triggered! Current price is {currentGasPrice} gwei</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AlertConfig;