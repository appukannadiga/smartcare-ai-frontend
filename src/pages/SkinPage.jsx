// src/pages/SkinPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const SkinPage = () => {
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
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/skin`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to analyze skin. Please try again.');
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Skin Analyzer</h1>
      <p className="text-gray-600 mb-6">
        Upload a photo of your skin for analysis of dryness, oiliness, and other characteristics.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Upload Skin Photo:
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
                alt="Skin preview" 
                className="max-w-xs max-h-64 object-contain border border-gray-300 rounded-md"
              />
            </div>
          )}
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Analyze Skin'}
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
          <h2 className="text-xl font-semibold mb-4">Skin Analysis Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Skin Type</h3>
              <p className="text-xl font-bold">{results.skinType}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Moisture Level</h3>
              <p className="text-xl font-bold">{results.moistureLevel}</p>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <h3 className="font-medium mb-2">Analysis:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.analysis }} />
            
            <h3 className="font-medium mb-2 mt-4">Skincare Recommendations:</h3>
            <div dangerouslySetInnerHTML={{ __html: results.recommendations }} />
          </div>
          
          <div className="mt-4 p-4 bg-yellow-50 rounded-md">
            <p className="text-yellow-800">
              <strong>Accuracy Note:</strong> AI skin analysis has limitations. Results are estimates and may not be completely accurate. For specific skin concerns, please consult a dermatologist.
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

export default SkinPage;