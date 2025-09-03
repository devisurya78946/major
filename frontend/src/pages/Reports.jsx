import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, Eye, Filter, Search, TrendingUp, FileText } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockReports } from '../mock';

const Reports = () => {
  const [reports] = useState(mockReports);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);

  // Historical trend data for rogue APs
  const historicalData = [
    { date: '2025-01-10', rogueAPs: 1 },
    { date: '2025-01-11', rogueAPs: 0 },
    { date: '2025-01-12', rogueAPs: 2 },
    { date: '2025-01-13', rogueAPs: 1 },
    { date: '2025-01-14', rogueAPs: 3 },
    { date: '2025-01-15', rogueAPs: 2 }
  ];

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.date.includes(searchTerm) || 
                         report.time.includes(searchTerm);
    const matchesFilter = filterStatus === 'all' || report.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return { color: '#22C55E', glow: '#4ADE80' };
      case 'pending': return { color: '#FACC15', glow: '#FDE047' };
      case 'failed': return { color: '#EF4444', glow: '#F87171' };
      default: return { color: '#3B82F6', glow: '#60A5FA' };
    }
  };

  const getRiskLevel = (rogueCount) => {
    if (rogueCount === 0) return { level: 'Low', color: '#22C55E' };
    if (rogueCount <= 2) return { level: 'Medium', color: '#FACC15' };
    return { level: 'High', color: '#EF4444' };
  };

  const handleViewReport = (report) => {
    setSelectedReport(report);
  };

  const handleDownloadReport = (report) => {
    const reportData = {
      ...report,
      generatedAt: new Date().toISOString(),
      summary: `Network scan completed with ${report.scannedCount} access points analyzed.`,
      details: {
        scanDuration: '45 seconds',
        coverage: '500m radius',
        methodology: 'KNN + Isolation Forest ML Detection',
        confidence: '98.7%'
      }
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `full-scan-report-${report.date}-${report.time.replace(':', '')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Custom tooltip for neon line chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          className="bg-slate-900/95 backdrop-blur-sm border border-red-500/50 rounded-lg p-3 shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)'
          }}
        >
          <p className="text-red-300 font-medium mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p 
              key={index} 
              className="text-sm font-medium"
              style={{ 
                color: entry.color,
                textShadow: `0 0 8px ${entry.color}80`
              }}
            >
              Rogue APs Detected: {entry.value}
            </p>
          ))}
        </motion.div>
      );
    }
    return null;
  };

  if (selectedReport) {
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
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <motion.button
                className="p-2 rounded-lg bg-slate-800/50 border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedReport(null)}
              >
                <FileText className="w-5 h-5" />
              </motion.button>
              <div>
                <h1 className="text-3xl font-bold text-white">Scan Report Details</h1>
                <p className="text-blue-300">Report from {selectedReport.date} at {selectedReport.time}</p>
              </div>
            </div>
            
            <motion.button
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-medium transition-all duration-300"
              style={{
                boxShadow: '0 4px 20px rgba(34, 197, 94, 0.4)'
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 6px 30px rgba(34, 197, 94, 0.6)'
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleDownloadReport(selectedReport)}
            >
              <Download className="w-4 h-4" />
              <span>Download Full Report</span>
            </motion.button>
          </div>

          {/* Report Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Report */}
            <div className="lg:col-span-2 space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Scanned', value: selectedReport.scannedCount, color: '#3B82F6' },
                  { label: 'Safe Networks', value: selectedReport.safeCount, color: '#22C55E' },
                  { label: 'Suspicious', value: selectedReport.suspiciousCount, color: '#FACC15' },
                  { label: 'Rogue APs', value: selectedReport.rogueCount, color: '#EF4444' }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="bg-slate-800/50 rounded-lg p-4 border border-slate-700"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                    <div 
                      className="text-2xl font-bold"
                      style={{ 
                        color: item.color,
                        textShadow: `0 0 10px ${item.color}60`
                      }}
                    >
                      {item.value}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Scan Details */}
              <motion.div
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-xl font-semibold text-white mb-4">Scan Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Scan Date:</span>
                      <span className="text-white font-medium">{selectedReport.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Scan Time:</span>
                      <span className="text-white font-medium">{selectedReport.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white font-medium">45 seconds</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Coverage:</span>
                      <span className="text-white font-medium">500m radius</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Status:</span>
                      <span 
                        className="font-medium"
                        style={{ color: getStatusColor(selectedReport.status).color }}
                      >
                        {selectedReport.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">ML Model:</span>
                      <span className="text-white font-medium">KNN + Isolation Forest</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Confidence:</span>
                      <span className="text-green-400 font-medium">98.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Risk Level:</span>
                      <span 
                        className="font-medium"
                        style={{ color: getRiskLevel(selectedReport.rogueCount).color }}
                      >
                        {getRiskLevel(selectedReport.rogueCount).level}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Findings */}
              <motion.div
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="text-xl font-semibold text-white mb-4">Key Findings</h3>
                
                <div className="space-y-3">
                  {selectedReport.rogueCount > 0 && (
                    <div className="flex items-start space-x-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      <div>
                        <div className="text-red-300 font-medium">Rogue Access Points Detected</div>
                        <div className="text-sm text-gray-400">
                          {selectedReport.rogueCount} rogue AP{selectedReport.rogueCount > 1 ? 's' : ''} identified with suspicious behavior patterns
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {selectedReport.suspiciousCount > 0 && (
                    <div className="flex items-start space-x-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                      <div>
                        <div className="text-yellow-300 font-medium">Suspicious Networks</div>
                        <div className="text-sm text-gray-400">
                          {selectedReport.suspiciousCount} network{selectedReport.suspiciousCount > 1 ? 's' : ''} require further monitoring
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-start space-x-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                    <div>
                      <div className="text-green-300 font-medium">Safe Networks</div>
                      <div className="text-sm text-gray-400">
                        {selectedReport.safeCount} network{selectedReport.safeCount > 1 ? 's' : ''} verified as legitimate and secure
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              {/* Risk Assessment */}
              <motion.div
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h3 className="text-lg font-semibold text-white mb-4">Risk Assessment</h3>
                
                <div className="text-center mb-4">
                  <div 
                    className="text-4xl font-bold mb-2"
                    style={{ 
                      color: getRiskLevel(selectedReport.rogueCount).color,
                      textShadow: `0 0 15px ${getRiskLevel(selectedReport.rogueCount).color}60`
                    }}
                  >
                    {getRiskLevel(selectedReport.rogueCount).level}
                  </div>
                  <div className="text-gray-400 text-sm">Risk Level</div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Security Score:</span>
                    <span className="text-white font-medium">
                      {Math.max(0, 100 - (selectedReport.rogueCount * 30) - (selectedReport.suspiciousCount * 15))}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Threat Level:</span>
                    <span 
                      className="font-medium"
                      style={{ color: getRiskLevel(selectedReport.rogueCount).color }}
                    >
                      {selectedReport.rogueCount > 2 ? 'Critical' : selectedReport.rogueCount > 0 ? 'Moderate' : 'Low'}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Recommendations */}
              <motion.div
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <h3 className="text-lg font-semibold text-white mb-4">Recommendations</h3>
                
                <div className="space-y-3 text-sm">
                  {selectedReport.rogueCount > 0 ? (
                    <>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                        <span className="text-red-300">Immediately block detected rogue APs</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                        <span className="text-yellow-300">Increase scan frequency in affected areas</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        <span className="text-blue-300">Review security policies</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                        <span className="text-green-300">Network environment appears secure</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        <span className="text-blue-300">Continue regular monitoring</span>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>

              {/* Export Options */}
              <motion.div
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-green-500/30"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="text-lg font-semibold text-white mb-4">Export Options</h3>
                
                <div className="space-y-3">
                  <button
                    onClick={() => handleDownloadReport(selectedReport)}
                    className="w-full flex items-center justify-center space-x-2 py-2 bg-green-600/20 border border-green-500/30 text-green-300 rounded-lg text-sm font-medium hover:bg-green-600/30 transition-all duration-300"
                  >
                    <Download className="w-4 h-4" />
                    <span>JSON Report</span>
                  </button>
                  
                  <button className="w-full flex items-center justify-center space-x-2 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-lg text-sm font-medium hover:bg-blue-600/30 transition-all duration-300">
                    <FileText className="w-4 h-4" />
                    <span>PDF Summary</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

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
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <h1 className="text-3xl font-bold text-white mb-2">Historical Scan Reports</h1>
            <p className="text-blue-300">Review past Wi-Fi security scans and trends</p>
          </motion.div>

          <motion.div
            className="flex items-center space-x-4"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="flex items-center space-x-2 bg-slate-800/50 rounded-lg p-2 border border-blue-500/30">
              <Search className="w-4 h-4 text-blue-400" />
              <input
                type="text"
                placeholder="Search by date..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent text-white placeholder-gray-400 outline-none text-sm w-40"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-800/50 border border-blue-500/30 rounded-lg px-3 py-2 text-white text-sm outline-none"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </motion.div>
        </div>

        {/* Neon Line Chart - Historical Trend */}
        <motion.div
          className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-red-500/30 mb-8"
          style={{
            boxShadow: '0 8px 32px rgba(239, 68, 68, 0.2)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="w-6 h-6 text-red-400" />
            <h3 className="text-xl font-semibold text-white">Rogue AP Detection Trend</h3>
          </div>
          
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="rogueAPs"
                stroke="#EF4444"
                strokeWidth={3}
                dot={{ 
                  fill: '#F87171', 
                  strokeWidth: 2, 
                  r: 4,
                  filter: 'drop-shadow(0 0 6px #F87171)'
                }}
                activeDot={{ 
                  r: 6, 
                  fill: '#EF4444',
                  stroke: '#F87171',
                  strokeWidth: 2,
                  filter: 'drop-shadow(0 0 10px #F87171)'
                }}
                filter="drop-shadow(0 0 4px #EF444450)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report, index) => {
            const statusColors = getStatusColor(report.status);
            const riskLevel = getRiskLevel(report.rogueCount);
            
            return (
              <motion.div
                key={report.id}
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-blue-500/30 overflow-hidden cursor-pointer"
                style={{
                  boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2)'
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 12px 48px rgba(59, 130, 246, 0.3)'
                }}
                onClick={() => handleViewReport(report)}
              >
                {/* Header */}
                <div className="p-6 border-b border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5 text-blue-400" />
                      <span className="text-white font-semibold">{report.date}</span>
                    </div>
                    <div 
                      className="px-2 py-1 rounded-full text-xs font-medium border"
                      style={{
                        color: statusColors.color,
                        borderColor: `${statusColors.color}50`,
                        backgroundColor: `${statusColors.color}20`,
                        textShadow: `0 0 6px ${statusColors.glow}60`
                      }}
                    >
                      {report.status}
                    </div>
                  </div>
                  
                  <div className="text-gray-400 text-sm">
                    Scan Time: {report.time}
                  </div>
                </div>

                {/* Stats */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400 mb-1">
                        {report.scannedCount}
                      </div>
                      <div className="text-xs text-gray-400">Total Scanned</div>
                    </div>
                    <div className="text-center">
                      <div 
                        className="text-2xl font-bold mb-1"
                        style={{ 
                          color: riskLevel.color,
                          textShadow: `0 0 10px ${riskLevel.color}60`
                        }}
                      >
                        {riskLevel.level}
                      </div>
                      <div className="text-xs text-gray-400">Risk Level</div>
                    </div>
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Safe Networks</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-slate-700 rounded-full h-2">
                          <div
                            className="h-full bg-green-500 rounded-full"
                            style={{
                              width: `${(report.safeCount / report.scannedCount) * 100}%`,
                              boxShadow: '0 0 4px #4ADE80'
                            }}
                          />
                        </div>
                        <span className="text-sm text-green-400 font-medium">{report.safeCount}</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Suspicious</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-slate-700 rounded-full h-2">
                          <div
                            className="h-full bg-yellow-500 rounded-full"
                            style={{
                              width: `${(report.suspiciousCount / report.scannedCount) * 100}%`,
                              boxShadow: '0 0 4px #FDE047'
                            }}
                          />
                        </div>
                        <span className="text-sm text-yellow-400 font-medium">{report.suspiciousCount}</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Rogue APs</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-slate-700 rounded-full h-2">
                          <div
                            className="h-full bg-red-500 rounded-full"
                            style={{
                              width: `${(report.rogueCount / report.scannedCount) * 100}%`,
                              boxShadow: '0 0 4px #F87171'
                            }}
                          />
                        </div>
                        <span className="text-sm text-red-400 font-medium">{report.rogueCount}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <motion.button
                      className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-lg text-sm font-medium hover:bg-blue-600/30 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewReport(report);
                      }}
                    >
                      <Eye className="w-4 h-4" />
                      <span>View</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-green-600/20 border border-green-500/30 text-green-300 rounded-lg text-sm font-medium hover:bg-green-600/30 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadReport(report);
                      }}
                    >
                      <Download className="w-4 h-4" />
                      <span>Export</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredReports.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-gray-400 text-lg">No reports found</div>
            <div className="text-gray-500 text-sm mt-2">
              Try adjusting your search criteria
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Reports;