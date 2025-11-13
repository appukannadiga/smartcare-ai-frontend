import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Disclaimer from './components/Disclaimer';

// Import all feature pages
import SymptomsPage from './pages/SymptomsPage';
import MedicinePage from './pages/MedicinePage';
import DietPage from './pages/DietPage';
import MoodPage from './pages/MoodPage';
import ChatPage from './pages/ChatPage';
import FitnessPage from './pages/FitnessPage';
import SleepPage from './pages/SleepPage';
import StressPage from './pages/StressPage';
import PeriodPage from './pages/PeriodPage';
import WaterPage from './pages/WaterPage';
import SkinPage from './pages/SkinPage';
import CaloriesPage from './pages/CaloriesPage';
import InteractionsPage from './pages/InteractionsPage';
import FirstAidPage from './pages/FirstAidPage';
import WellnessPage from './pages/WellnessPage';
import RecipesPage from './pages/RecipesPage';
import EmergencyPage from './pages/EmergencyPage';
import ReportPage from './pages/ReportPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <Navbar />
        <Disclaimer />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={
              <div className="text-center py-12">
                <div className="animate-bounce mb-8">
                  <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                    SmartCare AI
                  </h1>
                </div>
                <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                  Your comprehensive health and wellness companion with AI-powered insights
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                  {[
                    { path: '/symptoms', title: 'Symptom Checker', color: 'from-red-400 to-pink-400' },
                    { path: '/medicine', title: 'Medicine Info', color: 'from-blue-400 to-cyan-400' },
                    { path: '/diet', title: 'Diet Planner', color: 'from-green-400 to-emerald-400' },
                    { path: '/mood', title: 'Mood Tracker', color: 'from-purple-400 to-indigo-400' },
                    { path: '/chat', title: 'AI Chat', color: 'from-yellow-400 to-orange-400' },
                    { path: '/fitness', title: 'Fitness Plan', color: 'from-pink-400 to-rose-400' }
                  ].map((feature, index) => (
                    <a
                      key={index}
                      href={feature.path}
                      className={`bg-gradient-to-r ${feature.color} p-6 rounded-xl text-white font-semibold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl animate-pulse`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {feature.title}
                    </a>
                  ))}
                </div>
              </div>
            } />
            <Route path="/symptoms" element={<SymptomsPage />} />
            <Route path="/medicine" element={<MedicinePage />} />
            <Route path="/diet" element={<DietPage />} />
            <Route path="/mood" element={<MoodPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/fitness" element={<FitnessPage />} />
            <Route path="/sleep" element={<SleepPage />} />
            <Route path="/stress" element={<StressPage />} />
            <Route path="/period" element={<PeriodPage />} />
            <Route path="/water" element={<WaterPage />} />
            <Route path="/skin" element={<SkinPage />} />
            <Route path="/calories" element={<CaloriesPage />} />
            <Route path="/interactions" element={<InteractionsPage />} />
            <Route path="/firstaid" element={<FirstAidPage />} />
            <Route path="/wellness" element={<WellnessPage />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;