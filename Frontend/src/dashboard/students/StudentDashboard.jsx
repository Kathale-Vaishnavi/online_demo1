import React from "react";
import { Outlet } from "react-router-dom";
import StudentSidebar from "../../components/StudentSidebar";

const StudentDashboard = () => {
  return (
    <div className="flex h-screen w-full ">
      <StudentSidebar />
           <div className="w-4/5 overflow-y-auto bg-[#1E1F2B] text-white p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default StudentDashboard;

