
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
// Components
import Navbar from "./components/Navbar";


// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";

// Admin Dashboard & Pages
import AdminDashboard from "./dashboard/admin/AdminDashboard";
import AdminDashboardMenu from "./dashboard/admin/AdminDashboardMenu";
import AdminProfile from "./dashboard/admin/AdminProfile";
import AssignTeachers from "./dashboard/admin/AssignTeachers";
import AttendanceReport from "./dashboard/admin/AttendanceReport";
import ManageClasses from "./dashboard/admin/ManageClasses";
import ManageStudents from "./dashboard/admin/ManageStudents";
import ManageSubjects from "./dashboard/admin/ManageSubjects";
import ManageTeacher from "./dashboard/admin/ManageTeacher";
import ScheduleClass from "./dashboard/admin/ScheduleClass";
import ViewAttendance from "./dashboard/admin/ViewAttendance";


import Faculty from "./dashboard/faculty/Faculty";
import FacultyDashboard from "./dashboard/faculty/FacultyDashboard";
import FacultyProfile from "./dashboard/faculty/FacultyProfile";
import MarkAttendance from "./dashboard/faculty/MarkAttendance";
import ViewAttendanceFaculty from "./dashboard/faculty/ViewAttendance";
import ScheduleClassFaculty from "./dashboard/faculty/ScheduleClass";
import StudentsList from "./dashboard/faculty/StudentsList";
import Notices from "./dashboard/faculty/Notices";
import LeaveRequests from "./dashboard/faculty/LeaveRequests";
import FacultyAttendanceReport from "./dashboard/faculty/FacultyAttendanceReport";
import ClassResources from "./dashboard/faculty/ClassResources";
import TimeTable from "./dashboard/faculty/TimeTable";
import ExamMarks from "./dashboard/faculty/ExamMarks";
import Courses from "./dashboard/faculty/Courses";
import Assignments from "./dashboard/faculty/Assignments";
import FacultyDashboardLayout from "./dashboard/faculty/FacultyDashboardLayout";


// Student Dashboard & Pages
import StudentDashboard from "./dashboard/students/StudentDashboard";
import StudentDashboardMenu from "./dashboard/students/StudentDashboardMenu";
import StudentProfile from "./dashboard/students/StudentProfile";
import StudentExamMarks from "./dashboard/students/StudentExamMarks";
import StudentTimeTable from "./dashboard/students/StudentTimeTable";
import StudentAttendance from "./dashboard/students/StudentAttendance";
import StudentCourses from "./dashboard/students/StudentCourses";
import StudentAssignments from "./dashboard/students/StudentAssignments";
import StudentNotices from "./dashboard/students/StudentNotices";


function App() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/students") ||
    location.pathname.startsWith("/faculty");

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* Admin Routes */}
        {isAuthenticated && (
          <Route path="/admin" element={<AdminDashboard />}>
            <Route index element={<AdminDashboardMenu />} />
            <Route path="admindashboardmenu" element={<AdminDashboardMenu />} />
            <Route path="adminprofile" element={<AdminProfile />} />
            <Route path="assignteachers" element={<AssignTeachers />} />
            <Route path="attendancereport" element={<AttendanceReport />} />
            <Route path="manageclasses" element={<ManageClasses />} />
            <Route path="managestudents" element={<ManageStudents />} />
            <Route path="managesubjects" element={<ManageSubjects />} />
            <Route path="manageteacher" element={<ManageTeacher />} />
            <Route path="scheduleclass" element={<ScheduleClass />} />
            <Route path="viewattendance" element={<ViewAttendance />} />
          </Route>
        )}

      {/* Faculty Routes */}
   {isAuthenticated &&(
    <Route path="/faculty" element={<FacultyDashboardLayout />}>
    <Route index element={<FacultyDashboard />} />
    <Route path="facultydashboard" element={<FacultyDashboard />} />
    <Route path="facultyprofile" element={<FacultyProfile />} />
    <Route path="markattendance" element={<MarkAttendance />} />
    <Route path="viewattendance" element={<ViewAttendanceFaculty />} />
    <Route path="scheduleclass" element={<ScheduleClassFaculty />} />
    <Route path="studentslist" element={<StudentsList />} />
    <Route path="notices" element={<Notices />} />
    <Route path="leaverequests" element={<LeaveRequests />} />
    <Route path="attendancereport" element={<FacultyAttendanceReport />} />
    <Route path="classresources" element={<ClassResources />} />
    <Route path="timetable" element={<TimeTable />} />
    <Route path="exammarks" element={<ExamMarks />} />
    <Route path="courses" element={<Courses />} />
    <Route path="assignments" element={<Assignments />} />

  </Route>
)}



 {/* ✅ Student Routes with StudentLayout */}
        {isAuthenticated && (
          <Route path="/students" element={<StudentDashboard />}>
            <Route index element={<StudentDashboardMenu />} />
            <Route path="studentdashboardmenu" element={<StudentDashboardMenu />} />
            <Route path="studentprofile" element={<StudentProfile />} />
            <Route path="studentexammarks" element={<StudentExamMarks />} />
            <Route path="studenttimetable" element={<StudentTimeTable />} />
            <Route path="studentattendance" element={<StudentAttendance />} />
            <Route path="studentcourses" element={<StudentCourses />} />
            <Route path="studentassignments" element={<StudentAssignments />} />
            <Route path="studentnotices" element={<StudentNotices />} />
          </Route>
        )}
      </Routes>
    </>
  );
}

export default App;
