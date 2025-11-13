// src/pages/PeriodPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const PeriodPage = () => {
  const [lastPeriod, setLastPeriod] = useState('');
  const [cycleLength, setCycleLength] = useState('');
  const [periodLength, setPeriodLength] = useState('');
  const [symptoms, setSymptoms] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const symptomOptions = [
    'Cramps', 'Headache', 'Mood Swings', 'Bloating', 
    'Breast Tenderness', 'Fatigue', 'Acne', 'Food Cravings'
  ];

  const handleSymptomChange = (symptom) => {
    if (symptoms.includes(symptom)) {
      setSymptoms(symptoms.filter(s => s !== symptom));
    } else {
      setSymptoms([...symptoms, symptom]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/period`, {
        lastPeriod: lastPeriod,
        cycleLength: parseInt(cycleLength),
        periodLength: parseInt(periodLength),
        symptoms: symptoms
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to track period data. Please try again.');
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Period Cycle Tracker</h1>
      <p className="text-gray-600 mb-6">
        Track your menstrual cycle for general wellness insights.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="lastPeriod" className="block text-gray-700 font-medium mb-2">
                First Day of Last Period:
              </label>
              <input
                type="date"
                id="lastPeriod"
                value={lastPeriod}
                onChange={(e) => setLastPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="cycleLength" className="block text-gray-700 font-medium mb-2">
                Average Cycle Length (days):
              </label>
              <input
                type="number"
                id="cycleLength"
                value={cycleLength}
                onChange={(e) => setCycleLength(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 28"
                min="21"
                max="35"
                required
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label htmlFor="periodLength" className="block text-gray-700 font-medium mb-2">
              Average Period Length (days):
            </label>
            <input
              type="number"
              id="periodLength"
              value={periodLength}
              onChange={(e) => setPeriodLength(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 5"
              min="2"
              max="10"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Symptoms (Select all that apply):
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {symptomOptions.map((symptom, index) => (
                <label key={index} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={symptoms.includes(symptom)}
                    onChange={() => handleSymptomChange(symptom)}
                    className="form-checkbox h-4 w-4 text-primary-600"
                  />
                  <span className="text-gray-700">{symptom}</span>
                </label>
              ))}
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Tracking...' : 'Track Period'}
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
          <h2 className="text-xl font-semibold mb-4">Period Tracking Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Next Period Expected</h3>
              <p className="text-xl font-bold">{results.nextPeriod}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Fertile Window</h3>
              <p className="text-xl font-bold">{results.fertileWindow}</p>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <h3 className="font-medium mb-2">Predictions & Insights:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.predictions }} />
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

export default PeriodPage;