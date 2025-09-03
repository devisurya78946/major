import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './App.css';

// Layout Components
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';

// Page Components
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import AnalysisDetail from './pages/AnalysisDetail';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

// Alert System
import AlertNotification, { useAlerts } from './components/Alerts/AlertNotification';

function App() {
  // Alert system
  const { alerts, removeAlert } = useAlerts();

  const handleAlertViewDetails = (alert) => {
    // Convert alert to AP format and navigate to analysis
    const apData = {
      id: alert.id,
      ssid: alert.ssid,
      bssid: alert.bssid,
      vendor: 'Unknown',
      signalStrength: alert.signalStrength,
      encryption: 'Unknown',
      status: alert.type === 'rogue' ? 'Rogue' : 'Suspicious',
      beaconInterval: 150,
      probeRequests: 120,
      anomalyScore: alert.anomalyScore,
      firstSeen: alert.timestamp,
      lastSeen: new Date().toISOString()
    };
    
    // Navigate to analysis detail
    window.location.href = `/analysis/${apData.id}`;
  };

  return (
    <div className="App min-h-screen bg-slate-900">
      <Router>
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <Header hasAlerts={alerts.length > 0} />
          
          {/* Main Content Area */}
          <main className="ml-64">
            <Routes>
              {/* Default redirect to dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              {/* Dashboard Page */}
              <Route path="/dashboard" element={<Dashboard />} />
              
              {/* Analysis Pages */}
              <Route path="/analysis" element={<Analysis />} />
              <Route path="/analysis/:networkId" element={<AnalysisDetail />} />
              
              {/* Reports Page */}
              <Route path="/reports" element={<Reports />} />
              
              {/* Settings Page */}
              <Route path="/settings" element={<Settings />} />
              
              {/* Catch all - redirect to dashboard */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>

        {/* Alert Notifications */}
        {alerts.map((alert) => (
          <AlertNotification
            key={alert.id}
            alert={alert}
            onDismiss={() => removeAlert(alert.id)}
            onViewDetails={handleAlertViewDetails}
          />
        ))}

        {/* Global Background Effects */}
        <motion.div
          className="fixed inset-0 pointer-events-none z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Ambient background effects */}
          <div className="absolute inset-0">
            <div 
              className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5"
              style={{
                background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
                filter: 'blur(60px)'
              }}
            />
            <div 
              className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5"
              style={{
                background: 'radial-gradient(circle, #22C55E 0%, transparent 70%)',
                filter: 'blur(60px)'
              }}
            />
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-3"
              style={{
                background: 'radial-gradient(circle, #EF4444 0%, transparent 70%)',
                filter: 'blur(80px)'
              }}
            />
          </div>
        </motion.div>
      </Router>
    </div>
  );
}

export default App;