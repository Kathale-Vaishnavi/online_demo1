import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../../components/AdminSidebar";

const AdminDashboard = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-1/5">
        <AdminSidebar />
      </div>

      {/* Main content */}
      <div className="w-4/5 overflow-y-auto bg-[#1E1F2B] text-white p-6">
        <Outlet />
      </div>
    </div>
  );
};
export default AdminDashboard;