import React, { useState } from 'react';
import { motion } from 'framer-motion';

const menuItems = [
  { id: 1, name: 'Tableau de bord', icon: 'grid', active: true },
  { id: 2, name: 'Gestion des stocks', icon: 'package', active: false },
  { id: 3, name: 'Prescriptions', icon: 'file-text', active: false },
  { id: 4, name: 'Patients', icon: 'users', active: false },
  { id: 5, name: 'Statistiques', icon: 'bar-chart-2', active: false },
  { id: 6, name: 'Messages', icon: 'message-square', active: false },
  { id: 7, name: 'Paramètres', icon: 'settings', active: false }
];

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeItem, setActiveItem] = useState(1);

  const sidebarVariants = {
    open: { width: '240px', transition: { duration: 0.3 } },
    closed: { width: '70px', transition: { duration: 0.3 } }
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <motion.div 
      className="fixed top-0 left-0 h-screen bg-white shadow-lg z-40 flex flex-col pt-16"
      variants={sidebarVariants}
      initial="open"
      animate={isOpen ? "open" : "closed"}
    >
      <div className="absolute -right-3 top-20">
        <motion.button
          onClick={toggleSidebar}
          className="bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-md"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="14" 
            height="14" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </motion.button>
      </div>

      <div className="mt-6 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <motion.li 
              key={item.id}
              className={`rounded-lg transition-all duration-200 cursor-pointer ${activeItem === item.id ? 'bg-gradient-to-r from-green-100 to-blue-100' : 'hover:bg-gray-50'}`}
              onClick={() => setActiveItem(item.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="flex items-center px-3 py-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeItem === item.id ? 'bg-gradient-to-r from-green-300 to-blue-300 text-white' : 'text-gray-500'}`}>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    {item.icon === 'grid' && (
                      <>
                        <rect x="3" y="3" width="7" height="7"></rect>
                        <rect x="14" y="3" width="7" height="7"></rect>
                        <rect x="14" y="14" width="7" height="7"></rect>
                        <rect x="3" y="14" width="7" height="7"></rect>
                      </>
                    )}
                    {item.icon === 'package' && (
                      <>
                        <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line>
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                        <line x1="12" y1="22.08" x2="12" y2="12"></line>
                      </>
                    )}
                    {item.icon === 'file-text' && (
                      <>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                      </>
                    )}
                    {item.icon === 'users' && (
                      <>
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </>
                    )}
                    {item.icon === 'bar-chart-2' && (
                      <>
                        <line x1="18" y1="20" x2="18" y2="10"></line>
                        <line x1="12" y1="20" x2="12" y2="4"></line>
                        <line x1="6" y1="20" x2="6" y2="14"></line>
                      </>
                    )}
                    {item.icon === 'message-square' && (
                      <>
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </>
                    )}
                    {item.icon === 'settings' && (
                      <>
                        <circle cx="12" cy="12" r="3"></circle>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                      </>
                    )}
                  </svg>
                </div>
                {isOpen && (
                  <motion.span 
                    className={`ml-3 font-medium text-sm ${activeItem === item.id ? 'text-gray-700' : 'text-gray-500'}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.name}
                  </motion.span>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="mt-auto mb-8 px-4">
        {isOpen && (
          <motion.div 
            className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-2">Besoin d'aide ?</p>
              <button className="text-xs bg-white px-3 py-2 rounded-lg shadow-sm font-medium text-gray-700 hover:shadow-md transition-shadow">
                Support technique
              </button>
            </div>
          </motion.div>
        )}
        {!isOpen && (
          <motion.div 
            className="flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <button className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-50 to-blue-50 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Sidebar;
