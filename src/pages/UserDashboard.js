import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, Calendar, MapPin, FileText, Send, Eye, LogOut, Clock, Share2 } from 'lucide-react';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ date: '', location: '', purpose: '', area: '', totalTime: '' });
  const [isListening, setIsListening] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';
      setRecognition(recognitionInstance);
    }
  }, []);

  const handleVoiceInput = (field) => {
    if (!recognition) {
      alert('Speech recognition not supported in this browser');
      return;
    }

    if (isListening) {
      recognition.stop();
      return;
    }

    setIsListening(field);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setFormData({ ...formData, [field]: transcript });
      setIsListening(null);
    };

    recognition.onerror = () => {
      setIsListening(null);
    };

    recognition.onend = () => {
      setIsListening(null);
    };

    try {
      recognition.start();
    } catch (error) {
      setIsListening(null);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleShareDetails = () => {
    const message = `Travel Request Details:\n\nDate: ${formData.date}\nLocation: ${formData.location}\nDestination: ${formData.area}\nPurpose: ${formData.purpose}\nTotal Time: ${formData.totalTime}\n\nShared via VisionConnect`;
    
    if (navigator.share) {
      navigator.share({
        title: 'VisionConnect Travel Request',
        text: message
      });
    } else {
      alert(message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <Eye className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
          </div>
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-3">Raise a Request</h2>
          <p className="text-center text-gray-600 mb-8 text-lg">Please fill all details to connect with a volunteer</p>

          <div className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-gray-900 font-bold mb-3 text-xl">
                <Calendar size={28} className="text-blue-600" />
                Date & Time
              </label>
              <div className="flex gap-2">
                <input
                  type="datetime-local"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                />
                <button
                  onClick={() => handleVoiceInput('date')}
                  className={`px-6 py-4 rounded-xl transition ${
                    isListening === 'date' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <Mic size={24} />
                </button>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-900 font-bold mb-3 text-xl">
                <MapPin size={28} className="text-blue-600" />
                Location
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter pickup location"
                  className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                />
                <button
                  onClick={() => handleVoiceInput('location')}
                  className={`px-6 py-4 rounded-xl transition ${
                    isListening === 'location' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <Mic size={24} />
                </button>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-900 font-bold mb-3 text-xl">
                <FileText size={28} className="text-blue-600" />
                Purpose
              </label>
              <div className="flex gap-2">
                <textarea
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  placeholder="Describe your travel purpose (e.g., Examination, Hospital visit)"
                  rows="3"
                  className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                />
                <button
                  onClick={() => handleVoiceInput('purpose')}
                  className={`px-6 py-4 rounded-xl transition ${
                    isListening === 'purpose' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <Mic size={24} />
                </button>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-900 font-bold mb-3 text-xl">
                <MapPin size={28} className="text-blue-600" />
                Destination Area
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  placeholder="Enter destination area"
                  className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                />
                <button
                  onClick={() => handleVoiceInput('area')}
                  className={`px-6 py-4 rounded-xl transition ${
                    isListening === 'area' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <Mic size={24} />
                </button>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-900 font-bold mb-3 text-xl">
                <Clock size={28} className="text-blue-600" />
                Total Time
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.totalTime}
                  onChange={(e) => setFormData({ ...formData, totalTime: e.target.value })}
                  placeholder="Enter estimated time (e.g., 2 hours)"
                  className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                />
                <button
                  onClick={() => handleVoiceInput('totalTime')}
                  className={`px-6 py-4 rounded-xl transition ${
                    isListening === 'totalTime' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <Mic size={24} />
                </button>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="mt-8 space-y-4">
              <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center">
                <p className="text-green-700 font-bold text-xl">✓ Request Submitted Successfully!</p>
                <p className="text-green-600 mt-2">Please wait while we connect you with a volunteer...</p>
              </div>
              <button
                onClick={handleShareDetails}
                className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-xl rounded-xl hover:shadow-2xl transition transform hover:scale-105 flex items-center justify-center gap-3"
              >
                <Share2 size={24} />
                Share Details with Relatives
              </button>
            </div>
          ) : (
            <button
              onClick={handleSubmit}
              className="w-full mt-8 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xl rounded-xl hover:shadow-2xl transition transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <Send size={24} />
              Submit Request
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
