// src/pages/WaterPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const WaterPage = () => {
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState('');
  const [climate, setClimate] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/water`, {
        weight: parseFloat(weight),
        activityLevel: activityLevel,
        climate: climate
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to calculate water intake. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-2xl p-8 mb-8"
      >
        <div className="text-center mb-8">
          <motion.h1 
            className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent mb-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Water Intake Calculator
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Calculate your recommended daily water intake based on your profile.
          </motion.p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-6">
                <div>
                  <label htmlFor="weight" className="block text-gray-700 font-semibold mb-3 text-lg">
                    Weight (kg):
                  </label>
                  <motion.input
                    type="number"
                    id="weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition-all duration-300 text-lg"
                    placeholder="e.g., 70"
                    min="1"
                    max="300"
                    step="0.1"
                    required
                    whileFocus={{ scale: 1.02 }}
                  />
                </div>
                
                <div>
                  <label htmlFor="activityLevel" className="block text-gray-700 font-semibold mb-3 text-lg">
                    Activity Level:
                  </label>
                  <motion.select
                    id="activityLevel"
                    value={activityLevel}
                    onChange={(e) => setActivityLevel(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition-all duration-300 text-lg"
                    required
                    whileFocus={{ scale: 1.02 }}
                  >
                    <option value="">Select activity level</option>
                    <option value="sedentary">Sedentary (little or no exercise)</option>
                    <option value="light">Light (exercise 1-3 days/week)</option>
                    <option value="moderate">Moderate (exercise 3-5 days/week)</option>
                    <option value="active">Active (exercise 6-7 days/week)</option>
                    <option value="very_active">Very Active (hard exercise daily)</option>
                  </motion.select>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="climate" className="block text-gray-700 font-semibold mb-3 text-lg">
                    Climate:
                  </label>
                  <motion.select
                    id="climate"
                    value={climate}
                    onChange={(e) => setClimate(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition-all duration-300 text-lg"
                    required
                    whileFocus={{ scale: 1.02 }}
                  >
                    <option value="">Select climate</option>
                    <option value="cold">Cold Climate</option>
                    <option value="moderate">Moderate Climate</option>
                    <option value="hot">Hot Climate</option>
                    <option value="humid">Humid Climate</option>
                  </motion.select>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                  <h3 className="font-bold text-blue-800 mb-2">Did you know?</h3>
                  <p className="text-blue-700 text-sm">
                    Proper hydration is essential for your body's functions. The human body is about 60% water!
                  </p>
                </div>
              </div>
            </div>
            
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Calculating...</span>
                </div>
              ) : (
                'Calculate Water Intake'
              )}
            </motion.button>
          </form>
        </motion.div>

        {error && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-red-100 border-l-4 border-red-500 p-6 mb-6 rounded-xl"
          >
            <p className="text-red-700 font-medium">{error}</p>
          </motion.div>
        )}

        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl shadow-lg p-8 border border-cyan-200"
          >
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center">
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Recommended Water Intake</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <motion.div 
                className="bg-gradient-to-br from-blue-500 to-cyan-500 p-6 rounded-2xl text-center text-white shadow-lg"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3 className="font-bold mb-2 text-lg">Daily Recommendation</h3>
                <p className="text-4xl font-bold">{results.recommendation.liters} L</p>
                <p className="text-lg">({results.recommendation.glasses} glasses)</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-br from-teal-500 to-green-500 p-6 rounded-2xl text-center text-white shadow-lg"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
              >
                <h3 className="font-bold mb-2 text-lg">Cups per Day</h3>
                <p className="text-4xl font-bold">{results.cups}</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-br from-indigo-500 to-purple-500 p-6 rounded-2xl text-center text-white shadow-lg"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
              >
                <h3 className="font-bold mb-2 text-lg">Intake Schedule</h3>
                <p className="text-lg">{results.schedule}</p>
              </motion.div>
            </div>
            
            <div className="prose max-w-none bg-white p-6 rounded-xl shadow-inner">
              <h3 className="font-bold text-xl text-gray-800 mb-3">Tips for Better Hydration:</h3>
              <div dangerouslySetInnerHTML={{ __html: results.tips }} />
            </div>
            
            <motion.div 
              className="mt-6 p-4 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl border border-blue-200"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-blue-800 font-medium">
                <strong>Disclaimer:</strong> The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
              </p>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default WaterPage;