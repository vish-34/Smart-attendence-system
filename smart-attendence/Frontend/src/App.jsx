import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import FirstPage from "./page/FirstPage";
import SelectPage from "./page/SelectPage";
import Login from "./page/Login"; // Import Login page
import Dashboard from "./components/student/dashboard";
import Attendance from "./components/student/Attendance";
import History from "./components/student/history";
import Notices from "./components/student/notices";
import Profile from "./components/student/profile";
import TeacherPage from "./page/TeacherPage";
import TeacherDashboard from "./components/teacher/TeacherDashboard";
import TeacherAttendence from "./components/teacher/TeacherAttendence";
import TeacherReports from "./components/teacher/TeacherReports";
import TeacherStudent from "./components/teacher/TeacherStudent";
import TeacherProfile from "./components/teacher/TeacherProfile";
import StudentPage from "./page/StudentPage";
import Qrgenerator from "./QR/Qrgenerator";
import Qrscanner from "./QR/Qrscanner";

// New component to handle class start + teacher/student QR logic
function AttendanceSystem() {
  const [classId, setClassId] = useState("math101");
  const [started, setStarted] = useState(false);

  const startClass = async () => {
    try {
      await fetch(`/api/attendance/start-class/${classId}`, { method: "POST" });
      setStarted(true);
    } catch (err) {
      console.error("Failed to start class:", err);
    }
  };

  return (
    <div>
      <h2>📚 Smart Attendance System</h2>

      {!started && (
        <div className="box">
          <input
            value={classId}
            onChange={(e) => setClassId(e.target.value)}
            placeholder="Enter Class ID"
          />
          <button onClick={startClass}>Start Class</button>
        </div>
      )}

      {started && <Qrgenerator classId={classId} />}
      <Qrscanner />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Step 1: First landing page */}
        <Route path="/" element={<FirstPage />} />

        {/* Step 2: Select role */}
        <Route path="/select" element={<SelectPage />} />

        {/* Step 2.1: Login page based on role */}
        <Route path="/login/:role" element={<Login />} />

        {/* Step 3: Student Flow */}
        <Route path="/student" element={<StudentPage />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="history" element={<History />} />
          <Route path="notices" element={<Notices />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Step 4: Teacher Flow */}
        <Route path="/teacher" element={<TeacherPage />}>
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="attendance" element={<TeacherAttendence />} />
          <Route path="reports" element={<TeacherReports />} />
          <Route path="students" element={<TeacherStudent />} />
          <Route path="profile" element={<TeacherProfile />} />
        </Route>

        {/* Optional: Admin Dashboard */}
        <Route path="/admin/dashboard" element={<h1>Admin Dashboard</h1>} />

        {/* QR Attendance System (teacher + student) */}
        <Route path="/attendance-system" element={<AttendanceSystem />} />

        {/* Teacher QR generation page (optional standalone) */}
        <Route path="/qrgenerator" element={<Qrgenerator />} />
      </Routes>
    </Router>
  );
}

export default App;
