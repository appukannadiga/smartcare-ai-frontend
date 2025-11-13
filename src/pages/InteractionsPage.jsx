// src/pages/InteractionsPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const InteractionsPage = () => {
  const [medicines, setMedicines] = useState([{ name: '', dosage: '' }]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '' }]);
  };

  const removeMedicine = (index) => {
    if (medicines.length > 1) {
      const newMedicines = medicines.filter((_, i) => i !== index);
      setMedicines(newMedicines);
    }
  };

  const updateMedicine = (index, field, value) => {
    const newMedicines = [...medicines];
    newMedicines[index][field] = value;
    setMedicines(newMedicines);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/interactions`, {
        medicines: medicines.filter(med => med.name.trim() !== '')
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to check medicine interactions. Please try again.');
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Medicine Interaction Checker</h1>
      <p className="text-gray-600 mb-6">
        Check potential interactions between medicines. This is for informational purposes only.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Medicines to Check:
            </label>
            
            {medicines.map((medicine, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3 p-4 border border-gray-200 rounded-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Medicine Name:
                  </label>
                  <input
                    type="text"
                    value={medicine.name}
                    onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="e.g., Aspirin"
                    required
                  />
                </div>
                
                <div className="flex items-end">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Dosage (Optional):
                    </label>
                    <input
                      type="text"
                      value={medicine.dosage}
                      onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="e.g., 100mg"
                    />
                  </div>
                  
                  {medicines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMedicine(index)}
                      className="ml-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            <button
              type="button"
              onClick={addMedicine}
              className="bg-gray-200 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              + Add Another Medicine
            </button>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Checking Interactions...' : 'Check Interactions'}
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
          <h2 className="text-xl font-semibold mb-4">Interaction Check Results</h2>
          
          {results.interactions.length > 0 ? (
            <div>
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <h3 className="font-bold text-red-800 text-lg mb-2">⚠️ Potential Interactions Found</h3>
                <ul className="list-disc pl-5 text-red-700">
                  {results.interactions.map((interaction, index) => (
                    <li key={index} className="mb-2">{interaction}</li>
                  ))}
                </ul>
              </div>
              
              <div className="prose max-w-none">
                <h3 className="font-medium mb-2">Detailed Analysis:</h3>
                <div dangerouslySetInnerHTML={{ __html: results.analysis }} />
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-bold text-green-800 text-lg mb-2">✓ No Major Interactions Detected</h3>
                <p className="text-green-700">Based on the information provided, no significant interactions were detected.</p>
              </div>
              
              <div className="prose max-w-none">
                <h3 className="font-medium mb-2">Information Provided:</h3>
                <div dangerouslySetInnerHTML={{ __html: results.info }} />
              </div>
            </div>
          )}
          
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

export default InteractionsPage;