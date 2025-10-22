import React from 'react'

const SnavbarMain = () => {

     // ✅ Proper logout function
  const handleLogout = () => {
    localStorage.clear();
    navigate("/select"); // Redirect to login page after logout
  };
  return (
    <div>
         {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-purple-600">
          Smart Attendance{" "}
          <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">
            Student
          </span>
        </h1>
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-100">🔔</button>
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
            👨
          </div>
          {/* ✅ Logout button fixed */}
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </header>
    </div>
  )
}

export default SnavbarMain