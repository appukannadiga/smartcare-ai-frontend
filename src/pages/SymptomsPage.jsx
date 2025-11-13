// src/pages/SymptomsPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const SymptomsPage = () => {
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
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/symptoms`, {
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Symptom Checker</h1>
      <p className="text-gray-600 mb-6">
        Describe your symptoms for general wellness guidance. Remember, this is not medical advice.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="symptoms" className="block text-gray-700 font-medium mb-2">
              Describe your symptoms:
            </label>
            <textarea
              id="symptoms"
              rows={4}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Example: Headache, fever, fatigue..."
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Analyze Symptoms'}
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
          <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
          <div className="prose max-w-none">
            <div dangerouslySetInnerHTML={{ __html: results.analysis }} />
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

export default SymptomsPage;