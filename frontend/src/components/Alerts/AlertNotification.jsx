import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Eye } from 'lucide-react';

const AlertNotification = ({ alert, onDismiss, onViewDetails }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (alert) {
      setIsVisible(true);
    }
  }, [alert]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => onDismiss && onDismiss(), 300);
  };

  const handleViewDetails = () => {
    onViewDetails && onViewDetails(alert);
    handleDismiss();
  };

  if (!alert) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed top-4 right-4 z-50 max-w-md"
          initial={{ opacity: 0, x: 300, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 300, scale: 0.8 }}
          transition={{ duration: 0.3, type: "spring", damping: 20 }}
        >
          <motion.div
            className="bg-slate-900/95 backdrop-blur-sm border-2 border-red-500/50 rounded-xl p-6 shadow-2xl"
            style={{
              boxShadow: '0 20px 60px rgba(239, 68, 68, 0.4), 0 0 40px rgba(239, 68, 68, 0.3)'
            }}
            animate={{
              borderColor: ['rgba(239, 68, 68, 0.5)', 'rgba(248, 113, 113, 0.8)', 'rgba(239, 68, 68, 0.5)']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <motion.div
                  className="p-2 bg-red-500/20 rounded-lg border border-red-500/30"
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(239, 68, 68, 0.5)',
                      '0 0 30px rgba(239, 68, 68, 0.8)',
                      '0 0 20px rgba(239, 68, 68, 0.5)'
                    ]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <AlertTriangle 
                    className="w-6 h-6 text-red-400" 
                    style={{
                      filter: 'drop-shadow(0 0 8px rgba(248, 113, 113, 0.8))'
                    }}
                  />
                </motion.div>
                <div>
                  <h3 
                    className="text-lg font-bold text-red-400"
                    style={{
                      textShadow: '0 0 10px rgba(248, 113, 113, 0.6)'
                    }}
                  >
                    ⚠️ Rogue AP Detected
                  </h3>
                  <p className="text-sm text-gray-300">Security threat identified</p>
                </div>
              </div>
              
              <motion.button
                className="p-1 text-gray-400 hover:text-red-400 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDismiss}
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Alert Content */}
            <div className="mb-6">
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-400">SSID:</span>
                    <div className="text-white font-medium">{alert.ssid}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">BSSID:</span>
                    <div className="text-white font-mono text-xs">{alert.bssid}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Risk Score:</span>
                    <div className="text-red-400 font-bold">{Math.round(alert.anomalyScore * 100)}%</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Signal:</span>
                    <div className="text-white">{alert.signalStrength} dBm</div>
                  </div>
                </div>
              </div>
              
              <div className="text-red-300 text-sm font-medium bg-red-500/5 rounded-lg p-3 border border-red-500/20">
                <strong>Warning:</strong> This access point exhibits suspicious behavior patterns. 
                Avoid connecting to this network until verified.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <motion.button
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-lg font-medium hover:bg-blue-600/30 transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 0 15px rgba(59, 130, 246, 0.5)' 
                }}
                whileTap={{ scale: 0.98 }}
                onClick={handleViewDetails}
              >
                <Eye className="w-4 h-4" />
                <span>View Details</span>
              </motion.button>
              
              <motion.button
                className="flex-1 px-4 py-2 bg-red-600/20 border border-red-500/30 text-red-300 rounded-lg font-medium hover:bg-red-600/30 transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 0 15px rgba(239, 68, 68, 0.5)' 
                }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDismiss}
              >
                Dismiss
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Alert Management Hook
export const useAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  const addAlert = (alert) => {
    const newAlert = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...alert
    };
    setAlerts(prev => [newAlert, ...prev.slice(0, 4)]); // Keep only 5 most recent
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  // Simulate rogue AP detection
  useEffect(() => {
    const interval = setInterval(() => {
      // Random chance of detecting a rogue AP
      if (Math.random() < 0.1) { // 10% chance every 30 seconds
        const rogueAPs = [
          {
            ssid: 'FreeWiFi_Login',
            bssid: 'CC:DD:EE:FF:AA:03',
            anomalyScore: 0.89,
            signalStrength: -55,
            type: 'rogue'
          },
          {
            ssid: 'Evil_Twin_Network',
            bssid: 'FF:AA:BB:CC:DD:06',
            anomalyScore: 0.92,
            signalStrength: -48,
            type: 'rogue'
          },
          {
            ssid: 'Starbucks_Free',
            bssid: 'AA:BB:CC:DD:EE:07',
            anomalyScore: 0.78,
            signalStrength: -62,
            type: 'suspicious'
          }
        ];
        
        const randomAP = rogueAPs[Math.floor(Math.random() * rogueAPs.length)];
        addAlert(randomAP);
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return {
    alerts,
    addAlert,
    removeAlert,
    clearAlerts
  };
};

export default AlertNotification;