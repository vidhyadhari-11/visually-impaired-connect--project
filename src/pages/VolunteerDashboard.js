import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Calendar, MapPin, FileText, Check, X, Share2, LogOut, Clock } from 'lucide-react';

const VolunteerDashboard = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([
    { id: 1, name: 'Rajesh Kumar', date: '2024-02-15 10:00 AM', location: 'MG Road', purpose: 'Examination', area: 'University Campus', status: 'pending' },
    { id: 2, name: 'Priya Sharma', date: '2024-02-15 02:00 PM', location: 'Indiranagar', purpose: 'Hospital Visit', area: 'Apollo Hospital', status: 'pending' },
    { id: 3, name: 'Amit Patel', date: '2024-02-16 09:00 AM', location: 'Koramangala', purpose: 'Shopping', area: 'Forum Mall', status: 'approved' },
  ]);

  const handleApprove = (id) => {
    setRequests(requests.map(req => req.id === id ? { ...req, status: 'approved' } : req));
  };

  const handleReject = (id) => {
    setRequests(requests.map(req => req.id === id ? { ...req, status: 'rejected' } : req));
  };

  const handleShare = (request) => {
    alert(`Sharing details with relatives:\n${request.name}\n${request.location} → ${request.area}\n${request.date}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <Heart className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Volunteer Dashboard</h1>
          </div>
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">Travel Assistance Requests</h2>

        <div className="space-y-6">
          {requests.map((request) => (
            <div key={request.id} className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{request.name}</h3>
                  <div className={`inline-block px-4 py-1 rounded-full text-sm font-bold ${
                    request.status === 'approved' ? 'bg-green-100 text-green-700' :
                    request.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {request.status === 'approved' ? '✓ Approved' : 
                     request.status === 'rejected' ? '✗ Rejected' : 
                     '⏳ Pending'}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-start gap-3">
                  <Calendar size={24} className="text-purple-600 mt-1" />
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Date & Time</p>
                    <p className="text-gray-900 font-bold">{request.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={24} className="text-purple-600 mt-1" />
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Pickup Location</p>
                    <p className="text-gray-900 font-bold">{request.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileText size={24} className="text-purple-600 mt-1" />
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Purpose</p>
                    <p className="text-gray-900 font-bold">{request.purpose}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={24} className="text-purple-600 mt-1" />
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Destination</p>
                    <p className="text-gray-900 font-bold">{request.area}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                {request.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(request.id)}
                      className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      <Check size={20} />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(request.id)}
                      className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      <X size={20} />
                      Reject
                    </button>
                  </>
                )}

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
