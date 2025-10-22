import React, { useState } from 'react';
import { Bell, LogOut, QrCode, Hash, Camera, MapPin, Wifi, HelpCircle } from 'lucide-react';
import StudentNavbar from '../StudentNavbar';
import SnavbarMain from './SnavbarMain';
import QrScanner from '../../QR/Qrscanner'; // your QR scanner component

const Attendance = () => {
  const [activeTab, setActiveTab] = useState('Attendance');
  const [showQrScanner, setShowQrScanner] = useState(false);

  const attendanceMethods = [
    { icon: QrCode, title: 'Scan QR', id: 'qr' },
    { icon: Hash, title: 'Enter Code', id: 'code' },
    { icon: Camera, title: 'Face Scan', id: 'face' },
    { icon: MapPin, title: 'Location', id: 'location' },
    { icon: Wifi, title: 'NFC Tag', id: 'nfc' }
  ];

  const handleMethodClick = (methodId) => {
    if (methodId === 'qr') {
      setShowQrScanner((prev) => !prev);
    } else {
      setShowQrScanner(false); // hide QR scanner
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SnavbarMain />
      <StudentNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Mark Your Attendance</h2>
          <p className="text-gray-600">Choose your preferred method to mark attendance</p>
        </div>

        {/* Attendance Methods Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
          {attendanceMethods.map((method) => {
            const IconComponent = method.icon;
            return (
              <div key={method.id}>
                <button
                  onClick={() => handleMethodClick(method.id)}
                  className="w-full bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-purple-300 group"
                >
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 bg-gray-50 rounded-full group-hover:bg-purple-50 transition-colors">
                      <IconComponent className="w-8 h-8 text-gray-600 group-hover:text-purple-600 transition-colors" />
                    </div>
                    <span className="text-lg font-medium text-gray-900 group-hover:text-purple-900 transition-colors">
                      {method.title}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Expanded QR Scanner Section */}
        {showQrScanner && (
          <div className="fixed inset-0 bg-gray-800 bg-opacity-70 flex items-start justify-center z-50 p-4 overflow-auto">
            <div className="bg-white w-full max-w-4xl rounded-xl shadow-xl p-6 relative animate-slideDown">
              <button
                onClick={() => setShowQrScanner(false)}
                className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 rounded-full p-2"
              >
                ✕
              </button>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Scan QR to Mark Attendance</h3>
              <QrScanner />
            </div>
          </div>
        )}

        {/* Recent Activity */}
        {!showQrScanner && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Today's Status</p>
                  <p className="text-sm text-gray-600">Not marked yet</p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                  Pending
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <div className="fixed bottom-4 left-4">
        <button className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors">
          Manage cookies or opt out
        </button>
      </div>

      <div className="fixed bottom-4 right-4">
        <button className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-700 transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Attendance;
