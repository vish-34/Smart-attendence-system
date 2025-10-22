import React from "react";
import { useNavigate } from "react-router-dom";
import StudentNavbar from "../StudentNavbar";
import SnavbarMain from "./SnavbarMain";

const Dashboard = () => {
  const navigate = useNavigate();

 

  // Define navbar tabs with paths
  const tabs = [
    { name: "Dashboard", path: "/student/dashboard" },
    { name: "Attendance", path: "/student/attendance" },
    { name: "History", path: "/student/history" },
    { name: "Notices", path: "/student/notices" },
    { name: "Profile", path: "/student/profile" },
    { name: "Settings", path: "/student/profile" }, // example path
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SnavbarMain/>
      <StudentNavbar />

      {/* Main Dashboard */}
      <main className="p-6 space-y-6">
        {/* Greeting + Attendance */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Hello, Demo User!</h2>
            <p>Ready to mark your attendance today?</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold">87%</p>
            <p className="text-sm">Overall Attendance</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-green-500 text-2xl">✔</p>
            <h3 className="text-xl font-bold">42</h3>
            <p>Present</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-red-500 text-2xl">⏰</p>
            <h3 className="text-xl font-bold">6</h3>
            <p>Absent</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-blue-500 text-2xl">📘</p>
            <h3 className="text-xl font-bold">48</h3>
            <p>Total Classes</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-purple-500 text-2xl">🎯</p>
            <h3 className="text-xl font-bold">5</h3>
            <p>Day Streak</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-bold mb-2">Attendance Progress</h3>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-purple-600 h-4 rounded-full"
              style={{ width: "87%" }}
            ></div>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span>Target: 85%</span>
            <span>Current: 87%</span>
            <span>Remaining: 13%</span>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-bold mb-4">Today's Schedule</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded border">
              <div>
                <p className="font-semibold">Mathematics</p>
                <p className="text-sm text-gray-600">
                  Dr. Smith • 09:00 AM • Room 101
                </p>
              </div>
              <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
                present
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded border">
              <div>
                <p className="font-semibold">Physics</p>
                <p className="text-sm text-gray-600">
                  Prof. Johnson • 11:00 AM • Lab 2
                </p>
              </div>
              <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                upcoming
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded border">
              <div>
                <p className="font-semibold">Chemistry</p>
                <p className="text-sm text-gray-600">
                  Dr. Brown • 02:00 PM • Lab 1
                </p>
              </div>
              <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                upcoming
              </span>
            </div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-bold mb-4">Achievement Badges</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-yellow-50 p-4 text-center rounded-lg">
              🏆 <p className="font-semibold">Perfect Week</p>
              <p className="text-sm">100% attendance for a week</p>
            </div>
            <div className="bg-yellow-50 p-4 text-center rounded-lg">
              🌅 <p className="font-semibold">Early Bird</p>
              <p className="text-sm">Always on time</p>
            </div>
            <div className="bg-yellow-50 p-4 text-center rounded-lg">
              📅 <p className="font-semibold">Consistent</p>
              <p className="text-sm">30 days streak</p>
            </div>
            <div className="bg-yellow-50 p-4 text-center rounded-lg">
              💻 <p className="font-semibold">Tech Savvy</p>
              <p className="text-sm">Used all attendance methods</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
