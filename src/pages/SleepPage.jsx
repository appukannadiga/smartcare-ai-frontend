// src/pages/SleepPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const SleepPage = () => {
  const [sleepHours, setSleepHours] = useState('');
  const [sleepQuality, setSleepQuality] = useState(5);
  const [bedtime, setBedtime] = useState('');
  const [wakeTime, setWakeTime] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/sleep`, {
        sleepHours: parseFloat(sleepHours),
        sleepQuality: parseInt(sleepQuality),
        bedtime: bedtime,
        wakeTime: wakeTime
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to analyze sleep data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const chartData = results ? {
    labels: ['Sleep Score'],
    datasets: [
      {
        label: 'Score (1-10)',
        data: [results.score],
        backgroundColor: results.score >= 7 ? 'rgba(75, 192, 192, 0.2)' : 
                         results.score >= 5 ? 'rgba(255, 159, 64, 0.2)' : 'rgba(255, 99, 132, 0.2)',
        borderColor: results.score >= 7 ? 'rgb(75, 192, 192)' : 
                     results.score >= 5 ? 'rgb(255, 159, 64)' : 'rgb(255, 99, 132)',
        borderWidth: 1,
      },
    ],
  } : null;

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Sleep Score',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Sleep Analysis</h1>
      <p className="text-gray-600 mb-6">
        Analyze your sleep patterns and get tips for better sleep.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="sleepHours" className="block text-gray-700 font-medium mb-2">
                Hours of Sleep:
              </label>
              <input
                type="number"
                id="sleepHours"
                value={sleepHours}
                onChange={(e) => setSleepHours(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 7.5"
                min="1"
                max="16"
                step="0.5"
                required
              />
            </div>
            
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Sleep Quality (1-10):
              </label>
              <div className="flex items-center space-x-4">
                <span>1</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={sleepQuality}
                  onChange={(e) => setSleepQuality(e.target.value)}
                  className="w-full"
                />
                <span>10</span>
              </div>
              <div className="text-center mt-2">
                <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                  {sleepQuality}
                </span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="bedtime" className="block text-gray-700 font-medium mb-2">
                Bedtime:
              </label>
              <input
                type="time"
                id="bedtime"
                value={bedtime}
                onChange={(e) => setBedtime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            
            <div>
              <label htmlFor="wakeTime" className="block text-gray-700 font-medium mb-2">
                Wake Time:
              </label>
              <input
                type="time"
                id="wakeTime"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Analyze Sleep'}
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
          <h2 className="text-xl font-semibold mb-4">Sleep Analysis Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-medium mb-2">Sleep Score</h3>
              <div className="text-4xl font-bold text-center py-4 rounded-lg bg-gray-100">
                {results.score}/10
              </div>
              <div className="text-center mt-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  results.score >= 7 ? 'bg-green-100 text-green-800' : 
                  results.score >= 5 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                }`}>
                  {results.score >= 7 ? 'Good' : results.score >= 5 ? 'Fair' : 'Poor'}
                </span>
              </div>
            </div>
            
            <div>
              {chartData && <Bar data={chartData} options={options} />}
            </div>
          </div>
          
          <div className="prose max-w-none">
            <h3 className="font-medium mb-2">Recommendations:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.recommendations }} />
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

export default SleepPage;