import React from "react";
import FacultySidebar from "./FacultySidebar";
import { Outlet } from "react-router-dom";

const FacultyDashboardLayout = () => {
  return (
    <div className="flex h-screen bg-[#1E1F2B]">
      <div className="w-1/5">
        <FacultySidebar />
      </div>
      <div className="w-4/5 overflow-y-auto text-white p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default FacultyDashboardLayout;
