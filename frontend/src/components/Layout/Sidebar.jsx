import React from 'react';
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  Settings,
  Shield,
  Activity
} from 'lucide-react';

const sidebarItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { id: 'analysis', icon: Search, label: 'Analysis', path: '/analysis' },
  { id: 'reports', icon: FileText, label: 'Reports', path: '/reports' },
  { id: 'settings', icon: Settings, label: 'Settings', path: '/settings' }
];

const Sidebar = () => {
  const location = useLocation();
  
  const getActiveItem = (path) => {
    if (path.startsWith('/analysis')) return 'analysis';
    if (path === '/dashboard') return 'dashboard';
    if (path === '/reports') return 'reports';
    if (path === '/settings') return 'settings';
    return 'dashboard';
  };

  const activeItem = getActiveItem(location.pathname);

  return (
    <motion.div 
      className="bg-slate-900 w-64 h-screen fixed left-0 top-0 border-r border-blue-500/30 shadow-2xl z-50"
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        backgroundImage: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        boxShadow: '0 0 30px rgba(59, 130, 246, 0.3)'
      }}
    >
      {/* Logo Section */}
      <div className="p-6 border-b border-blue-500/30">
        <motion.div 
          className="flex items-center space-x-3"
          whileHover={{ scale: 1.05 }}
        >
          <div className="relative">
            <Shield className="w-8 h-8 text-blue-400" />
            <div 
              className="absolute inset-0 blur-sm"
              style={{
                background: 'radial-gradient(circle, #60A5FA 0%, transparent 70%)',
                opacity: 0.6
              }}
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-wider">
              Wi-Fi Guardian
            </h1>
            <p className="text-xs text-blue-300">Rogue AP Detection</p>
          </div>
        </motion.div>
      </div>

      {/* Navigation Items */}
      <nav className="mt-6">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <motion.div
              key={item.id}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={item.path}
                className={`w-full flex items-center space-x-3 px-6 py-4 text-left transition-all duration-300 block ${
                  isActive 
                    ? 'bg-blue-500/20 border-r-2 border-blue-400 text-blue-300' 
                    : 'text-gray-300 hover:text-blue-300 hover:bg-blue-500/10'
                }`}
                style={{
                  textShadow: isActive ? '0 0 10px rgba(59, 130, 246, 0.5)' : 'none',
                  boxShadow: isActive ? 'inset 0 0 20px rgba(59, 130, 246, 0.1)' : 'none'
                }}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'drop-shadow-glow-blue' : ''}`} />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    className="ml-auto w-2 h-2 bg-blue-400 rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)'
                    }}
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Status Indicator */}
      <div className="absolute bottom-6 left-6 right-6">
        <motion.div 
          className="bg-green-500/20 border border-green-400/50 rounded-lg p-3"
          animate={{ 
            boxShadow: [
              '0 0 20px rgba(34, 197, 94, 0.3)',
              '0 0 30px rgba(34, 197, 94, 0.5)',
              '0 0 20px rgba(34, 197, 94, 0.3)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-300 font-medium">System Active</span>
          </div>
          <div className="text-xs text-green-400 mt-1">
            Last scan: 2 min ago
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Sidebar;