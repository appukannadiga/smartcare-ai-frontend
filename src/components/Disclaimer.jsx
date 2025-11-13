// src/components/Disclaimer.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Disclaimer = () => {
  return (
    <motion.div 
      className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 p-4 mb-6 shadow-lg"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex items-start max-w-6xl mx-auto">
        <div className="flex-shrink-0">
          <motion.svg 
            className="h-6 w-6 text-white mt-0.5" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 20 20" 
            fill="currentColor"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          >
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </motion.svg>
        </div>
        <div className="ml-3 flex-1">
          <motion.p 
            className="text-sm text-white font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <strong>⚠️ IMPORTANT:</strong> The information provided by SmartCare AI is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for medical concerns.
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};

export default Disclaimer;