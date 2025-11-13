// src/pages/EmergencyPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const EmergencyPage = () => {
  const [symptoms, setSymptoms] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/emergency`, {
        symptoms: symptoms
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to analyze symptoms. Please try again.');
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Emergency Red-Flag Checker</h1>
      <p className="text-gray-600 mb-6">
        Describe symptoms to check for potential emergency warning signs. For actual emergencies, call emergency services immediately.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="symptoms" className="block text-gray-700 font-medium mb-2">
              Describe symptoms:
            </label>
            <textarea
              id="symptoms"
              rows={4}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Example: Severe chest pain, difficulty breathing, sudden weakness..."
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Checking...' : 'Check for Emergency Signs'}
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
          <h2 className="text-xl font-semibold mb-4">Emergency Assessment</h2>
          
          {results.emergency ? (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <h3 className="font-bold text-red-800 text-lg mb-2">⚠️ EMERGENCY WARNING</h3>
              <p className="text-red-700 mb-3">{results.warning}</p>
              <p className="text-red-700 font-bold">
                Call emergency services immediately or go to the nearest emergency room.
              </p>
            </div>
          ) : (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-bold text-green-800 text-lg mb-2">✓ No Immediate Emergency Signs Detected</h3>
              <p className="text-green-700">{results.warning}</p>
            </div>
          )}
          
          <div className="prose max-w-none">
            <h3 className="font-medium mb-2">Assessment Details:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.details }} />
          </div>
          
          <div className="mt-4 p-4 bg-yellow-50 rounded-md">
            <p className="text-yellow-800">
              <strong>Important:</strong> This tool is for informational purposes only and cannot replace professional medical evaluation. When in doubt, seek immediate medical attention.
            </p>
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

export default EmergencyPage;