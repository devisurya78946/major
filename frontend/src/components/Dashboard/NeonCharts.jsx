import React from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const NeonCharts = ({ pieData, lineData, barData }) => {
  const COLORS = {
    Safe: '#22C55E',
    Suspicious: '#FACC15',
    Rogue: '#EF4444'
  };

  const GLOW_COLORS = {
    Safe: '#4ADE80',
    Suspicious: '#FDE047',
    Rogue: '#F87171'
  };

  // Custom tooltip with neon styling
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
            </p>
          ))}
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
      {/* Pie Chart - Status Distribution */}
      <motion.div
        className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30"
        style={{
          boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2)'
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        whileHover={{
          boxShadow: '0 12px 48px rgba(59, 130, 246, 0.3)'
        }}
      >
        <h3 className="text-lg font-semibold text-white mb-4 text-center">
          Network Status Distribution
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[entry.name]}
                  stroke={GLOW_COLORS[entry.name]}
                  strokeWidth={2}
                  filter={`drop-shadow(0 0 8px ${GLOW_COLORS[entry.name]})`}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Line Chart - Signal Strength Over Time */}
      <motion.div
        className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-green-500/30 lg:col-span-2 xl:col-span-1"
        style={{
          boxShadow: '0 8px 32px rgba(34, 197, 94, 0.2)'
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        whileHover={{
          boxShadow: '0 12px 48px rgba(34, 197, 94, 0.3)'
        }}
      >
        <h3 className="text-lg font-semibold text-white mb-4 text-center">
          Signal Strength Timeline
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis 
              dataKey="time" 
              stroke="#64748b"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="strength"
              stroke="#22C55E"
              strokeWidth={3}
              dot={{ 
                fill: '#4ADE80', 
                strokeWidth: 2, 
                r: 4,
                filter: 'drop-shadow(0 0 6px #4ADE80)'
              }}
              activeDot={{ 
                r: 6, 
                fill: '#22C55E',
                stroke: '#4ADE80',
                strokeWidth: 2,
                filter: 'drop-shadow(0 0 10px #4ADE80)'
              }}
              filter="drop-shadow(0 0 4px #4ADE8050)"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Bar Chart - Vendor Distribution */}
      <motion.div
        className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30 lg:col-span-2 xl:col-span-1"
        style={{
          boxShadow: '0 8px 32px rgba(147, 51, 234, 0.2)'
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{
          boxShadow: '0 12px 48px rgba(147, 51, 234, 0.3)'
        }}
      >
        <h3 className="text-lg font-semibold text-white mb-4 text-center">
          Networks by Vendor
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis 
              dataKey="vendor" 
              stroke="#64748b"
              fontSize={10}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="count" 
              fill="#3B82F6"
              stroke="#60A5FA"
              strokeWidth={1}
              radius={[4, 4, 0, 0]}
              filter="drop-shadow(0 0 8px #60A5FA50)"
            />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default NeonCharts;