import React, { useState } from 'react';
import { Bell, User, LogOut, Menu, X } from 'lucide-react';
import TeacherNavbar from '../TeacherNavabr';
import TnavbarMain from './TnavbarMain';

const SmartAttendanceDashboard = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', active: false },
    { name: 'Attendance', active: false },
    { name: 'Reports', active: true },
    { name: 'Students', active: false },
    { name: 'Profile', active: false },
    { name: 'Settings', active: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <TnavbarMain/>
      <TeacherNavbar/>
    </div>
  );
};

export default SmartAttendanceDashboard;