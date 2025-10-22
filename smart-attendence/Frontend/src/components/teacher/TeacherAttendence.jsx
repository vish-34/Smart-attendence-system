import React, { useState } from 'react';
import { Bell, LogOut, Play } from 'lucide-react';
import TeacherNavbar from '../TeacherNavabr';
import TnavbarMain from './TnavbarMain';
import { useNavigate } from 'react-router-dom';

const AttendanceStartSession = () => {
  const [activeTab, setActiveTab] = useState('Attendance');

  const navigate = useNavigate();

  const classes = [
    {
      subject: "Mathematics",
      grade: "10-A",
      time: "09:00 AM",
      room: "Room 101",
      students: 35
    },
    {
      subject: "Physics",
      grade: "12-B",
      time: "11:00 AM",
      room: "Lab 2",
      students: 28
    },
    {
      subject: "Chemistry",
      grade: "11-C",
      time: "02:00 PM",
      room: "Lab 1",
      students: 32
    }
  ];

  const tabs = ['Dashboard', 'Attendance', 'Reports', 'Students', 'Profile'];

  const handleStartSession = (className) => {

    console.log(`Starting session for ${className}`);
    navigate("/qrgenerator")
    // Handle start session logic here
  };

  return (
    <div className="min-h-screen bg-gray-50">
     
<TnavbarMain/>
      {/* Navigation */}
    <TeacherNavbar/>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Start Attendance Session</h2>
        </div>

        {/* Classes List */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="divide-y divide-gray-200">
            {classes.map((classItem, index) => (
              <div key={index} className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {classItem.subject}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-gray-600 text-sm sm:text-base mb-2">
                      <span>{classItem.grade}</span>
                      <span>•</span>
                      <span>{classItem.time}</span>
                      <span>•</span>
                      <span>{classItem.room}</span>
                    </div>
                    <p className="text-gray-500 text-sm sm:text-base">
                      {classItem.students} students
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <button 
                      onClick={() => handleStartSession(classItem.subject)}
                      className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Start Session
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AttendanceStartSession;