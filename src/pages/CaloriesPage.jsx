// src/pages/CaloriesPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const CaloriesPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/calories`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to analyze calories. Please try again.');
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Food Calorie Estimator</h1>
      <p className="text-gray-600 mb-6">
        Upload a photo of your food to estimate calories. This is for general wellness guidance only.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Upload Food Photo:
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
          
          {imagePreview && (
            <div className="mb-4">
              <h3 className="font-medium mb-2">Image Preview:</h3>
              <img 
                src={imagePreview} 
                alt="Food preview" 
                className="max-w-xs max-h-64 object-contain border border-gray-300 rounded-md"
              />
            </div>
          )}
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Estimating Calories...' : 'Estimate Calories'}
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
          <h2 className="text-xl font-semibold mb-4">Calorie Estimation Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <h3 className="font-medium mb-1">Estimated Calories</h3>
              <p className="text-2xl font-bold text-blue-700">{results.calories} kcal</p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <h3 className="font-medium mb-1">Food Item</h3>
              <p className="text-lg font-bold text-green-700">{results.foodItem}</p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <h3 className="font-medium mb-1">Confidence</h3>
              <p className="text-lg font-bold text-purple-700">{results.confidence}%</p>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <h3 className="font-medium mb-2">Estimation Details:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.details }} />
            
            <h3 className="font-medium mb-2 mt-4">Nutritional Insights:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.nutrition }} />
          </div>
          
          <div className="mt-4 p-4 bg-yellow-50 rounded-md">
            <p className="text-yellow-800">
              <strong>Accuracy Note:</strong> AI calorie estimation has limitations. Results are estimates and may not be completely accurate. For precise nutritional tracking, consider using specific food tracking apps or consulting nutrition labels.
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

export default CaloriesPage;