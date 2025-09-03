import React from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, AlertTriangle, Eye, Download, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { mockAccessPoints, mockAnomalyData } from '../mock';

const AnalysisDetail = () => {
  const { networkId } = useParams();
  const navigate = useNavigate();
  
  // Find the specific network
  const selectedAP = mockAccessPoints.find(ap => ap.id.toString() === networkId);

  if (!selectedAP) {
    return (
      <div className="p-6 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Network Not Found</h2>
          <p className="text-gray-400 mb-4">The requested network could not be found.</p>
          <button
            onClick={() => navigate('/analysis')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
          >
            Back to Analysis
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'safe': return { color: '#22C55E', glow: '#4ADE80', bg: 'from-green-500/20 to-green-600/20' };
      case 'suspicious': return { color: '#FACC15', glow: '#FDE047', bg: 'from-yellow-500/20 to-yellow-600/20' };
      case 'rogue': return { color: '#EF4444', glow: '#F87171', bg: 'from-red-500/20 to-red-600/20' };
      default: return { color: '#3B82F6', glow: '#60A5FA', bg: 'from-blue-500/20 to-blue-600/20' };
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'safe': return Shield;
      case 'suspicious': return Eye;
      case 'rogue': return AlertTriangle;
      default: return Activity;
    }
  };

  const statusColors = getStatusColor(selectedAP.status);
  const StatusIcon = getStatusIcon(selectedAP.status);

  const riskLevel = selectedAP.anomalyScore * 100;
  const riskDescription = riskLevel < 30 ? 'Low Risk' : riskLevel < 70 ? 'Medium Risk' : 'High Risk';

  // Comparison data for bar chart (comparing this AP with others)
  const comparisonData = mockAccessPoints.map(ap => ({
    name: ap.ssid.length > 10 ? ap.ssid.substring(0, 10) + '...' : ap.ssid,
    anomalyScore: ap.anomalyScore * 100,
    isSelected: ap.id === selectedAP.id
  }));

  const handleExport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      network: selectedAP,
      analysis: {
        riskLevel: riskLevel,
        riskDescription: riskDescription,
        recommendation: selectedAP.status === 'Rogue' ? 'Block immediately' : 'Monitor closely',
        mlModel: 'KNN + Isolation Forest',
        confidence: '98.7%'
      },
      anomalyHistory: mockAnomalyData
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `detailed-analysis-${selectedAP.ssid}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          className="bg-slate-900/95 backdrop-blur-sm border border-blue-500/50 rounded-lg p-3 shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
          }}
        >
          {label && <p className="text-blue-300 font-medium mb-2">{label}</p>}
          {payload.map((entry, index) => (
            <p 
              key={index} 
              className="text-sm font-medium"
              style={{ 
                color: entry.color,
                textShadow: `0 0 8px ${entry.color}80`
              }}
            >
              {entry.name}: {entry.value}
              {entry.name === 'anomalyScore' ? '%' : ''}
            </p>
          ))}
        </motion.div>
      );
    }
    return null;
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
            background: `radial-gradient(circle, ${statusColors.color} 0%, transparent 70%)`,
            filter: 'blur(40px)'
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <motion.button
              className="p-2 rounded-lg bg-slate-800/50 border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/analysis')}
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h1 className="text-3xl font-bold text-white">Detailed Network Analysis</h1>
              <p className="text-blue-300">Comprehensive security assessment for {selectedAP.ssid}</p>
            </div>
          </div>
          
          <motion.button
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium transition-all duration-300"
            style={{
              boxShadow: '0 4px 20px rgba(59, 130, 246, 0.4)'
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 6px 30px rgba(59, 130, 246, 0.6)'
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExport}
          >
            <Download className="w-4 h-4" />
            <span>Export Detailed Report</span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Network Info */}
          <motion.div
            className={`xl:col-span-2 bg-gradient-to-br ${statusColors.bg} backdrop-blur-sm rounded-xl p-6 border border-opacity-30`}
            style={{
              borderColor: statusColors.color,
              boxShadow: `0 8px 32px rgba(${statusColors.color === '#22C55E' ? '34, 197, 94' : 
                          statusColors.color === '#FACC15' ? '250, 204, 21' : 
                          statusColors.color === '#EF4444' ? '239, 68, 68' : '59, 130, 246'}, 0.25)`
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div 
                  className="p-4 rounded-xl"
                  style={{
                    backgroundColor: `${statusColors.color}30`,
                    border: `2px solid ${statusColors.color}50`
                  }}
                >
                  <StatusIcon 
                    className="w-8 h-8" 
                    style={{ 
                      color: statusColors.color,
                      filter: `drop-shadow(0 0 8px ${statusColors.glow})`
                    }} 
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{selectedAP.ssid}</h2>
                  <p className="text-gray-300 font-mono text-sm">{selectedAP.bssid}</p>
                </div>
              </div>
              
              <motion.div
                className="text-right"
                animate={{ 
                  textShadow: [`0 0 10px ${statusColors.glow}60`, `0 0 20px ${statusColors.glow}80`, `0 0 10px ${statusColors.glow}60`]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div 
                  className="text-3xl font-bold mb-1"
                  style={{ color: statusColors.color }}
                >
                  {selectedAP.status.toUpperCase()}
                </div>
                <div className="text-sm text-gray-300">{riskDescription}</div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Vendor', value: selectedAP.vendor },
                { label: 'Encryption', value: selectedAP.encryption },
                { label: 'Signal Strength', value: `${selectedAP.signalStrength} dBm` },
                { label: 'Beacon Interval', value: `${selectedAP.beaconInterval} ms` }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  className="bg-slate-800/50 rounded-lg p-4 border border-slate-700"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                  <div className="text-lg font-semibold text-white">{item.value}</div>
                </motion.div>
              ))}
            </div>

            {/* Neon Bar Chart - Anomaly Score Comparison */}
            <div className="bg-slate-800/30 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold text-white mb-4">Anomaly Score Comparison</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748b" 
                    fontSize={10}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="anomalyScore" 
                    fill={(entry) => entry.isSelected ? statusColors.color : '#3B82F6'}
                    stroke={(entry) => entry.isSelected ? statusColors.glow : '#60A5FA'}
                    strokeWidth={2}
                    radius={[4, 4, 0, 0]}
                    filter="drop-shadow(0 0 8px rgba(60, 130, 246, 0.5))"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Neon Line Chart - Anomaly Timeline */}
            <div className="bg-slate-800/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Anomaly Score Timeline</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={mockAnomalyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke={statusColors.color}
                    strokeWidth={3}
                    dot={{ 
                      fill: statusColors.glow, 
                      strokeWidth: 2, 
                      r: 4,
                      filter: `drop-shadow(0 0 6px ${statusColors.glow})`
                    }}
                    filter={`drop-shadow(0 0 4px ${statusColors.color}50)`}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Risk Assessment Panel */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Risk Level Indicator */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30">
              <h3 className="text-lg font-semibold text-white mb-4 text-center">Risk Assessment</h3>
              
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    stroke="#1e293b"
                    strokeWidth="8"
                    fill="none"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="54"
                    stroke={statusColors.color}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (1 - riskLevel / 100)}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 54 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 54 * (1 - riskLevel / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{
                      filter: `drop-shadow(0 0 8px ${statusColors.glow})`
                    }}
                  />
                </svg>
                <div 
                  className="absolute inset-0 flex items-center justify-center text-2xl font-bold"
                  style={{ 
                    color: statusColors.color,
                    textShadow: `0 0 10px ${statusColors.glow}60`
                  }}
                >
                  {Math.round(riskLevel)}%
                </div>
              </div>
              
              <div className="text-center">
                <div 
                  className="text-lg font-semibold mb-2"
                  style={{ color: statusColors.color }}
                >
                  {riskDescription}
                </div>
                <div className="text-sm text-gray-400">
                  ML Confidence: 98.7%
                </div>
              </div>
            </div>

            {/* Detection Details */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Detection Details</h3>
              
              <div className="space-y-3">
                {[
                  { label: 'Probe Requests', value: selectedAP.probeRequests, normal: '< 50', status: selectedAP.probeRequests > 50 ? 'warning' : 'normal' },
                  { label: 'Beacon Interval', value: `${selectedAP.beaconInterval}ms`, normal: '100ms', status: selectedAP.beaconInterval !== 100 ? 'warning' : 'normal' },
                  { label: 'First Seen', value: new Date(selectedAP.firstSeen).toLocaleTimeString(), normal: '-', status: 'normal' },
                  { label: 'Last Activity', value: new Date(selectedAP.lastSeen).toLocaleTimeString(), normal: '-', status: 'normal' }
                ].map((item, index) => (
                  <div key={item.label} className="flex justify-between items-center py-2 border-b border-slate-700 last:border-b-0">
                    <div>
                      <div className="text-sm font-medium text-white">{item.label}</div>
                      <div className="text-xs text-gray-400">Normal: {item.normal}</div>
                    </div>
                    <div 
                      className={`text-sm font-semibold ${
                        item.status === 'warning' ? 'text-yellow-400' : 'text-green-400'
                      }`}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Model Info */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">AI Detection Model</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Algorithm:</span>
                  <span className="text-purple-300 font-medium">KNN + Isolation Forest</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Accuracy:</span>
                  <span className="text-green-300 font-medium">98.7%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Training Data:</span>
                  <span className="text-blue-300 font-medium">10,000+ Networks</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Updated:</span>
                  <span className="text-gray-300">2 hours ago</span>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Security Recommendations</h3>
              
              <div className="space-y-3 text-sm">
                {selectedAP.status === 'Rogue' ? (
                  <>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      <span className="text-red-300">Block this access point immediately</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      <span className="text-red-300">Investigate potential security breach</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                      <span className="text-yellow-300">Notify network administrators</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                      <span className="text-blue-300">Update security policies</span>
                    </div>
                  </>
                ) : selectedAP.status === 'Suspicious' ? (
                  <>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                      <span className="text-yellow-300">Continue monitoring this network</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                      <span className="text-yellow-300">Verify legitimate ownership</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                      <span className="text-blue-300">Consider adding to whitelist if verified</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                      <span className="text-green-300">Increase scan frequency in this area</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                      <span className="text-green-300">Network appears legitimate and secure</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                      <span className="text-green-300">Continue routine monitoring</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                      <span className="text-blue-300">Consider adding to trusted networks</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalysisDetail;