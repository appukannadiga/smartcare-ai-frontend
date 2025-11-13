// src/pages/WellnessPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const WellnessPage = () => {
  const [stressor, setStressor] = useState('');
  const [mood, setMood] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/wellness`, {
        stressor: stressor,
        mood: mood
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to get wellness support. Please try again.');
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Emotional Wellness Companion</h1>
      <p className="text-gray-600 mb-6">
        Get support and guidance for emotional wellness and stress management.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="stressor" className="block text-gray-700 font-medium mb-2">
              What's currently causing you stress or concern?
            </label>
            <textarea
              id="stressor"
              rows={3}
              value={stressor}
              onChange={(e) => setStressor(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Describe what's affecting your emotional well-being..."
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="mood" className="block text-gray-700 font-medium mb-2">
              How would you describe your current mood?
            </label>
            <select
              id="mood"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="">Select your mood</option>
              <option value="anxious">Anxious</option>
              <option value="sad">Sad</option>
              <option value="overwhelmed">Overwhelmed</option>
              <option value="stressed">Stressed</option>
              <option value="tired">Tired</option>
              <option value="neutral">Neutral</option>
              <option value="calm">Calm</option>
              <option value="happy">Happy</option>
              <option value="energized">Energized</option>
            </select>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Providing Support...' : 'Get Wellness Support'}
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
          <h2 className="text-xl font-semibold mb-4">Wellness Support</h2>
          
          <div className="prose max-w-none">
            <div dangerouslySetInnerHTML={{ __html: results.support }} />
          </div>
          
          <div className="mt-6 p-4 bg-green-50 rounded-md">
            <h3 className="font-bold text-green-800 mb-2">Wellness Tips:</h3>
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

export default WellnessPage;