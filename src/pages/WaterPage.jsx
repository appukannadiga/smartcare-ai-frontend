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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Water Intake Calculator</h1>
      <p className="text-gray-600 mb-6">
        Calculate your recommended daily water intake based on your profile.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="weight" className="block text-gray-700 font-medium mb-2">
                Weight (kg):
              </label>
              <input
                type="number"
                id="weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 70"
                min="1"
                max="300"
                step="0.1"
                required
              />
            </div>
            
            <div>
              <label htmlFor="activityLevel" className="block text-gray-700 font-medium mb-2">
                Activity Level:
              </label>
              <select
                id="activityLevel"
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select activity level</option>
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Light (exercise 1-3 days/week)</option>
                <option value="moderate">Moderate (exercise 3-5 days/week)</option>
                <option value="active">Active (exercise 6-7 days/week)</option>
                <option value="very_active">Very Active (hard exercise daily)</option>
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <label htmlFor="climate" className="block text-gray-700 font-medium mb-2">
              Climate:
            </label>
            <select
              id="climate"
              value={climate}
              onChange={(e) => setClimate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="">Select climate</option>
              <option value="cold">Cold Climate</option>
              <option value="moderate">Moderate Climate</option>
              <option value="hot">Hot Climate</option>
              <option value="humid">Humid Climate</option>
            </select>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Calculating...' : 'Calculate Water Intake'}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {results && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Recommended Water Intake</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <h3 className="font-medium mb-1">Daily Recommendation</h3>
              <p className="text-2xl font-bold text-blue-700">{results.recommendation.liters} L</p>
              <p className="text-sm text-blue-600">({results.recommendation.glasses} glasses)</p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <h3 className="font-medium mb-1">Cups per Day</h3>
              <p className="text-2xl font-bold text-green-700">{results.cups}</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <h3 className="font-medium mb-1">Intake Schedule</h3>
              <p className="text-sm text-purple-700">{results.schedule}</p>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <h3 className="font-medium mb-2">Tips for Better Hydration:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.tips }} />
          </div>
          
          <div className="mt-4 p-4 bg-blue-50 rounded-md">
            <p className="text-blue-800">
              <strong>Disclaimer:</strong> The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default WaterPage;