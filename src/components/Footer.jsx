// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer 
      className="bg-gradient-to-r from-purple-800 via-blue-800 to-indigo-800 text-white py-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">SmartCare AI</h3>
            <p className="text-gray-300">
              Your comprehensive health and wellness companion. Providing general wellness guidance only.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/symptoms" className="text-gray-300 hover:text-white transition-colors duration-300">Symptoms</a></li>
              <li><a href="/medicine" className="text-gray-300 hover:text-white transition-colors duration-300">Medicine</a></li>
              <li><a href="/diet" className="text-gray-300 hover:text-white transition-colors duration-300">Diet</a></li>
              <li><a href="/mood" className="text-gray-300 hover:text-white transition-colors duration-300">Mood</a></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">Important Notice</h3>
            <p className="text-gray-300 text-sm">
              The information provided is general wellness guidance only and is NOT medical advice, 
              diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-gray-700 pt-8 text-center text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <p>&copy; {new Date().getFullYear()} SmartCare AI. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;