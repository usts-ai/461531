import React from 'react';
import { motion } from 'framer-motion';
import { patientData } from '../../data/mockData';

const RecentPatients: React.FC = () => {
  return (
    <motion.div 
      className="bg-white p-5 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
    >
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold text-gray-700">Patients récents</h3>
        <motion.span 
          className="text-sm text-blue-600 cursor-pointer hover:underline"
          whileHover={{ scale: 1.05 }}
        >
          Voir tout
        </motion.span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {patientData.map((patient, index) => (
          <motion.div 
            key={patient.id}
            className="flex items-center p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.6 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            <div className="w-14 h-14 rounded-full overflow-hidden mr-3">
              <img 
                src={patient.profileImage}
                alt={patient.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-grow">
              <h4 className="font-medium text-gray-800">{patient.name}</h4>
              <div className="flex flex-wrap items-center mt-1">
                <span className="text-xs text-gray-500 mr-2">
                  {patient.age} ans
                </span>
                <span className="h-1 w-1 rounded-full bg-gray-300 mr-2"></span>
                <span className="text-xs text-gray-500 mr-2">
                  {patient.prescriptionCount} prescriptions
                </span>
                <span className="h-1 w-1 rounded-full bg-gray-300 mr-2"></span>
                <span className="text-xs text-gray-500">
                  Dernière visite : {patient.lastVisit}
                </span>
              </div>
            </div>
            <motion.button 
              className="ml-2 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600"
              whileHover={{ scale: 1.1, backgroundColor: '#DBEAFE' }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        className="mt-4 pt-4 border-t border-gray-100 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          Gérer tous les patients →
        </button>
      </motion.div>
    </motion.div>
  );
};

export default RecentPatients;
