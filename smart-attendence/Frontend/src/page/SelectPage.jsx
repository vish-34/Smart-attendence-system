import React from "react";
import { useNavigate } from "react-router-dom";

const SelectPage = () => {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    // Navigate to login page with role
    navigate(`/login/${role}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Choose Your Role
          </h1>
          <p className="text-lg text-gray-600">
            Select how you'll be using the attendance system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Student */}
          <div
            onClick={() => handleSelect("student")}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border-2 border-transparent hover:border-green-500 p-8 text-center group"
          >
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Student</h3>
            <p className="text-gray-600 leading-relaxed">
              Mark attendance and track progress
            </p>
          </div>

          {/* Teacher */}
          <div
            onClick={() => handleSelect("teacher")}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border-2 border-transparent hover:border-blue-500 p-8 text-center group"
          >
            <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Teacher</h3>
            <p className="text-gray-600 leading-relaxed">
              Manage classes and track attendance
            </p>
          </div>

          {/* Admin */}
          <div
            onClick={() => handleSelect("admin")}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border-2 border-transparent hover:border-purple-500 p-8 text-center group"
          >
            <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Admin</h3>
            <p className="text-gray-600 leading-relaxed">
              Oversee system and generate reports
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectPage;
