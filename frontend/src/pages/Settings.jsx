import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Wifi, Shield, Clock, Plus, X, Save, RotateCcw } from 'lucide-react';

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [scanFrequency, setScanFrequency] = useState(30);
  const [autoScan, setAutoScan] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [whitelistItems, setWhitelistItems] = useState([
    { id: 1, ssid: 'HomeWiFi_5G', bssid: 'AA:BB:CC:DD:EE:01' },
    { id: 2, ssid: 'Office_Network', bssid: 'DD:EE:FF:AA:BB:04' }
  ]);
  const [newWhitelistItem, setNewWhitelistItem] = useState({ ssid: '', bssid: '' });

  const handleAddWhitelistItem = () => {
    if (newWhitelistItem.ssid && newWhitelistItem.bssid) {
      setWhitelistItems([
        ...whitelistItems,
        {
          id: Date.now(),
          ...newWhitelistItem
        }
      ]);
      setNewWhitelistItem({ ssid: '', bssid: '' });
    }
  };

  const handleRemoveWhitelistItem = (id) => {
    setWhitelistItems(whitelistItems.filter(item => item.id !== id));
  };

  const handleSaveSettings = () => {
    // Simulate saving settings
    console.log('Settings saved:', {
      isDarkMode,
      scanFrequency,
      autoScan,
      alertsEnabled,
      whitelistItems
    });
    
    // Show success notification (in a real app)
    alert('Settings saved successfully!');
  };

  const handleResetSettings = () => {
    setIsDarkMode(true);
    setScanFrequency(30);
    setAutoScan(true);
    setAlertsEnabled(true);
    setWhitelistItems([
      { id: 1, ssid: 'HomeWiFi_5G', bssid: 'AA:BB:CC:DD:EE:01' },
      { id: 2, ssid: 'Office_Network', bssid: 'DD:EE:FF:AA:BB:04' }
    ]);
  };

  const NeonToggle = ({ enabled, onChange, color = '#3B82F6', glowColor = '#60A5FA' }) => (
    <motion.button
      className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
        enabled ? 'justify-end' : 'justify-start'
      }`}
      style={{
        backgroundColor: enabled ? color : '#374151',
        boxShadow: enabled ? `0 0 12px ${glowColor}60` : 'none'
      }}
      onClick={onChange}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-5 h-5 bg-white rounded-full shadow-lg m-0.5"
        layout
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        style={{
          boxShadow: enabled ? `0 0 8px ${glowColor}80` : '0 2px 4px rgba(0,0,0,0.3)'
        }}
      />
    </motion.button>
  );

  const NeonSlider = ({ value, onChange, min, max, color = '#3B82F6', glowColor = '#60A5FA' }) => (
    <div className="relative">
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
        style={{
          background: `linear-gradient(to right, ${color} 0%, ${color} ${((value - min) / (max - min)) * 100}%, #374151 ${((value - min) / (max - min)) * 100}%, #374151 100%)`,
          boxShadow: `0 0 10px ${glowColor}40`
        }}
      />
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: ${color};
          cursor: pointer;
          box-shadow: 0 0 10px ${glowColor};
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: ${color};
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px ${glowColor};
        }
      `}</style>
    </div>
  );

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
          className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-blue-300">Configure your Wi-Fi security system</p>
          </motion.div>

          <motion.div
            className="flex space-x-3"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <motion.button
              className="flex items-center space-x-2 px-4 py-2 bg-green-600/20 border border-green-500/30 text-green-300 rounded-lg font-medium hover:bg-green-600/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSaveSettings}
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </motion.button>
            
            <motion.button
              className="flex items-center space-x-2 px-4 py-2 bg-gray-600/20 border border-gray-500/30 text-gray-300 rounded-lg font-medium hover:bg-gray-600/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleResetSettings}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </motion.button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* General Settings */}
          <motion.div
            className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30"
            style={{
              boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-blue-400" />
              General Settings
            </h3>

            <div className="space-y-6">
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {isDarkMode ? (
                    <Moon className="w-5 h-5 text-blue-400" />
                  ) : (
                    <Sun className="w-5 h-5 text-yellow-400" />
                  )}
                  <div>
                    <div className="text-white font-medium">Dark Mode</div>
                    <div className="text-gray-400 text-sm">Toggle theme appearance</div>
                  </div>
                </div>
                <NeonToggle
                  enabled={isDarkMode}
                  onChange={() => setIsDarkMode(!isDarkMode)}
                />
              </div>

              {/* Auto Scan Toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Wifi className="w-5 h-5 text-green-400" />
                  <div>
                    <div className="text-white font-medium">Auto Scan</div>
                    <div className="text-gray-400 text-sm">Automatically scan for networks</div>
                  </div>
                </div>
                <NeonToggle
                  enabled={autoScan}
                  onChange={() => setAutoScan(!autoScan)}
                  color="#22C55E"
                  glowColor="#4ADE80"
                />
              </div>

              {/* Alerts Toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-red-400" />
                  <div>
                    <div className="text-white font-medium">Security Alerts</div>
                    <div className="text-gray-400 text-sm">Show rogue AP notifications</div>
                  </div>
                </div>
                <NeonToggle
                  enabled={alertsEnabled}
                  onChange={() => setAlertsEnabled(!alertsEnabled)}
                  color="#EF4444"
                  glowColor="#F87171"
                />
              </div>

              {/* Scan Frequency */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="w-5 h-5 text-purple-400" />
                  <div>
                    <div className="text-white font-medium">Scan Frequency</div>
                    <div className="text-gray-400 text-sm">How often to scan for networks</div>
                  </div>
                </div>
                <div className="ml-8">
                  <NeonSlider
                    value={scanFrequency}
                    onChange={setScanFrequency}
                    min={5}
                    max={300}
                    color="#8B5CF6"
                    glowColor="#A78BFA"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>5s</span>
                    <span className="text-purple-400 font-medium">{scanFrequency}s</span>
                    <span>5min</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Whitelist Management */}
          <motion.div
            className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-green-500/30"
            style={{
              boxShadow: '0 8px 32px rgba(34, 197, 94, 0.2)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-green-400" />
              Trusted Networks
            </h3>

            <div className="space-y-4">
              {/* Add New Item */}
              <div className="bg-slate-800/50 rounded-lg p-4 border border-green-500/20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  <input
                    type="text"
                    placeholder="SSID (Network Name)"
                    value={newWhitelistItem.ssid}
                    onChange={(e) => setNewWhitelistItem({...newWhitelistItem, ssid: e.target.value})}
                    className="bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 outline-none focus:border-green-500/50 transition-all duration-300"
                    style={{
                      boxShadow: 'inset 0 0 10px rgba(34, 197, 94, 0.1)'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="BSSID (MAC Address)"
                    value={newWhitelistItem.bssid}
                    onChange={(e) => setNewWhitelistItem({...newWhitelistItem, bssid: e.target.value})}
                    className="bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 outline-none focus:border-green-500/50 transition-all duration-300 font-mono"
                    style={{
                      boxShadow: 'inset 0 0 10px rgba(34, 197, 94, 0.1)'
                    }}
                  />
                </div>
                <motion.button
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600/20 border border-green-500/30 text-green-300 rounded-lg font-medium hover:bg-green-600/30 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddWhitelistItem}
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to Whitelist</span>
                </motion.button>
              </div>

              {/* Whitelist Items */}
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {whitelistItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="flex items-center justify-between bg-slate-800/30 rounded-lg p-3 border border-slate-700"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div>
                      <div className="text-white font-medium">{item.ssid}</div>
                      <div className="text-gray-400 text-sm font-mono">{item.bssid}</div>
                    </div>
                    <motion.button
                      className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-300"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleRemoveWhitelistItem(item.id)}
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              {whitelistItems.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  No trusted networks configured
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Additional Settings */}
        <motion.div
          className="mt-6 bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30"
          style={{
            boxShadow: '0 8px 32px rgba(147, 51, 234, 0.2)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold text-white mb-6">Advanced Configuration</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-slate-800/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-400 mb-2">ML Model</div>
              <div className="text-sm text-gray-400">KNN + Isolation Forest</div>
            </div>
            
            <div className="bg-slate-800/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-400 mb-2">Detection Rate</div>
              <div className="text-sm text-gray-400">98.7% Accuracy</div>
            </div>
            
            <div className="bg-slate-800/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-400 mb-2">Response Time</div>
              <div className="text-sm text-gray-400">&lt; 500ms</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Settings;