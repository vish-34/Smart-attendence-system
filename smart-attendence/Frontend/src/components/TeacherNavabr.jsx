import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const TeacherNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { name: "Dashboard", path: "/teacher/dashboard" },
    { name: "Attendance", path: "/teacher/attendance" },
    { name: "Reports", path: "/teacher/reports" },
    { name: "Students", path: "/teacher/students" },
    { name: "Profile", path: "/teacher/profile" },
    // Example placeholder
  ];

  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            return (
              <button
                key={tab.name}
                onClick={() => navigate(tab.path)}
                className={`py-4 px-2 text-sm font-medium border-b-2 whitespace-nowrap ${
                  isActive
                    ? "text-gray-900 border-gray-900"
                    : "text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.name}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default TeacherNavbar;
