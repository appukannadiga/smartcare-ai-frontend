// src/pages/ReportPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const ReportPage = () => {
  const [reportData, setReportData] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    allergies: '',
    medications: '',
    symptoms: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setReportData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE}/report`, 
        reportData, 
        { 
          responseType: 'blob' // Important for receiving PDF as binary data
        }
      );
      
      // Create a blob from the PDF data
      const blob = new Blob([response.data], { type: 'application/pdf' });
      
      // Create a download link
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', `health-report-${reportData.date}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      setError('Failed to generate report. Please try again.');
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Health Report Generator</h1>
      <p className="text-gray-600 mb-6">
        Generate a personalized health report in PDF format.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                Full Name:
              </label>
              <input
                type="text"
                id="name"
                value={reportData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Your full name"
                required
              />
            </div>
            
            <div>
              <label htmlFor="date" className="block text-gray-700 font-medium mb-2">
                Report Date:
              </label>
              <input
                type="date"
                id="date"
                value={reportData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label htmlFor="age" className="block text-gray-700 font-medium mb-2">
                Age:
              </label>
              <input
                type="number"
                id="age"
                value={reportData.age}
                onChange={(e) => handleChange('age', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 30"
                min="1"
                max="120"
                required
              />
            </div>
            
            <div>
              <label htmlFor="gender" className="block text-gray-700 font-medium mb-2">
                Gender:
              </label>
              <select
                id="gender"
                value={reportData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="height" className="block text-gray-700 font-medium mb-2">
                Height (cm):
              </label>
              <input
                type="number"
                id="height"
                value={reportData.height}
                onChange={(e) => handleChange('height', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 170"
                min="50"
                max="300"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="weight" className="block text-gray-700 font-medium mb-2">
                Weight (kg):
              </label>
              <input
                type="number"
                id="weight"
                value={reportData.weight}
                onChange={(e) => handleChange('weight', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., 70"
                min="1"
                max="500"
                step="0.1"
                required
              />
            </div>
            
            <div>
              <label htmlFor="allergies" className="block text-gray-700 font-medium mb-2">
                Allergies (Optional):
              </label>
              <input
                type="text"
                id="allergies"
                value={reportData.allergies}
                onChange={(e) => handleChange('allergies', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., peanut, penicillin..."
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label htmlFor="medications" className="block text-gray-700 font-medium mb-2">
              Current Medications (Optional):
            </label>
            <textarea
              id="medications"
              rows={2}
              value={reportData.medications}
              onChange={(e) => handleChange('medications', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., Aspirin 100mg daily, Metformin 500mg..."
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="symptoms" className="block text-gray-700 font-medium mb-2">
              Current Symptoms (Optional):
            </label>
            <textarea
              id="symptoms"
              rows={3}
              value={reportData.symptoms}
              onChange={(e) => handleChange('symptoms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Describe any symptoms you're currently experiencing..."
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Generating Report...' : 'Generate Health Report (PDF)'}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="p-4 bg-blue-50 rounded-md">
        <p className="text-blue-800">
          <strong>Disclaimer:</strong> The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
        </p>
      </div>
    </motion.div>
  );
};

export default ReportPage;