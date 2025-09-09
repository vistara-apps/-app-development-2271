import React from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';

const ChainSelector = ({ chains, selectedChain, onChainSelect }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Select Network</h2>
        <a 
          href={`https://etherscan.io/`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-purple-400 hover:text-purple-300 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-3 bg-dark-surface rounded-lg border border-gray-700 hover:border-purple-500 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full"
              style={{ backgroundColor: selectedChain.color }}
            />
            <div className="text-left">
              <div className="font-medium">{selectedChain.name}</div>
              <div className="text-sm text-dark-text-secondary">{selectedChain.symbol}</div>
            </div>
          </div>
          <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-dark-surface border border-gray-700 rounded-lg shadow-xl z-10 animate-fade-in">
            {chains.map((chain) => (
              <button
                key={chain.id}
                onClick={() => {
                  onChainSelect(chain);
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 p-3 hover:bg-gray-800 transition-colors first:rounded-t-lg last:rounded-b-lg"
              >
                <div 
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: chain.color }}
                />
                <div className="text-left">
                  <div className="font-medium">{chain.name}</div>
                  <div className="text-sm text-dark-text-secondary">{chain.symbol}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChainSelector;