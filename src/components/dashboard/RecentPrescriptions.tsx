import React from 'react';
import { motion } from 'framer-motion';
import { prescriptionData } from '../../data/mockData';

const RecentPrescriptions: React.FC = () => {
  const statusColors = {
    'En attente': 'bg-yellow-100 text-yellow-800',
    'Validée': 'bg-green-100 text-green-800',
    'Délivrée': 'bg-blue-100 text-blue-800',
    'Annulée': 'bg-red-100 text-red-800'
  };

  return (
    <motion.div 
      className="bg-white p-5 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      whileHover={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
    >
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold text-gray-700">Prescriptions récentes</h3>
        <motion.span 
          className="text-sm text-blue-600 cursor-pointer hover:underline"
          whileHover={{ scale: 1.05 }}
        >
          Voir tout
        </motion.span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="text-left text-xs text-gray-500 border-b border-gray-100">
              <th className="pb-3 font-medium">Patient</th>
              <th className="pb-3 font-medium">Médicament</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Statut</th>
              <th className="pb-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {prescriptionData.slice(0, 4).map((prescription, index) => (
              <motion.tr 
                key={prescription.id}
                className="border-b border-gray-50 last:border-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                whileHover={{ backgroundColor: 'rgba(249, 250, 251, 0.8)' }}
              >
                <td className="py-3 pr-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 mr-3 flex items-center justify-center overflow-hidden">
                      <span className="text-sm font-medium text-gray-600">
                        {prescription.patientName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{prescription.patientName}</p>
                      <p className="text-xs text-gray-500">{prescription.patientId}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <p className="text-sm text-gray-800">{prescription.medicationName}</p>
                  <p className="text-xs text-gray-500">{prescription.dosage}</p>
                </td>
                <td className="py-3 pr-4">
                  <p className="text-sm text-gray-800">{prescription.date}</p>
                  <p className="text-xs text-gray-500">Dr. {prescription.doctor.split(' ')[1]}</p>
                </td>
                <td className="py-3 pr-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[prescription.status]}`}>
                    {prescription.status}
                  </span>
                </td>
                <td className="py-3">
                  <motion.button 
                    className="p-1 rounded-full hover:bg-gray-100"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                    </svg>
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <motion.div 
        className="mt-4 pt-4 border-t border-gray-100 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          Gérer toutes les prescriptions →
        </button>
      </motion.div>
    </motion.div>
  );
};

export default RecentPrescriptions;
