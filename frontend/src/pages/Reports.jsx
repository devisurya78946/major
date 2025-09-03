import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, Eye, Filter, Search } from 'lucide-react';
import { mockReports } from '../mock';

const Reports = () => {
  const [reports] = useState(mockReports);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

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
    console.log('Viewing report:', report);
    // In a real app, this would navigate to a detailed report view
  };

  const handleDownloadReport = (report) => {
    const reportData = {
      ...report,
      generatedAt: new Date().toISOString(),
      summary: `Network scan completed with ${report.scannedCount} access points analyzed.`
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wifi-scan-report-${report.date}-${report.time.replace(':', '')}.json`;
    a.click();
    URL.revokeObjectURL(url);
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
            <h1 className="text-3xl font-bold text-white mb-2">Scan Reports</h1>
            <p className="text-blue-300">Historical Wi-Fi security scan results</p>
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

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report, index) => {
            const statusColors = getStatusColor(report.status);
            const riskLevel = getRiskLevel(report.rogueCount);
            
            return (
              <motion.div
                key={report.id}
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-blue-500/30 overflow-hidden"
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
                      onClick={() => handleViewReport(report)}
                    >
                      <Eye className="w-4 h-4" />
                      <span>View</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-green-600/20 border border-green-500/30 text-green-300 rounded-lg text-sm font-medium hover:bg-green-600/30 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleDownloadReport(report)}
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