import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mic, Camera, MapPin, User, Image } from 'lucide-react';

const SignUpUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', phone: '', otp: '', location: '', language: 'English', consent: false
  });
  const [step, setStep] = useState(1);

  const handleVoiceInput = (field) => {
    setTimeout(() => {
      setFormData({ ...formData, [field]: 'Voice input captured' });
    }, 2000);
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => navigate('/role-selection')} className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <ArrowLeft size={20} /> Back
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">User Sign Up</h2>
          <p className="text-gray-600 mb-8">Step {step} of 3</p>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                    placeholder="Enter your name"
                  />
                  <button onClick={() => handleVoiceInput('name')} className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                    <Mic size={20} />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                    placeholder="Enter phone number"
                  />
                  <button onClick={() => handleVoiceInput('phone')} className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                    <Mic size={20} />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">OTP Verification</label>
                <input
                  type="text"
                  value={formData.otp}
                  onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                  placeholder="Enter OTP"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Location</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                    placeholder="Enter your location"
                  />
                  <button onClick={() => handleVoiceInput('location')} className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                    <MapPin size={20} />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Preferred Language</label>
                <select
                  value={formData.language}
                  onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Tamil</option>
                  <option>Telugu</option>
                  <option>Bengali</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Profile Picture</label>
                <button className="w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 transition flex items-center justify-center gap-2 text-gray-600">
                  <Image size={24} />
                  Upload Photo
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 text-xl">Biometric Setup</h3>
                <p className="text-gray-700 mb-6">Set up face or fingerprint authentication for secure login</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <button className="py-6 bg-white border-2 border-blue-500 rounded-xl hover:bg-blue-50 transition flex flex-col items-center gap-2">
                    <Camera size={32} className="text-blue-600" />
                    <span className="font-semibold">Face ID</span>
                  </button>
                  <button className="py-6 bg-white border-2 border-blue-500 rounded-xl hover:bg-blue-50 transition flex flex-col items-center gap-2">
                    <User size={32} className="text-blue-600" />
                    <span className="font-semibold">Fingerprint</span>
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-1 w-5 h-5"
                />
                <label className="text-gray-700">
                  I consent to share my information and agree to the terms and conditions of VisionConnect
                </label>
              </div>
            </div>
          )}

          <button
            onClick={handleNext}
            disabled={step === 3 && !formData.consent}
            className="w-full mt-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg transition disabled:opacity-50"
          >
            {step === 3 ? 'Complete Sign Up' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUpUser;
