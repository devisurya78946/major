import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Bell, User, Wifi, AlertTriangle } from 'lucide-react';

const Header = ({ hasAlerts = true }) => {
  const location = useLocation();
  
  const getPageTitle = (pathname) => {
    if (pathname === '/dashboard') return 'Dashboard';
    if (pathname.startsWith('/analysis/')) return 'Access Point Analysis';
    if (pathname === '/analysis') return 'Network Analysis';
    if (pathname === '/reports') return 'Scan Reports';
    if (pathname === '/settings') return 'Settings';
    return 'Dashboard';
  };

  const getPageDescription = (pathname) => {
    if (pathname === '/dashboard') return 'Real-time Wi-Fi security monitoring';
    if (pathname.startsWith('/analysis')) return 'Detailed network security analysis';
    if (pathname === '/reports') return 'Historical scan reports and trends';
    if (pathname === '/settings') return 'System configuration and preferences';
    return 'Real-time Wi-Fi security monitoring';
  };

  const currentPage = getPageTitle(location.pathname);
  const pageDescription = getPageDescription(location.pathname);

  return (
    <motion.header 
      className="bg-slate-900/90 backdrop-blur-sm border-b border-blue-500/30 px-6 py-4 ml-64"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{
        boxShadow: '0 4px 20px rgba(59, 130, 246, 0.1)'
      }}
    >
      <div className="flex items-center justify-between">
        {/* Page Title */}
        <div className="flex items-center space-x-4">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <Wifi className="w-6 h-6 text-blue-400" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              {currentPage}
            </h2>
            <p className="text-sm text-blue-300">
              {pageDescription}
            </p>
          </div>
        </div>

        {/* Right Side - Notifications and Profile */}
        <div className="flex items-center space-x-4">
          {/* Alert Notifications */}
          <motion.button
            className="relative p-2 rounded-lg bg-slate-800/50 border border-red-500/30 hover:bg-red-500/10 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              boxShadow: hasAlerts ? '0 0 15px rgba(239, 68, 68, 0.4)' : 'none'
            }}
          >
            <AlertTriangle className="w-5 h-5 text-red-400" />
            {hasAlerts && (
              <motion.span
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{
                  boxShadow: '0 0 8px rgba(239, 68, 68, 0.8)'
                }}
              />
            )}
          </motion.button>

          {/* Bell Notifications */}
          <motion.button
            className="relative p-2 rounded-lg bg-slate-800/50 border border-blue-500/30 hover:bg-blue-500/10 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell className="w-5 h-5 text-blue-400" />
            <motion.span
              className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                boxShadow: '0 0 8px rgba(59, 130, 246, 0.8)'
              }}
            />
          </motion.button>

          {/* Profile */}
          <motion.button
            className="flex items-center space-x-2 p-2 rounded-lg bg-slate-800/50 border border-slate-600 hover:border-blue-500/50 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-gray-300 font-medium">Admin</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;