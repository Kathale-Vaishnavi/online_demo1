import React, { useState } from "react";
import { addExamMark } from "../services/ExamMarkApi";

const ExamMarkForm = ({ selectedOption, onMarkSaved }) => {
  const [rows, setRows] = useState([
    { name: "", department: "", teacher: "", subject: "", marks: "", type: selectedOption },
  ]);

  const handleChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  const handleAddRow = () => {
    setRows([...rows, { name: "", department: "", teacher: "", subject: "", marks: "", type: selectedOption }]);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const rowsWithType = rows.map(row => ({ ...row, type: selectedOption }));
    await addExamMark(rowsWithType);
    alert("Marks saved successfully!");
    onMarkSaved(); // refresh UI
    setRows([{ name: "", department: "", teacher: "", subject: "", marks: "", type: selectedOption }]);
  } catch (error) {
    console.error("Error during mark submission:", error);
    alert("Error saving marks.");
  }
};

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {

  //     // for (let row of rows) {
  //     //   row.type = selectedOption;
  //     //   await addExamMark(row);
  //     // }

  //     const rowsWithType = rows.map(row => ({ ...row, type: selectedOption }));
  //     await addExamMark(rowsWithType);


  //     alert("Marks saved successfully!");
  //     onMarkSaved();
  //     setRows([{ name: "", department: "", teacher: "", subject: "", marks: "", type: selectedOption }]);
  //   } catch (error) {
  //     console.error("Error during mark submission:", error);
  //     alert("Error saving marks.");
  //   }
  // };

  return (
    <form onSubmit={handleSubmit} className="bg-black p-4 rounded-lg text-white shadow-md">
      {rows.map((row, index) => (
        <div key={index} className="grid grid-cols-5 gap-2 mb-3">
          <input
            type="text"
            placeholder="Name"
            value={row.name}
            onChange={(e) => handleChange(index, "name", e.target.value)}
            className="p-2 border rounded bg-gray-900 text-white"
          />
          <input
            type="text"
            placeholder="Department"
            value={row.department}
            onChange={(e) => handleChange(index, "department", e.target.value)}
            className="p-2 border rounded bg-gray-900 text-white"
          />
          <input
            type="text"
            placeholder="Subject"
            value={row.subject}
            onChange={(e) => handleChange(index, "subject", e.target.value)}
            className="p-2 border rounded bg-gray-900 text-white"
          />
          <input
            type="text"
            placeholder="Teacher"
            value={row.teacher}
            onChange={(e) => handleChange(index, "teacher", e.target.value)}
            className="p-2 border rounded bg-gray-900 text-white"
          />
          <input
            type="number"
            placeholder="Marks"
            value={row.marks}
            onChange={(e) => handleChange(index, "marks", e.target.value)}
            className="p-2 border rounded bg-gray-900 text-white"
          />
        </div>
      ))}
      <div className="flex gap-3 mt-4">
        <button type="button" onClick={handleAddRow} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Add Row
        </button>
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Save
        </button>
      </div>
    </form>
  );
};
export default ExamMarkForm;
