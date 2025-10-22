import React, { useState } from 'react';
import { Bell, LogOut, HelpCircle } from 'lucide-react';
import StudentNavbar from '../StudentNavbar';
import SnavbarMain from './SnavbarMain';

const Notices = () => {
  const [activeTab, setActiveTab] = useState('Notices');

  const navigationItems = ['Dashboard', 'Attendance', 'History', 'Notices', 'Profile'];

  const notices = [
    {
      id: 1,
      title: 'Mid-term Exam Schedule',
      content: 'Mid-term exams will begin next week. Check your timetable.',
      date: '1/15/2025',
      type: 'important',
      badge: 'important'
    },
    {
      id: 2,
      title: 'Library Hours Extended',
      content: 'Library will be open until 10 PM during exam week.',
      date: '1/14/2025',
      type: 'info',
      badge: 'info'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SnavbarMain/>
      {/* Navigation Section */}
      <StudentNavbar/>
      {/* Main Content Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Notices & Announcements</h2>
        </div>

        {/* Notices List Section */}
        <div className="space-y-6">
          {/* Mid-term Exam Schedule Notice */}
          <div className="notice-card bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Mid-term Exam Schedule
                </h3>
              </div>
              <div className="ml-4">
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                  important
                </span>
              </div>
            </div>
            
            <div className="notice-content mb-4">
              <p className="text-gray-600 text-lg leading-relaxed">
                Mid-term exams will begin next week. Check your timetable.
              </p>
            </div>
            
            <div className="notice-date">
              <p className="text-gray-500 text-sm">
                1/15/2025
              </p>
            </div>
          </div>

          {/* Library Hours Extended Notice */}
          <div className="notice-card bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Library Hours Extended
                </h3>
              </div>
              <div className="ml-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  info
                </span>
              </div>
            </div>
            
            <div className="notice-content mb-4">
              <p className="text-gray-600 text-lg leading-relaxed">
                Library will be open until 10 PM during exam week.
              </p>
            </div>
            
            <div className="notice-date">
              <p className="text-gray-500 text-sm">
                1/14/2025
              </p>
            </div>
          </div>

          {/* Empty State Section (when no more notices) */}
          <div className="empty-state text-center py-12">
            <div className="text-gray-400 mb-4">
              <Bell className="w-16 h-16 mx-auto opacity-50" />
            </div>
            <p className="text-gray-500 text-lg">
              You're all caught up with the latest notices!
            </p>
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

export default Notices;