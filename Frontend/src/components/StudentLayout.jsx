
import React from "react";
import { Outlet } from "react-router-dom";
import StudentSidebar from "../../src/components/StudentSidebar";

const StudentLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#1e1e2f] text-white">
      <StudentSidebar />
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default StudentLayout;