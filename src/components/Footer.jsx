// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">SmartCare AI</h3>
            <p className="text-gray-300">
              Your comprehensive health and wellness companion. Providing general wellness guidance only.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/symptoms" className="text-gray-300 hover:text-white">Symptoms</a></li>
              <li><a href="/medicine" className="text-gray-300 hover:text-white">Medicine</a></li>
              <li><a href="/diet" className="text-gray-300 hover:text-white">Diet</a></li>
              <li><a href="/mood" className="text-gray-300 hover:text-white">Mood</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Important Notice</h3>
            <p className="text-gray-300 text-sm">
              The information provided is general wellness guidance only and is NOT medical advice, 
              diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} SmartCare AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;