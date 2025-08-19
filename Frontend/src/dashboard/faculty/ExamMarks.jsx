import React, { useEffect, useState } from "react";
import ExamMarkForm from "../../components/ExamMarkForm";
import { getAllExamMarks } from "../../services/ExamMarkApi";

const ExamMark = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const [examMarks, setExamMarks] = useState([]);

  // Marks fetch करणारा function
  const fetchMarks = async () => {
    if (selectedOption) {
      const data = await getAllExamMarks(selectedOption);
      setExamMarks(data);
    }
  };

  useEffect(() => {
    fetchMarks();
  }, [selectedOption]);

  return (
    <div className="p-6">
      <select
        value={selectedOption}
        onChange={(e) => setSelectedOption(e.target.value)}
        className="p-2 mb-4 rounded bg-gray-800 text-white"
      >
        <option value="">All</option>
        <option value="UT 1">UT 1 Marks</option>
        <option value="UT 2">UT 2 Marks</option>
        <option value="Practical">Practical Marks</option>
        <option value="Assignments">Assignments Marks</option>
      </select>

      {selectedOption && (
        <ExamMarkForm selectedOption={selectedOption} onMarkSaved={fetchMarks} />
      )}

      {/* Table to show saved marks */}
      <table className="w-full mt-6 table-auto text-white border border-gray-700">
        <thead className="bg-gray-800">
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Department</th>
            <th className="border px-4 py-2">Subject</th>
            <th className="border px-4 py-2">Teacher</th>
            <th className="border px-4 py-2">Marks</th>
            <th className="border px-4 py-2">Type</th>
          </tr>
        </thead>
        <tbody>
          {examMarks.map((mark) => (
            <tr key={mark._id} className="bg-gray-900">
              <td className="border px-4 py-2">{mark.name}</td>
              <td className="border px-4 py-2">{mark.department}</td>
              <td className="border px-4 py-2">{mark.subject}</td>
              <td className="border px-4 py-2">{mark.teacher}</td>
              <td className="border px-4 py-2">{mark.marks}</td>
              <td className="border px-4 py-2">{mark.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExamMark;
