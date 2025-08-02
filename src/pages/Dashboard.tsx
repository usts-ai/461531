import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatsCard from '../components/dashboard/StatsCard';
import SalesChart from '../components/dashboard/SalesChart';
import StockAlerts from '../components/dashboard/StockAlerts';
import RecentPrescriptions from '../components/dashboard/RecentPrescriptions';
import RecentPatients from '../components/dashboard/RecentPatients';

const Dashboard: React.FC = () => {
  // Animation pour les éléments qui apparaissent en séquence
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  useEffect(() => {
    // Effet de chargement pour simuler des données dynamiques
    const timer = setTimeout(() => {
      // Ceci serait où nous ferions des appels API dans une application réelle
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <DashboardLayout>
      <div className="px-2 py-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-gray-800">Bienvenue, Dr. Marie Lambert</h1>
          <p className="text-gray-500 mt-1">Voici un aperçu de l'activité de votre pharmacie pour aujourd'hui</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard 
              title="Chiffre d'affaires" 
              value="2 450 €" 
              change="+12% vs hier" 
              positive={true} 
              icon="money"
              delay={0.1}
            />
            <StatsCard 
              title="Patients aujourd'hui" 
              value="28" 
              change="+5 vs hier" 
              positive={true} 
              icon="users"
              delay={0.2}
            />
            <StatsCard 
              title="Prescriptions" 
              value="42" 
              change="+8 vs hier" 
              positive={true} 
              icon="prescription"
              delay={0.3}
            />
            <StatsCard 
              title="Produits en rupture" 
              value="5" 
              change="+2 vs hier" 
              positive={false} 
              icon="package"
              delay={0.4}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <SalesChart />
            </div>
            <div>
              <StockAlerts />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentPrescriptions />
            <RecentPatients />
          </div>
        </motion.div>

        <motion.div 
          className="mt-8 text-center p-5 rounded-2xl bg-gradient-to-r from-green-50 to-blue-50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Besoin d'une assistance personnalisée ?</h3>
          <p className="text-gray-600 mb-4">Notre équipe de support est disponible 24/7 pour vous aider dans la gestion de votre officine.</p>
          <motion.button 
            className="px-6 py-2.5 bg-gradient-to-r from-green-400 to-blue-400 text-white font-medium rounded-lg shadow-sm hover:shadow-md transition-shadow"
            whileHover={{ scale: 1.05, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
            whileTap={{ scale: 0.98 }}
          >
            Contacter le support
          </motion.button>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
