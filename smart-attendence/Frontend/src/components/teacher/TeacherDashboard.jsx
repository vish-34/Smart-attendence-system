import React from 'react';
import { Bell, LogOut, Users, Clock, BarChart3, BookOpen } from 'lucide-react';
import TeacherNavbar from '../TeacherNavabr';
import TnavbarMain from './TnavbarMain';

const SmartAttendanceDashboard = () => {
  const todaysClasses = [
    {
      subject: "Mathematics",
      grade: "10-A",
      time: "09:00 AM",
      room: "Room 101",
      students: 35,
      status: "Scheduled"
    },
    {
      subject: "Physics",
      grade: "12-B",
      time: "11:00 AM",
      room: "Lab 2",
      students: 28,
      status: "Scheduled"
    },
    {
      subject: "Chemistry",
      grade: "11-C",
      time: "02:00 PM",
      room: "Lab 1",
      students: 32,
      status: "Scheduled"
    }
  ];

  const recentAttendance = [
    {
      subject: "Mathematics",
      grade: "10-A",
      date: "Today",
      present: 32,
      total: 35,
      percentage: 91
    },
    {
      subject: "Physics",
      grade: "12-B",
      date: "Yesterday",
      present: 25,
      total: 28,
      percentage: 89
    },
    {
      subject: "Chemistry",
      grade: "11-C",
      date: "Yesterday",
      present: 29,
      total: 32,
      percentage: 91
    }
  ];

  const getPercentageColor = (percentage) => {
    if (percentage >= 90) return "text-green-600 bg-green-100";
    if (percentage >= 80) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TnavbarMain/>
     <TeacherNavbar/>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 sm:p-8 text-white mb-8 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back, Demo User!</h2>
              <p className="text-purple-100 text-sm sm:text-base max-w-2xl">
                Education is the most powerful weapon which you can use to change the world. - Nelson Mandela
              </p>
            </div>
            <div className="text-right ml-4">
              <div className="text-4xl sm:text-5xl font-bold">8</div>
              <div className="text-purple-200 text-sm">Sep 2025</div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">95</div>
            <div className="text-gray-500 text-sm">Total Students</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <Clock className="w-8 h-8 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">3</div>
            <div className="text-gray-500 text-sm">Today's Classes</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">89%</div>
            <div className="text-gray-500 text-sm">Avg Attendance</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="w-8 h-8 text-orange-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">12</div>
            <div className="text-gray-500 text-sm">Active Sessions</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Classes */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Today's Classes</h3>
            </div>
            <div className="p-6 space-y-4">
              {todaysClasses.map((classItem, index) => (
                <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">{classItem.subject}</h4>
                    <p className="text-sm text-gray-500">
                      {classItem.grade} • {classItem.time} • {classItem.room}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-sm text-gray-500 mb-1">{classItem.students} students</div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {classItem.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Attendance */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Recent Attendance</h3>
            </div>
            <div className="p-6 space-y-4">
              {recentAttendance.map((attendance, index) => (
                <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">{attendance.subject}</h4>
                    <p className="text-sm text-gray-500">
                      {attendance.grade} • {attendance.date}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-sm font-medium text-gray-900 mb-1">
                      {attendance.present}/{attendance.total}
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPercentageColor(attendance.percentage)}`}>
                      {attendance.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SmartAttendanceDashboard;