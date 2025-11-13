// src/pages/FirstAidPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const FirstAidPage = () => {
  const [condition, setCondition] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/firstaid`, {
        condition: condition
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to retrieve first aid information. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const emergencyConditions = [
    'Chest pain', 'Difficulty breathing', 'Severe bleeding', 
    'Severe allergic reaction', 'Stroke symptoms', 'Severe burns',
    'Head injury', 'Seizure', 'Poisoning', 'Unconsciousness'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-6">First-Aid Guide</h1>
      <p className="text-gray-600 mb-6">
        Get information on basic first-aid procedures. For emergencies, call local emergency services.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="condition" className="block text-gray-700 font-medium mb-2">
              Describe the condition or injury:
            </label>
            <input
              type="text"
              id="condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., minor cut, burn, sprain..."
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Retrieving Information...' : 'Get First-Aid Info'}
          </button>
        </form>
      </div>

      {emergencyConditions.some(emergency => condition.toLowerCase().includes(emergency.toLowerCase())) && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <p className="text-red-700">
            <strong>EMERGENCY:</strong> If you're experiencing any of the following conditions, call emergency services immediately: {emergencyConditions.join(', ')}
          </p>
        </div>
      )}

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
          <h2 className="text-xl font-semibold mb-4">First-Aid Information</h2>
          
          <div className="prose max-w-none">
            <div dangerouslySetInnerHTML={{ __html: results.information }} />
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 rounded-md">
            <h3 className="font-bold text-yellow-800 mb-2">Important Reminders:</h3>
            <ul className="list-disc pl-5 text-yellow-700 space-y-1">
              <li>First-aid is not a substitute for professional medical care</li>
              <li>Always seek immediate medical attention for serious injuries</li>
              <li>Call emergency services if condition worsens or you're unsure</li>
              <li>Keep a well-stocked first-aid kit at home and in your car</li>
            </ul>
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

export default FirstAidPage;