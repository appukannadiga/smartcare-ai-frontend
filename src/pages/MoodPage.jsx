// src/pages/MoodPage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MoodPage = () => {
  const [mood, setMood] = useState(5);
  const [note, setNote] = useState('');
  const [logs, setLogs] = useState([]);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchMoodLogs();
  }, []);

  const fetchMoodLogs = async () => {
    try {
      // For now, we'll create mock data for the chart
      // In a real implementation, you would fetch from Firestore
      const mockLogs = [
        { date: 'Today', mood: 7, note: 'Great day!' },
        { date: 'Yesterday', mood: 5, note: 'Average day' },
        { date: '2 days ago', mood: 8, note: 'Excellent mood' },
        { date: '3 days ago', mood: 6, note: 'Tired but okay' },
        { date: '4 days ago', mood: 4, note: 'Stressful day' },
        { date: '5 days ago', mood: 7, note: 'Better day' },
        { date: '6 days ago', mood: 6, note: 'Mixed emotions' },
      ];
      
      setLogs(mockLogs);

      // Prepare chart data
      const labels = mockLogs.map(log => log.date);
      const data = mockLogs.map(log => log.mood);

      setChartData({
        labels,
        datasets: [
          {
            label: 'Mood Level',
            data,
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.4,
          },
        ],
      });
    } catch (err) {
      console.error('Failed to fetch mood logs');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // For now, just add to local state
      // In a real implementation, you would save to Firestore
      const newLog = {
        date: 'Just now',
        mood: parseInt(mood),
        note: note
      };
      
      setLogs([newLog, ...logs.slice(0, 6)]); // Keep only 7 most recent
      setNote('');
      
      // Update chart with new data
      const updatedLabels = [newLog.date, ...logs.slice(0, 6).map(log => log.date)];
      const updatedData = [newLog.mood, ...logs.slice(0, 6).map(log => log.mood)];
      
      setChartData({
        labels: updatedLabels,
        datasets: [
          {
            label: 'Mood Level',
            data: updatedData,
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.4,
          },
        ],
      });
    } catch (err) {
      console.error('Failed to save mood log');
    }
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Weekly Mood Tracking',
      },
    },
    scales: {
      y: {
        min: 1,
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
      className="max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl shadow-2xl p-8 mb-8"
      >
        <div className="text-center mb-8">
          <motion.h1 
            className="text-4xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Mood Tracker
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Track your mood daily and visualize your emotional patterns over time.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Log Your Mood</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-4 text-lg">
                  Mood Level (1-10):
                </label>
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <span className="text-2xl font-bold text-gray-600">1</span>
                  <motion.input
                    type="range"
                    min="1"
                    max="10"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full max-w-md h-3 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 rounded-lg appearance-none cursor-pointer"
                    whileFocus={{ scale: 1.05 }}
                  />
                  <span className="text-2xl font-bold text-gray-600">10</span>
                </div>
                <div className="text-center mt-4">
                  <motion.span 
                    className="inline-block px-6 py-3 rounded-full text-lg font-bold bg-gradient-to-r from-red-400 to-green-400 text-white shadow-lg"
                    animate={{ 
                      backgroundColor: [
                        mood <= 3 ? '#dc2626' : mood <= 6 ? '#f59e0b' : '#10b981'
                      ]
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {mood === '1' ? ' 😞 Very Bad' : 
                     mood === '2' ? ' 😟 Bad' : 
                     mood === '3' ? ' 😕 Poor' : 
                     mood === '4' ? ' 🙁 Below Average' : 
                     mood === '5' ? ' 😐 Neutral' : 
                     mood === '6' ? ' 🙂 Above Average' : 
                     mood === '7' ? ' 😊 Good' : 
                     mood === '8' ? ' 😄 Great' : 
                     mood === '9' ? ' 😁 Excellent' : ' 😍 Fantastic'}
                  </motion.span>
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="note" className="block text-gray-700 font-semibold mb-3 text-lg">
                  Note (Optional):
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-300 focus:border-green-500 transition-all duration-300"
                  placeholder="How are you feeling today?"
                />
              </div>
              
              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Save Mood
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Weekly Mood Graph</h2>
            {chartData && (
              <Line data={chartData} options={options} />
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6 mt-8"
        >
          <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Recent Mood Logs</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-green-100 to-blue-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Mood</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Note</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {logs.map((log, index) => (
                  <motion.tr 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{log.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">{log.mood}/10</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{log.note}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div 
          className="mt-6 p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl border border-blue-200"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-blue-800 text-center font-medium">
            <strong>Disclaimer:</strong> The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default MoodPage;