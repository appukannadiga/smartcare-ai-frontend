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
        { date: '2023-01-01', mood: 7, note: 'Great day!' },
        { date: '2023-01-02', mood: 5, note: 'Average day' },
        { date: '2023-01-03', mood: 8, note: 'Excellent mood' },
        { date: '2023-01-04', mood: 6, note: 'Tired but okay' },
        { date: '2023-01-05', mood: 4, note: 'Stressful day' },
        { date: '2023-01-06', mood: 7, note: 'Better day' },
        { date: '2023-01-07', mood: 6, note: 'Mixed emotions' },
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
        date: new Date().toISOString().split('T')[0],
        mood: parseInt(mood),
        note: note
      };
      
      setLogs([...logs, newLog]);
      setNote('');
      
      // Update chart with new data
      const updatedLabels = [...logs.map(log => log.date), newLog.date];
      const updatedData = [...logs.map(log => log.mood), newLog.mood];
      
      setChartData({
        labels: updatedLabels,
        datasets: [
          {
            label: 'Mood Level',
            data: updatedData,
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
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
      className="max-w-4xl mx-auto"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Mood Tracker</h1>
      <p className="text-gray-600 mb-6">
        Track your mood daily and visualize your emotional patterns over time.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Log Your Mood</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Mood Level (1-10):
              </label>
              <div className="flex items-center space-x-4">
                <span>1</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="w-full"
                />
                <span>10</span>
              </div>
              <div className="text-center mt-2">
                <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                  {mood === '1' ? 'Very Bad' : 
                   mood === '2' ? 'Bad' : 
                   mood === '3' ? 'Poor' : 
                   mood === '4' ? 'Below Average' : 
                   mood === '5' ? 'Neutral' : 
                   mood === '6' ? 'Above Average' : 
                   mood === '7' ? 'Good' : 
                   mood === '8' ? 'Great' : 
                   mood === '9' ? 'Excellent' : 'Fantastic'}
                </span>
              </div>
            </div>
            
            <div className="mb-4">
              <label htmlFor="note" className="block text-gray-700 font-medium mb-2">
                Note (Optional):
              </label>
              <textarea
                id="note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="How are you feeling today?"
              />
            </div>
            
            <button
              type="submit"
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              Save Mood
            </button>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          {chartData && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Weekly Mood Graph</h2>
              <Line data={chartData} options={options} />
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">Recent Mood Logs</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mood</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Note</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {logs.slice(-5).reverse().map((log, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{log.mood}/10</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{log.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded-md">
        <p className="text-blue-800">
          <strong>Disclaimer:</strong> The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
        </p>
      </div>
    </motion.div>
  );
};

export default MoodPage;