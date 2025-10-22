import React from "react";
import { Outlet } from "react-router-dom";

const TeacherPage = () => {
  return (
    <div>
      {/* Teacher Layout (Navbar + Header should live in child components like Dashboard) */}
      <Outlet />
    </div>
  );
};

export default TeacherPage;
