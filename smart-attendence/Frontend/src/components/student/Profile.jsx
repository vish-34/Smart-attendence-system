import React, { useState } from 'react';
import { Bell, LogOut, HelpCircle } from 'lucide-react';
import StudentNavbar from '../StudentNavbar';
import SnavbarMain from './SnavbarMain';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('Profile');

  const navigationItems = ['Dashboard', 'Attendance', 'History', 'Notices', 'Profile'];

  return (
    <div className="min-h-screen bg-gray-50">
      <SnavbarMain/>
      <StudentNavbar/>

      {/* Main Content Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Profile Information</h2>
        </div>

        {/* Profile Card Section */}
        <div className="profile-card bg-white rounded-xl shadow-sm border border-gray-200 max-w-2xl mx-auto">
          <div className="p-8 sm:p-12">
            
            {/* Profile Avatar Section */}
            <div className="profile-avatar-section flex justify-center mb-8">
              <div className="relative">
                {/* Large Profile Avatar */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                  {/* Avatar Face */}
                  <div className="relative w-28 h-28 sm:w-36 sm:h-36">
                    {/* Head */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-amber-700 rounded-full mx-auto mb-2 relative">
                      {/* Eyes */}
                      <div className="flex justify-center space-x-2 pt-6">
                        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                      </div>
                      {/* Mouth */}
                      <div className="flex justify-center mt-2">
                        <div className="w-4 h-1 bg-gray-800 rounded-full"></div>
                      </div>
                    </div>
                    {/* Body/Shirt */}
                    <div className="w-full h-12 sm:h-16 bg-pink-500 rounded-b-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Details Section */}
            <div className="profile-details text-center space-y-4">
              
              {/* User Name Section */}
              <div className="user-name-section">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Demo User
                </h3>
              </div>

              {/* User ID Section */}
              <div className="user-id-section">
                <p className="text-lg text-gray-600 font-medium">
                  sddfgh
                </p>
              </div>

              {/* User Role Badge Section */}
              <div className="user-role-section">
                <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                  Student
                </span>
              </div>

            </div>

            {/* Additional Profile Actions Section (Optional) */}
            <div className="profile-actions-section mt-8 pt-8 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Edit Profile
                </button>
                <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                  Change Password
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Profile Statistics Section */}
        <div className="profile-stats-section mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          
          {/* Attendance Rate */}
          <div className="stat-card bg-white rounded-lg p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">85%</div>
            <div className="text-sm text-gray-600">Attendance Rate</div>
          </div>

          {/* Total Classes */}
          <div className="stat-card bg-white rounded-lg p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">120</div>
            <div className="text-sm text-gray-600">Total Classes</div>
          </div>

          {/* Present Days */}
          <div className="stat-card bg-white rounded-lg p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">102</div>
            <div className="text-sm text-gray-600">Present Days</div>
          </div>

        </div>

      </main>

      {/* Footer Elements Section */}
      <div className="fixed bottom-4 left-4 z-10">
        <button className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors shadow-lg">
          Manage cookies or opt out
        </button>
      </div>

      <div className="fixed bottom-4 right-4 z-10">
        <button className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-700 transition-colors shadow-lg">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Profile;