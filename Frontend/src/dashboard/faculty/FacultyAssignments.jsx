// src/dashboard/faculty/FacultyAssignments.jsx
import React, { useEffect, useState } from "react";
import AssignmentCard from "../../components/AssignmentCard";
import { getAssignmentsByFaculty } from "../../services/AssignmentApi";

const FacultyAssignments = () => {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const facultyId = localStorage.getItem("userId");
      const data = await getAssignmentsByFaculty(facultyId);
      setAssignments(data);
    };
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">📋 My Assigned Assignments</h2>
      {assignments.map((assignment) => (
        <AssignmentCard
          key={assignment._id}
          assignment={assignment}
          onEdit={() => {}}
          onDelete={() => {}}
          onView={() => {}}
        />
      ))}
    </div>
  );
};

export default FacultyAssignments;
