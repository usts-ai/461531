import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion } from 'framer-motion';
import { salesData } from '../../data/mockData';

const SalesChart: React.FC = () => {
  return (
    <motion.div 
      className="bg-white p-5 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Ventes mensuelles</h3>
        <div className="flex space-x-2">
          <motion.button 
            className="px-3 py-1.5 text-xs bg-gradient-to-r from-green-50 to-blue-50 rounded-md text-gray-700 font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Mois
          </motion.button>
          <motion.button 
            className="px-3 py-1.5 text-xs text-gray-500 rounded-md hover:bg-gray-100"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Trimestre
          </motion.button>
          <motion.button 
            className="px-3 py-1.5 text-xs text-gray-500 rounded-md hover:bg-gray-100"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Année
          </motion.button>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={salesData}
            margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
          >
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#98FF98" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ADD8E6" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              tickFormatter={(value) => `${value}€`}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '8px', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', 
                border: 'none',
                padding: '8px 12px'
              }}
              formatter={(value: number) => [`${value}€`, 'Ventes']}
              labelFormatter={(label) => `${label}`}
            />
            <Area 
              type="monotone" 
              dataKey="montant" 
              stroke="#76c7c0" 
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorSales)" 
              activeDot={{ r: 6, strokeWidth: 0, fill: '#76c7c0' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="text-center border-r border-gray-100">
          <h4 className="text-2xl font-bold text-gray-700">92.6K€</h4>
          <p className="text-xs text-gray-500">Total des ventes</p>
        </div>
        <div className="text-center border-r border-gray-100">
          <h4 className="text-2xl font-bold text-gray-700">13.2K€</h4>
          <p className="text-xs text-gray-500">Moy. mensuelle</p>
        </div>
        <div className="text-center">
          <h4 className="text-2xl font-bold text-green-500">+4.5%</h4>
          <p className="text-xs text-gray-500">vs mois précédent</p>
        </div>
      </div>
    </motion.div>
  );
};

export default SalesChart;
