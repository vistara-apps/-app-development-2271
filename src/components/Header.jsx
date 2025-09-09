import React from 'react';
import { Activity, Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gradient">GasWise</h1>
          <p className="text-dark-text-secondary text-sm">Transact cheaper and smarter</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-dark-text-secondary">Live data</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-dark-text-secondary">
          <Activity className="w-4 h-4" />
          <span>Network status: Healthy</span>
        </div>
      </div>
    </header>
  );
};

export default Header;