import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import StatsCards from '../components/Dashboard/StatsCards';
import NeonCharts from '../components/Dashboard/NeonCharts';
import APTable from '../components/Dashboard/APTable';
import { mockAccessPoints, getStatusCounts, mockSignalData, mockVendorData } from '../mock';

const Dashboard = () => {
  const navigate = useNavigate();
  const [accessPoints, setAccessPoints] = useState(mockAccessPoints);
  const [stats, setStats] = useState(getStatusCounts());
  const [isScanning, setIsScanning] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate small changes in signal strength and anomaly scores
      setAccessPoints(prev => prev.map(ap => ({
        ...ap,
        signalStrength: ap.signalStrength + (Math.random() - 0.5) * 4,
        anomalyScore: Math.max(0, Math.min(1, ap.anomalyScore + (Math.random() - 0.5) * 0.1))
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Update stats when access points change
  useEffect(() => {
    setStats(getStatusCounts(accessPoints));
  }, [accessPoints]);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      // Could add new mock data here
    }, 3000);
  };

  const handleAPClick = (ap) => {
    // Navigate to analysis detail page with the specific network ID
    navigate(`/analysis/${ap.id}`);
  };

  // Prepare chart data
  const pieData = [
    { name: 'Safe', value: stats.safe },
    { name: 'Suspicious', value: stats.suspicious },
    { name: 'Rogue', value: stats.rogue }
  ].filter(item => item.value > 0);

  return (
    <motion.div
      className="p-6 min-h-screen"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #22C55E 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Scan Button */}
        <div className="flex justify-between items-center mb-8">
          <motion.h1 
            className="text-3xl font-bold text-white"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            style={{
              textShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
            }}
          >
            Wi-Fi Security Dashboard
          </motion.h1>
          
          <motion.button
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              isScanning 
                ? 'bg-blue-600/50 text-blue-200 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-lg'
            }`}
            style={{
              boxShadow: isScanning 
                ? '0 0 20px rgba(59, 130, 246, 0.3)' 
                : '0 4px 20px rgba(59, 130, 246, 0.4)',
              border: '1px solid rgba(59, 130, 246, 0.5)'
            }}
            whileHover={!isScanning ? { scale: 1.05 } : {}}
            whileTap={!isScanning ? { scale: 0.95 } : {}}
            onClick={handleScan}
            disabled={isScanning}
          >
            {isScanning ? (
              <motion.div
                className="flex items-center space-x-2"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <div className="w-4 h-4 border-2 border-blue-300 border-t-transparent rounded-full animate-spin" />
                <span>Scanning...</span>
              </motion.div>
            ) : (
              'Start Scan'
            )}
          </motion.button>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Charts */}
        <NeonCharts 
          pieData={pieData}
          lineData={mockSignalData}
          barData={mockVendorData}
        />

        {/* Access Points Table */}
        <APTable 
          accessPoints={accessPoints}
          onRowClick={handleAPClick}
        />
      </div>
    </motion.div>
  );
};

export default Dashboard;