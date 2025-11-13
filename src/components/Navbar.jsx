// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      className="bg-white shadow-md py-4 px-6"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary-700">
          SmartCare AI
        </Link>
        
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">Home</Link>
          
          {/* Symptom Checker */}
          <Link to="/symptoms" className="text-gray-700 hover:text-primary-600 transition-colors">Symptoms</Link>
          
          {/* Medicine Info */}
          <Link to="/medicine" className="text-gray-700 hover:text-primary-600 transition-colors">Medicine</Link>
          
          {/* Diet Planner */}
          <Link to="/diet" className="text-gray-700 hover:text-primary-600 transition-colors">Diet</Link>
          
          {/* Mood Tracker */}
          <Link to="/mood" className="text-gray-700 hover:text-primary-600 transition-colors">Mood</Link>
          
          {/* Chat Assistant */}
          <Link to="/chat" className="text-gray-700 hover:text-primary-600 transition-colors">Chat</Link>
          
          {/* Fitness Planner */}
          <Link to="/fitness" className="text-gray-700 hover:text-primary-600 transition-colors">Fitness</Link>
          
          {/* Sleep Analysis */}
          <Link to="/sleep" className="text-gray-700 hover:text-primary-600 transition-colors">Sleep</Link>
          
          {/* Stress Analyzer */}
          <Link to="/stress" className="text-gray-700 hover:text-primary-600 transition-colors">Stress</Link>
          
          {/* Period Tracker */}
          <Link to="/period" className="text-gray-700 hover:text-primary-600 transition-colors">Period</Link>
          
          {/* Water Intake */}
          <Link to="/water" className="text-gray-700 hover:text-primary-600 transition-colors">Water</Link>
          
          {/* Skin Analyzer */}
          <Link to="/skin" className="text-gray-700 hover:text-primary-600 transition-colors">Skin</Link>
          
          {/* Calorie Estimator */}
          <Link to="/calories" className="text-gray-700 hover:text-primary-600 transition-colors">Calories</Link>
          
          {/* Medicine Interactions */}
          <Link to="/interactions" className="text-gray-700 hover:text-primary-600 transition-colors">Interactions</Link>
          
          {/* First Aid Guide */}
          <Link to="/firstaid" className="text-gray-700 hover:text-primary-600 transition-colors">First Aid</Link>
          
          {/* Wellness Companion */}
          <Link to="/wellness" className="text-gray-700 hover:text-primary-600 transition-colors">Wellness</Link>
          
          {/* Recipes Generator */}
          <Link to="/recipes" className="text-gray-700 hover:text-primary-600 transition-colors">Recipes</Link>
          
          {/* Emergency Checker */}
          <Link to="/emergency" className="text-gray-700 hover:text-primary-600 transition-colors">Emergency</Link>
          
          {/* Health Reports */}
          <Link to="/report" className="text-gray-700 hover:text-primary-600 transition-colors">Report</Link>
        </div>
        
        <button className="md:hidden text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;