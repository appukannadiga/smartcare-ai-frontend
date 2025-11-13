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
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Disclaimer />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<div className="text-center py-12">
              <h1 className="text-4xl font-bold text-primary-700 mb-4">SmartCare AI</h1>
              <p className="text-lg text-gray-600">Your comprehensive health and wellness companion</p>
            </div>} />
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