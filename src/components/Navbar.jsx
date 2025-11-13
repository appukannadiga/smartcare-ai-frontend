// src/components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: '/', label: 'Home' },
    { path: '/symptoms', label: 'Symptoms' },
    { path: '/medicine', label: 'Medicine' },
    { path: '/diet', label: 'Diet' },
    { path: '/mood', label: 'Mood' },
    { path: '/chat', label: 'Chat' },
    { path: '/fitness', label: 'Fitness' },
    { path: '/sleep', label: 'Sleep' },
    { path: '/stress', label: 'Stress' },
    { path: '/period', label: 'Period' },
    { path: '/water', label: 'Water' },
    { path: '/skin', label: 'Skin' },
    { path: '/calories', label: 'Calories' },
    { path: '/interactions', label: 'Interactions' },
    { path: '/firstaid', label: 'First Aid' },
    { path: '/wellness', label: 'Wellness' },
    { path: '/recipes', label: 'Recipes' },
    { path: '/emergency', label: 'Emergency' },
    { path: '/report', label: 'Report' }
  ];

  return (
    <motion.nav 
      className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-xl sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="text-3xl font-bold text-white"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link to="/" className="flex items-center space-x-2">
              <span className="bg-white text-transparent bg-clip-text font-extrabold">SmartCare</span>
              <span className="text-pink-300">AI</span>
            </Link>
          </motion.div>
          
          <div className="hidden md:flex space-x-1">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <Link
                  to={item.path}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                    isActive(item.path)
                      ? 'bg-white text-purple-600 shadow-lg transform scale-105'
                      : 'text-white hover:bg-white/20 hover:scale-105'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </div>
          
          <button className="md:hidden text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;