import React from "react";
import { Outlet } from "react-router-dom";

const StudentPage = () => {
  return (
    <div>
      {/* Student Layout (Navbar + Header lives inside child pages like Dashboard) */}
      <Outlet />
    </div>
  );
};

export default StudentPage;
