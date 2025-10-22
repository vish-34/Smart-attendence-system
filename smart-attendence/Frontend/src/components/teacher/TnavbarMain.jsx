import React from 'react'
import { Bell, LogOut, Users, Clock, BarChart3, BookOpen } from 'lucide-react';

const TnavbarMain = () => {
  return (
    <div>
        {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-purple-600">Smart Attendance</h1>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                Teacher
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Bell className="w-6 h-6 text-gray-500 hover:text-gray-700 cursor-pointer" />
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-blue-600">DU</span>
              </div>
              <button className="flex items-center space-x-2 text-gray-700 hover:text-gray-900">
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}

export default TnavbarMain