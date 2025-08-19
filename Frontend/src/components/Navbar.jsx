
// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const goToDashboard = () => {
    if (user?.role === "admin") navigate("/admin/AdminDashboardMenu");
    else if (user?.role === "faculty") navigate("/faculty/Facultydashboard");
    else if (user?.role === "student") navigate("/students/StudentDashboardMenu");
  };

  return (
    <nav className="bg-slate-900 text-white flex justify-between items-center px-6 py-3 shadow-md">
      <div className="text-xl font-bold text-purple-400">Student Attendance</div>
      <div className="flex items-center gap-4">
        <Link to="/home" className="hover:text-purple-400">Home</Link>
        <Link to="/about" className="hover:text-purple-400">About Us</Link>
        <button onClick={goToDashboard} className="bg-purple-600 px-4 py-1 rounded-md">
          Go to Dashboard
        </button>
        <button onClick={logout} className="bg-red-600 px-4 py-1 rounded-md">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
