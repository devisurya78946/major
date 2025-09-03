import React from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Eye, Wifi, Signal } from 'lucide-react';

const APTable = ({ accessPoints, onRowClick }) => {
  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'safe': return Shield;
      case 'suspicious': return Eye;
      case 'rogue': return AlertTriangle;
      default: return Wifi;
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'safe': return { color: '#22C55E', glow: '#4ADE80' };
      case 'suspicious': return { color: '#FACC15', glow: '#FDE047' };
      case 'rogue': return { color: '#EF4444', glow: '#F87171' };
      default: return { color: '#3B82F6', glow: '#60A5FA' };
    }
  };

  const getSignalBars = (strength) => {
    const level = Math.abs(strength);
    if (level <= 50) return 4;
    if (level <= 60) return 3;
    if (level <= 70) return 2;
    return 1;
  };

  const SignalStrengthIndicator = ({ strength }) => {
    const bars = getSignalBars(strength);
    const signalColor = bars >= 3 ? '#22C55E' : bars >= 2 ? '#FACC15' : '#EF4444';
    
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={`w-1 h-${bar * 2} rounded-sm transition-all duration-300 ${
              bar <= bars ? 'opacity-100' : 'opacity-30'
            }`}
            style={{
              backgroundColor: bar <= bars ? signalColor : '#374151',
              boxShadow: bar <= bars ? `0 0 4px ${signalColor}` : 'none',
              height: `${bar * 4 + 4}px`
            }}
          />
        ))}
        <span className="text-xs text-gray-400 ml-2">{strength} dBm</span>
      </div>
    );
  };

  return (
    <motion.div
      className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-blue-500/30 overflow-hidden"
      style={{
        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2)'
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="p-6 border-b border-blue-500/20">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">
            Detected Access Points
          </h3>
          <motion.div
            className="flex items-center space-x-2 text-blue-300"
            animate={{ opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-blue-400 rounded-full" />
            <span className="text-sm">Live Monitoring</span>
          </motion.div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left p-4 text-sm font-medium text-gray-300">Status</th>
              <th className="text-left p-4 text-sm font-medium text-gray-300">SSID</th>
              <th className="text-left p-4 text-sm font-medium text-gray-300">BSSID</th>
              <th className="text-left p-4 text-sm font-medium text-gray-300">Vendor</th>
              <th className="text-left p-4 text-sm font-medium text-gray-300">Signal</th>
              <th className="text-left p-4 text-sm font-medium text-gray-300">Encryption</th>
              <th className="text-left p-4 text-sm font-medium text-gray-300">Risk Score</th>
            </tr>
          </thead>
          <tbody>
            {accessPoints.map((ap, index) => {
              const StatusIcon = getStatusIcon(ap.status);
              const statusColors = getStatusColor(ap.status);
              
              return (
                <motion.tr
                  key={ap.id}
                  className="border-b border-slate-800/50 hover:bg-slate-800/30 cursor-pointer transition-all duration-300"
                  style={{
                    borderColor: `${statusColors.color}20`
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{
                    backgroundColor: `${statusColors.color}10`,
                    boxShadow: `inset 0 0 20px ${statusColors.color}20`,
                    scale: 1.01
                  }}
                  onClick={() => onRowClick(ap)}
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="p-2 rounded-lg border"
                        style={{
                          backgroundColor: `${statusColors.color}20`,
                          borderColor: `${statusColors.color}40`
                        }}
                      >
                        <StatusIcon 
                          className="w-4 h-4" 
                          style={{ 
                            color: statusColors.color,
                            filter: `drop-shadow(0 0 4px ${statusColors.glow})`
                          }} 
                        />
                      </div>
                      <span 
                        className="text-sm font-medium"
                        style={{ 
                          color: statusColors.color,
                          textShadow: `0 0 6px ${statusColors.glow}60`
                        }}
                      >
                        {ap.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-white">{ap.ssid}</div>
                  </td>
                  <td className="p-4">
                    <span className="text-gray-300 font-mono text-sm">{ap.bssid}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-gray-300">{ap.vendor}</span>
                  </td>
                  <td className="p-4">
                    <SignalStrengthIndicator strength={ap.signalStrength} />
                  </td>
                  <td className="p-4">
                    <span 
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        ap.encryption === 'Open' 
                          ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                          : ap.encryption === 'WPA3'
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                          : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                      }`}
                    >
                      {ap.encryption}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-slate-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            backgroundColor: statusColors.color,
                            boxShadow: `0 0 6px ${statusColors.glow}`
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${ap.anomalyScore * 100}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                      <span 
                        className="text-sm font-medium"
                        style={{ color: statusColors.color }}
                      >
                        {(ap.anomalyScore * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default APTable;