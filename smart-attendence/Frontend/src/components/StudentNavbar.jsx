import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const StudentNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Tabs with name and route
  const tabs = [
    { name: "Dashboard", path: "/student/dashboard" },
    { name: "Attendance", path: "/student/attendance" },
    { name: "History", path: "/student/history" },
    { name: "Notices", path: "/student/notices" },
    { name: "Profile", path: "/student/profile" },
  ];

  return (
    <nav className="flex justify-center space-x-6 bg-gray-100 py-3">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <button
            key={tab.name}
            onClick={() => navigate(tab.path)}
            className={`px-4 py-2 rounded-full font-medium hover:bg-white ${
              isActive ? "bg-white shadow font-bold" : ""
            }`}
          >
            {tab.name}
          </button>
        );
      })}
    </nav>
  );
};

export default StudentNavbar;
