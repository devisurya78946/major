import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Eye, Shield, AlertTriangle } from 'lucide-react';
import { mockAccessPoints } from '../mock';

const Analysis = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('anomalyScore');

  // Get networks from Dashboard scan results (same data)
  const scanResults = mockAccessPoints;

  // Filter and sort networks
  const filteredNetworks = scanResults
    .filter(ap => {
      const matchesSearch = ap.ssid.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ap.bssid.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ap.vendor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || ap.status.toLowerCase() === filterStatus;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'anomalyScore') return b.anomalyScore - a.anomalyScore;
      if (sortBy === 'signalStrength') return b.signalStrength - a.signalStrength;
      if (sortBy === 'ssid') return a.ssid.localeCompare(b.ssid);
      return 0;
    });

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'safe': return { color: '#22C55E', glow: '#4ADE80', bg: 'bg-green-500/20', border: 'border-green-500/30' };
      case 'suspicious': return { color: '#FACC15', glow: '#FDE047', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' };
      case 'rogue': return { color: '#EF4444', glow: '#F87171', bg: 'bg-red-500/20', border: 'border-red-500/30' };
      default: return { color: '#3B82F6', glow: '#60A5FA', bg: 'bg-blue-500/20', border: 'border-blue-500/30' };
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'safe': return Shield;
      case 'suspicious': return Eye;
      case 'rogue': return AlertTriangle;
      default: return Shield;
    }
  };

  const handleNetworkClick = (network) => {
    navigate(`/analysis/${network.id}`);
  };

  const getRiskLevel = (score) => {
    if (score < 0.3) return { level: 'Low', color: '#22C55E' };
    if (score < 0.7) return { level: 'Medium', color: '#FACC15' };
    return { level: 'High', color: '#EF4444' };
  };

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
          className="absolute top-1/3 right-1/3 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-8">
          <motion.h1 
            className="text-3xl font-bold text-white mb-2"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            Network Analysis Center
          </motion.h1>
          <p className="text-blue-300">
            Detailed analysis of scanned networks from Dashboard results
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search networks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 transition-all duration-300"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-800/50 border border-blue-500/30 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50"
            >
              <option value="all">All Status</option>
              <option value="safe">Safe</option>
              <option value="suspicious">Suspicious</option>
              <option value="rogue">Rogue</option>
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-sm">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-800/50 border border-blue-500/30 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50"
            >
              <option value="anomalyScore">Risk Score</option>
              <option value="signalStrength">Signal Strength</option>
              <option value="ssid">Network Name</option>
            </select>
          </div>
        </div>

        {/* Network Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNetworks.map((network, index) => {
            const statusColors = getStatusColor(network.status);
            const StatusIcon = getStatusIcon(network.status);
            const riskLevel = getRiskLevel(network.anomalyScore);

            return (
              <motion.div
                key={network.id}
                className={`bg-slate-900/50 backdrop-blur-sm rounded-xl border cursor-pointer overflow-hidden ${statusColors.border}`}
                style={{
                  boxShadow: `0 8px 32px ${statusColors.color}25`
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: `0 12px 48px ${statusColors.color}40`
                }}
                onClick={() => handleNetworkClick(network)}
              >
                {/* Header */}
                <div className={`p-4 ${statusColors.bg} border-b ${statusColors.border}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <StatusIcon 
                        className="w-5 h-5" 
                        style={{ 
                          color: statusColors.color,
                          filter: `drop-shadow(0 0 6px ${statusColors.glow})`
                        }} 
                      />
                      <span 
                        className="font-semibold"
                        style={{ 
                          color: statusColors.color,
                          textShadow: `0 0 8px ${statusColors.glow}60`
                        }}
                      >
                        {network.status}
                      </span>
                    </div>
                    <div 
                      className="text-sm font-bold"
                      style={{ color: riskLevel.color }}
                    >
                      {riskLevel.level} Risk
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-1">{network.ssid}</h3>
                  <p className="text-sm text-gray-300 font-mono">{network.bssid}</p>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Vendor</div>
                      <div className="text-sm text-white font-medium">{network.vendor}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Encryption</div>
                      <div className="text-sm text-white font-medium">{network.encryption}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Signal</div>
                      <div className="text-sm text-white font-medium">{network.signalStrength} dBm</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Beacon Interval</div>
                      <div className="text-sm text-white font-medium">{network.beaconInterval}ms</div>
                    </div>
                  </div>

                  {/* Risk Score Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-400">Anomaly Score</span>
                      <span 
                        className="text-sm font-bold"
                        style={{ color: statusColors.color }}
                      >
                        {Math.round(network.anomalyScore * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: statusColors.color,
                          boxShadow: `0 0 8px ${statusColors.glow}`
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${network.anomalyScore * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </div>

                  {/* AI Results */}
                  <div className="bg-slate-800/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-2">AI Detection Results</div>
                    <div className="text-sm text-white">
                      <div>Probe Requests: <span className="font-medium">{network.probeRequests}</span></div>
                      <div>ML Classification: <span className="font-medium">KNN + Isolation Forest</span></div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-4 pb-4">
                  <motion.button
                    className="w-full flex items-center justify-center space-x-2 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-lg text-sm font-medium hover:bg-blue-600/30 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Detailed Analysis</span>
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredNetworks.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-gray-400 text-lg">No networks found</div>
            <div className="text-gray-500 text-sm mt-2">
              Try adjusting your search or filter criteria
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Analysis;