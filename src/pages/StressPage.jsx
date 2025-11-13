// src/pages/StressPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const StressPage = () => {
  const [answers, setAnswers] = useState({
    q1: 0, q2: 0, q3: 0, q4: 0, q5: 0,
    q6: 0, q7: 0, q8: 0, q9: 0, q10: 0
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const questions = [
    "How often have you been upset because of something that happened unexpectedly?",
    "How often have you felt that you were unable to control the important things in your life?",
    "How often have you felt nervous and stressed?",
    "How often have you felt confident about your ability to handle your personal problems?",
    "How often have you felt that things were going your way?",
    "How often have you found that you could not cope with all the things that you had to do?",
    "How often have you been able to control irritations in your life?",
    "How often have you felt that you were on top of things?",
    "How often have you been angered because of things that were outside of your control?",
    "How often have you felt difficulties were piling up so high that you could not overcome them?"
  ];

  const handleAnswerChange = (question, value) => {
    setAnswers(prev => ({
      ...prev,
      [question]: parseInt(value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/stress`, {
        answers: answers
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to analyze stress levels. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const totalScore = Object.values(answers).reduce((sum, val) => sum + parseInt(val), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Stress Analyzer</h1>
      <p className="text-gray-600 mb-6">
        Answer these questions to assess your stress levels. This is for general wellness guidance only.
      </p>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {questions.map((question, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                <p className="font-medium text-gray-700 mb-3">
                  {index + 1}. {question}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[0, 1, 2, 3, 4].map(option => (
                    <label key={option} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name={`q${index + 1}`}
                        value={option}
                        onChange={(e) => handleAnswerChange(`q${index + 1}`, e.target.value)}
                        className="form-radio h-4 w-4 text-primary-600"
                      />
                      <span className="text-gray-700">
                        {option === 0 ? 'Never' : 
                         option === 1 ? 'Almost Never' : 
                         option === 2 ? 'Sometimes' : 
                         option === 3 ? 'Fairly Often' : 'Very Often'}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-700">
              Current Score: <span className="font-bold">{totalScore}</span>
              <span className="ml-4">
                {totalScore <= 10 ? 'Low Stress' : 
                 totalScore <= 20 ? 'Moderate Stress' : 
                 totalScore <= 30 ? 'High Stress' : 'Very High Stress'}
              </span>
            </p>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="mt-6 bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Analyze Stress Levels'}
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
          <h2 className="text-xl font-semibold mb-4">Stress Analysis Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-medium mb-2">Stress Level</h3>
              <div className="text-4xl font-bold text-center py-4 rounded-lg bg-gray-100">
                {results.level}
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-2">Score</h3>
              <div className="text-4xl font-bold text-center py-4 rounded-lg bg-gray-100">
                {results.score}/40
              </div>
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

export default StressPage;