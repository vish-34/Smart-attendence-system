import React, { useState } from 'react';
import { Bell, LogOut, User } from 'lucide-react';
import StudentNavbar from '../StudentNavbar';
import SnavbarMain from './SnavbarMain';

const History = () => {
  return (
    <div className="min-h-screen bg-gray-50">
     <SnavbarMain/>

      {/* Navigation Tabs */}
      <StudentNavbar/>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Attendance History</h2>
        </div>

        {/* Attendance Records */}
        <div className="space-y-4">
          {/* Mathematics Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-4 sm:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Mathematics</h3>
                <p className="text-gray-600">1/15/2025</p>
              </div>
              <div className="flex flex-col sm:items-end">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 mb-2">
                  present
                </span>
                <span className="text-gray-600 text-sm">09:15 AM</span>
              </div>
            </div>
          </div>

          {/* Physics Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-4 sm:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Physics</h3>
                <p className="text-gray-600">1/14/2025</p>
              </div>
              <div className="flex flex-col sm:items-end">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 mb-2">
                  present
                </span>
                <span className="text-gray-600 text-sm">11:05 AM</span>
              </div>
            </div>
          </div>

          {/* Chemistry Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-4 sm:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">Chemistry</h3>
                <p className="text-gray-600">1/13/2025</p>
              </div>
              <div className="flex flex-col sm:items-end">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 mb-2">
                  absent
                </span>
                <span className="text-gray-600 text-sm">--:-- --</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;