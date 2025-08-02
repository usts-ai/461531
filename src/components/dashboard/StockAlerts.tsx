import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { stockData } from '../../data/mockData';

const StockAlerts: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  
  // Filtrer les produits dont le stock est sous le seuil d'alerte
  const lowStockProducts = stockData.filter(product => product.stock <= product.threshold);
  
  return (
    <motion.div 
      className="bg-white p-5 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      whileHover={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
    >
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold text-gray-700">Alertes de stock</h3>
        <motion.span 
          className="px-2 py-1 bg-red-100 text-red-600 text-xs font-medium rounded-full"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, delay: 0.8 }}
        >
          {lowStockProducts.length} produits
        </motion.span>
      </div>
      
      <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
        {lowStockProducts.length === 0 ? (
          <p className="text-center text-gray-500 py-4">Tous les produits sont en stock suffisant</p>
        ) : (
          lowStockProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              className="p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              onMouseEnter={() => setHoveredItem(product.id)}
              onMouseLeave={() => setHoveredItem(null)}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-800">{product.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">Catégorie: {product.category}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-red-500">{product.stock}</span>
                    <span className="mx-1 text-xs text-gray-400">/</span>
                    <span className="text-xs text-gray-400">{product.threshold}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Dernier réappro: {product.lastRestocked}</p>
                </div>
              </div>
              
              <div className="mt-3">
                <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                  <motion.div 
                    className="bg-red-400 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: `${(product.stock / product.threshold) * 100}%`,
                      backgroundColor: product.stock < product.threshold / 2 ? '#EF4444' : '#F87171'
                    }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                  />
                </div>
              </div>
              
              {hoveredItem === product.id && (
                <motion.div 
                  className="mt-3 flex justify-end"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <button className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-lg hover:bg-blue-100 transition-colors">
                    Commander
                  </button>
                </motion.div>
              )}
            </motion.div>
          ))
        )}
      </div>
      
      {lowStockProducts.length > 0 && (
        <motion.button 
          className="w-full mt-4 py-2 text-sm text-center text-blue-600 hover:text-blue-700 font-medium"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Voir tous les produits à réapprovisionner
        </motion.button>
      )}
    </motion.div>
  );
};

export default StockAlerts;
