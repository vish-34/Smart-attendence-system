import React, { useState } from 'react';
import { Bell, LogOut } from 'lucide-react';
import TeacherNavbar from '../TeacherNavabr';
import TnavbarMain from './TnavbarMain';

const StudentManagement = () => {
  const [activeTab, setActiveTab] = useState('Students');

  const tabs = ['Dashboard', 'Attendance', 'Reports', 'Students', 'Profile'];

  return (
    <div className="min-h-screen bg-gray-50">
     
<TnavbarMain/>
      <TeacherNavbar/>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Content Card */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Management</h2>
            <p className="text-gray-600 text-base">
              Student list and management tools will be displayed here.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentManagement;