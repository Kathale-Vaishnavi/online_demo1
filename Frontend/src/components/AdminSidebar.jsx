import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaCogs,
  FaTachometerAlt,
  FaUser,
  FaChalkboardTeacher,
  FaClipboardList,
  FaUsers,
  FaBook,
  FaUserTie,
  FaCalendarAlt,

} from "react-icons/fa";



const SidebarItem = ({ to, label, icon: Icon ,exact}) => (
  <NavLink
    to={to}
    end={exact} 
    className={({ isActive }) =>
      `flex items-center space-x-2 px-4 py-3 rounded-lg hover:bg-purple-700 transition-all duration-200 ${
        isActive ? "bg-purple-600 text-white font-semibold" : "text-gray-300"
      }`
    }
  >
    <Icon className="text-lg" />
    <span>{label}</span>
  </NavLink>
);

const AdminSidebar = () => {
  return (
    <div className="bg-[#0d1028] text-white w-64 min-h-screen px-4 pt-6 space-y-4">
     <h2 className="text-xl font-bold text-purple-500 flex items-center gap-2">
        <FaCogs className="text-purple-500" /> Admin Panel
    </h2>

      <SidebarItem to="/admin/AdminDashboardMenu" label="Dashboard" icon={FaTachometerAlt}exact={true} />
      <SidebarItem to="/admin/AdminProfile" label="Admin Profile" icon={FaUser} />
      <SidebarItem to="/admin/AssignTeachers" label="Assign Teachers" icon={FaChalkboardTeacher} />
      <SidebarItem to="/admin/AttendanceReport" label="Attendance Report" icon={FaClipboardList} />
      <SidebarItem to="/admin/ManageClasses" label="Manage Classes" icon={FaCalendarAlt} />
      <SidebarItem to="/admin/ManageStudents" label="Manage Students" icon={FaUsers} />
      <SidebarItem to="/admin/ManageSubjects" label="Manage Subjects" icon={FaBook} />
      <SidebarItem to="/admin/ManageTeacher" label="Manage Teachers" icon={FaUserTie} />
      <SidebarItem to="/admin/ScheduleClass" label="Schedule Class" icon={FaCalendarAlt} />
    </div>
  );
};

export default AdminSidebar;