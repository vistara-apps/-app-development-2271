import React from 'react';
import { Star, Zap, TrendingUp, Bell } from 'lucide-react';

const PremiumFeatures = ({ onUpgrade }) => {
  const features = [
    {
      icon: TrendingUp,
      title: 'Extended History',
      description: 'Access 7-day and 30-day gas price trends'
    },
    {
      icon: Bell,
      title: 'Advanced Alerts',
      description: 'Set multiple alerts across different chains'
    },
    {
      icon: Zap,
      title: 'Cross-Chain Compare',
      description: 'Compare gas prices across all EVM chains'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-5 h-5 text-yellow-400" />
        <h3 className="text-lg font-semibold">Premium Features</h3>
      </div>
      
      <div className="space-y-4 mb-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <feature.icon className="w-5 h-5 text-purple-400 mt-0.5" />
            <div>
              <div className="font-medium text-sm">{feature.title}</div>
              <div className="text-xs text-dark-text-secondary">{feature.description}</div>
            </div>
          </div>
        ))}
      </div>
      
      <button
        onClick={onUpgrade}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
      >
        Upgrade for $0.001
      </button>
      
      <p className="text-xs text-dark-text-secondary text-center mt-2">
        Pay with crypto • Instant activation
      </p>
    </div>
  );
};

export default PremiumFeatures;