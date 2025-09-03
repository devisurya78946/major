import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Shield, AlertTriangle, Eye } from 'lucide-react';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Scanned',
      value: stats.total,
      icon: Wifi,
      color: '#3B82F6',
      glow: '#60A5FA',
      bgGradient: 'from-blue-500/20 to-blue-600/20'
    },
    {
      title: 'Safe Networks',
      value: stats.safe,
      icon: Shield,
      color: '#22C55E',
      glow: '#4ADE80',
      bgGradient: 'from-green-500/20 to-green-600/20'
    },
    {
      title: 'Suspicious',
      value: stats.suspicious,
      icon: Eye,
      color: '#FACC15',
      glow: '#FDE047',
      bgGradient: 'from-yellow-500/20 to-yellow-600/20'
    },
    {
      title: 'Rogue APs',
      value: stats.rogue,
      icon: AlertTriangle,
      color: '#EF4444',
      glow: '#F87171',
      bgGradient: 'from-red-500/20 to-red-600/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        
        return (
          <motion.div
            key={card.title}
            className={`relative bg-gradient-to-br ${card.bgGradient} backdrop-blur-sm rounded-xl p-6 border border-opacity-30 overflow-hidden`}
            style={{
              borderColor: card.color,
              boxShadow: `0 8px 32px rgba(${card.color === '#3B82F6' ? '59, 130, 246' : 
                          card.color === '#22C55E' ? '34, 197, 94' :
                          card.color === '#FACC15' ? '250, 204, 21' : '239, 68, 68'}, 0.25)`
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: `0 12px 40px rgba(${card.color === '#3B82F6' ? '59, 130, 246' : 
                          card.color === '#22C55E' ? '34, 197, 94' :
                          card.color === '#FACC15' ? '250, 204, 21' : '239, 68, 68'}, 0.4)`
            }}
          >
            {/* Background Glow Effect */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${card.glow} 0%, transparent 70%)`
              }}
            />
            
            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div 
                  className="p-3 rounded-lg"
                  style={{
                    backgroundColor: `${card.color}20`,
                    border: `1px solid ${card.color}30`
                  }}
                >
                  <Icon 
                    className="w-6 h-6" 
                    style={{ 
                      color: card.color,
                      filter: `drop-shadow(0 0 6px ${card.glow})`
                    }} 
                  />
                </div>
                
                {/* Pulsing dot indicator for active monitoring */}
                <motion.div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: card.color }}
                  animate={{ 
                    opacity: [1, 0.5, 1],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              
              <div>
                <motion.h3 
                  className="text-3xl font-bold mb-2"
                  style={{ 
                    color: card.color,
                    textShadow: `0 0 10px ${card.glow}60`
                  }}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                >
                  {card.value}
                </motion.h3>
                <p className="text-gray-300 text-sm font-medium">
                  {card.title}
                </p>
              </div>
            </div>

            {/* Animated border */}
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{
                background: `linear-gradient(45deg, transparent, ${card.color}30, transparent)`,
                opacity: 0
              }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatsCards;