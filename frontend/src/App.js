import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import './App.css';

// Layout Components
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';

// Page Components
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import Reports from './pages/Reports';  
import Settings from './pages/Settings';

// Alert System
import AlertNotification, { useAlerts } from './components/Alerts/AlertNotification';

function App() {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [selectedAP, setSelectedAP] = useState(null);
  
  // Alert system
  const { alerts, removeAlert } = useAlerts();

  const handleNavigation = (itemId, path, data = null) => {
    setActiveItem(itemId);
    
    // Set page title based on navigation
    const pageTitles = {
      'dashboard': 'Dashboard',
      'analysis': 'Access Point Analysis',
      'reports': 'Scan Reports',
      'settings': 'Settings'
    };
    
    setCurrentPage(pageTitles[itemId] || 'Dashboard');
    
    // Store selected AP data for analysis page
    if (data) {
      setSelectedAP(data);
    }
  };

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
    
    handleNavigation('analysis', '/analysis', apData);
  };

  return (
    <div className="App min-h-screen bg-slate-900">
      <BrowserRouter>
        {/* Sidebar */}
        <Sidebar 
          activeItem={activeItem} 
          onItemClick={handleNavigation}
        />
        
        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <Header 
            currentPage={currentPage}
            hasAlerts={alerts.length > 0}
          />
          
          {/* Main Content Area */}
          <main className="ml-64">
            <Routes>
              <Route 
                path="/" 
                element={
                  <Dashboard onNavigate={handleNavigation} />
                } 
              />
              <Route 
                path="/analysis" 
                element={
                  <Analysis 
                    selectedAP={selectedAP}
                    onNavigate={handleNavigation}
                  />
                } 
              />
              <Route 
                path="/analysis/:id" 
                element={
                  <Analysis 
                    selectedAP={selectedAP}
                    onNavigate={handleNavigation}
                  />
                } 
              />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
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

        {/* Global Loading Overlay (if needed) */}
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
      </BrowserRouter>
    </div>
  );
}

export default App;