import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { alertsCount } from '../../data/mockData';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const notificationCount = alertsCount.stock + alertsCount.prescriptions + alertsCount.interactions;
  
  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="flex items-center justify-between px-4 py-3 lg:px-8">
        <div className="flex items-center">
          <motion.div 
            className="w-10 h-10 rounded-full bg-gradient-to-r from-green-300 to-blue-200 flex items-center justify-center mr-3"
            whileHover={{ scale: 1.1, rotate: 10 }}
          >
            <span className="text-white text-xl font-bold">P</span>
          </motion.div>
          <motion.h1 
            className="text-lg md:text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-blue-400"
            whileHover={{ scale: 1.05 }}
          >
            PharmaSuite
          </motion.h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <motion.div 
            className="hidden md:flex items-center border rounded-full px-4 py-2 bg-white shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="bg-transparent outline-none w-36 lg:w-48"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </motion.div>
          
          <p className="hidden md:block text-sm text-gray-500">
            {currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} | {currentTime.toLocaleDateString('fr-FR')}
          </p>
          
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.1 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {notificationCount > 0 && (
              <motion.span 
                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500 }}
              >
                {notificationCount}
              </motion.span>
            )}
          </motion.div>
          
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-green-100">
              <img 
                src="https://images.pexels.com/photos/6749773/pexels-photo-6749773.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="ml-2 font-medium text-sm hidden md:block">Dr. Marie Lambert</span>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
