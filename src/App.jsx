import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Header from './components/Header';
import ChainSelector from './components/ChainSelector';
import GasPriceDisplay from './components/GasPriceDisplay';
import HistoricalChart from './components/HistoricalChart';
import AlertConfig from './components/AlertConfig';
import PremiumFeatures from './components/PremiumFeatures';
import { usePaymentContext } from './hooks/usePaymentContext';

const SUPPORTED_CHAINS = [
  { id: 1, name: 'Ethereum', symbol: 'ETH', color: '#627EEA' },
  { id: 137, name: 'Polygon', symbol: 'MATIC', color: '#8247E5' },
  { id: 10, name: 'Optimism', symbol: 'OP', color: '#FF0420' },
  { id: 42161, name: 'Arbitrum', symbol: 'ARB', color: '#2D374B' },
  { id: 8453, name: 'Base', symbol: 'BASE', color: '#0052FF' },
];

function App() {
  const [selectedChain, setSelectedChain] = useState(SUPPORTED_CHAINS[0]);
  const [gasData, setGasData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  const { createSession } = usePaymentContext();

  useEffect(() => {
    fetchGasData();
    fetchHistoricalData();
  }, [selectedChain]);

  const fetchGasData = async () => {
    setLoading(true);
    try {
      // Simulate API call with realistic gas prices
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockGasData = {
        chainId: selectedChain.id,
        timestamp: Date.now(),
        low: Math.floor(Math.random() * 20) + 10,
        average: Math.floor(Math.random() * 30) + 25,
        high: Math.floor(Math.random() * 40) + 40,
        median: Math.floor(Math.random() * 25) + 20,
        baseFee: Math.floor(Math.random() * 15) + 8,
        priorityFee: Math.floor(Math.random() * 5) + 2,
      };
      
      setGasData(mockGasData);
    } catch (error) {
      console.error('Error fetching gas data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistoricalData = async () => {
    try {
      // Generate mock historical data for the last 24 hours
      const data = [];
      const now = Date.now();
      for (let i = 23; i >= 0; i--) {
        const timestamp = now - (i * 60 * 60 * 1000);
        data.push({
          time: timestamp,
          low: Math.floor(Math.random() * 20) + 10,
          average: Math.floor(Math.random() * 30) + 25,
          high: Math.floor(Math.random() * 40) + 40,
        });
      }
      setHistoricalData(data);
    } catch (error) {
      console.error('Error fetching historical data:', error);
    }
  };

  const handlePremiumUpgrade = async () => {
    try {
      await createSession();
      setIsPremium(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="min-h-screen text-white">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Header />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Chain Selector */}
            <ChainSelector
              chains={SUPPORTED_CHAINS}
              selectedChain={selectedChain}
              onChainSelect={setSelectedChain}
            />
            
            {/* Gas Price Display */}
            <GasPriceDisplay
              gasData={gasData}
              selectedChain={selectedChain}
              loading={loading}
            />
            
            {/* Historical Chart */}
            <HistoricalChart
              data={historicalData}
              selectedChain={selectedChain}
              isPremium={isPremium}
            />
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Alert Configuration */}
            <AlertConfig
              selectedChain={selectedChain}
              currentGasPrice={gasData?.average}
            />
            
            {/* Premium Features */}
            {!isPremium && (
              <PremiumFeatures onUpgrade={handlePremiumUpgrade} />
            )}
            
            {/* Wallet Connection */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Wallet</h3>
              <ConnectButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;