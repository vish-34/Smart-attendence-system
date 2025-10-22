import React from "react";
import { useNavigate } from "react-router-dom";

const FirstPage = () => {
  const navigate = useNavigate();

  const toGoLogin = () => {
    navigate("/select");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-600 text-white">
      <div className="text-center max-w-md p-6 mx-auto bg-white/10 backdrop-blur-md rounded-2xl shadow-lg">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-white/20 p-6 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l9-5-9-5-9 5 9 5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l6.16-3.422a12.083 12.083 0 01.66 6.76A11.952 11.952 0 0012 20.944a11.952 11.952 0 00-6.82-3.606 12.083 12.083 0 01.66-6.76L12 14z"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-semibold mb-2">Smart Attendance</h1>
        <p className="text-sm mb-8">
          Modern attendance management for educational institutions
        </p>

        {/* Features */}
        <div className="space-y-4 text-left">
          <div className="flex items-center space-x-3">
            <span className="bg-white/20 p-2 rounded-full">🎯</span>
            <p>QR Code & Multiple Verification Methods</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className="bg-white/20 p-2 rounded-full">📊</span>
            <p>Real-time Analytics & Reports</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className="bg-white/20 p-2 rounded-full">🔒</span>
            <p>Secure & Fraud Detection</p>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={toGoLogin}
          className="mt-8 px-6 py-2 rounded-lg bg-white text-purple-600 font-medium hover:bg-purple-100 transition"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default FirstPage;
