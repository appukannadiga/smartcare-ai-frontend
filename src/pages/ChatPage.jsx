// src/pages/ChatPage.jsx
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = { text: inputMessage, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE}/chat`, {
        message: inputMessage
      });

      const botMessage = { text: response.data.response, sender: 'bot', timestamp: new Date() };
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      const errorMessage = { text: 'Sorry, I encountered an error. Please try again.', sender: 'bot', timestamp: new Date() };
      setMessages(prev => [...prev, errorMessage]);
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
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-2xl p-8 h-[70vh]"
      >
        <div className="text-center mb-6">
          <motion.h1 
            className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-3"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            AI Health Assistant
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Chat with our AI assistant for general wellness guidance
          </motion.p>
        </div>

        <div className="bg-white rounded-xl shadow-lg flex flex-col h-[calc(70vh-150px)]">
          <div className="flex-1 overflow-y-auto p-4" style={{ maxHeight: 'calc(70vh - 180px)' }}>
            {messages.length === 0 ? (
              <motion.div 
                className="text-center py-12 text-gray-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="text-6xl mb-4">💬</div>
                <p className="text-xl">Start a conversation with our health assistant</p>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <motion.div 
                    key={index} 
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div 
                      className={`max-w-xs lg:max-w-md px-5 py-3 rounded-2xl ${
                        msg.sender === 'user' 
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                          : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      } shadow-lg`}
                    >
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <motion.div 
                    className="flex justify-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-3 rounded-2xl max-w-xs shadow-lg">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <motion.div 
            className="border-t border-gray-200 p-4 bg-gray-50 rounded-b-xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <form onSubmit={handleSendMessage} className="flex space-x-3">
              <motion.input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your health question here..."
                className="flex-1 px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300"
                disabled={loading}
                whileFocus={{ scale: 1.01 }}
              />
              <motion.button
                type="submit"
                disabled={loading || !inputMessage.trim()}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send
              </motion.button>
            </form>
            <div className="mt-2 text-xs text-gray-500 text-center">
              For medical emergencies, please contact your local emergency services.
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="mt-4 p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl border border-blue-200"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-blue-800 text-center font-medium">
            <strong>Disclaimer:</strong> The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for medical concerns.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ChatPage;