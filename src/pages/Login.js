import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Fingerprint, Eye } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState('biometric');
  const [phone, setPhone] = useState('');

  const [userType, setUserType] = useState('user');

  const handleBiometricLogin = (type) => {
    if (userType === 'user') {
      navigate('/user-dashboard');
    } else {
      navigate('/volunteer-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <button onClick={() => navigate('/')} className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <Eye className="text-white" size={32} />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-center text-gray-600 mb-4">Login to VisionConnect</p>

          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setUserType('user')}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${userType === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              User
            </button>
            <button
              onClick={() => setUserType('volunteer')}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${userType === 'volunteer' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              Volunteer
            </button>
          </div>

          <div className="flex gap-2 mb-8">
            <button
              onClick={() => setLoginMethod('biometric')}
              className={`flex-1 py-3 rounded-xl font-semibold transition ${
                loginMethod === 'biometric' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Biometric
            </button>
            <button
              onClick={() => setLoginMethod('phone')}
              className={`flex-1 py-3 rounded-xl font-semibold transition ${
                loginMethod === 'phone' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Phone
            </button>
          </div>

          {loginMethod === 'biometric' ? (
            <div className="space-y-4">
              <button
                onClick={() => handleBiometricLogin('Face ID')}
                className="w-full py-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-xl transition flex items-center justify-center gap-3"
              >
                <Camera size={28} />
                <span className="text-lg font-bold">Login with Face ID</span>
              </button>

              <button
                onClick={() => handleBiometricLogin('Fingerprint')}
                className="w-full py-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl hover:shadow-xl transition flex items-center justify-center gap-3"
              >
                <Fingerprint size={28} />
                <span className="text-lg font-bold">Login with Fingerprint</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-lg"
                  placeholder="Enter phone number"
                />
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg transition">
                Send OTP
              </button>
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button onClick={() => navigate('/role-selection')} className="text-blue-600 font-semibold hover:underline">
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
