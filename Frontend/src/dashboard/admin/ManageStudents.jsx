// src/pages/ManageStudent.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManageStudent() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    department: '',
    year: '',
    semester: '',
    email: ''
  });

  const [editId, setEditId] = useState(null);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create or Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/students/${editId}, formData`);
      } else {
        await axios.post("http://localhost:5000/api/students", formData);
      }
      setFormData({
        name: '',
        rollNo: '',
        department: '',
        year: '',
        semester: '',
        email: ''
      });
      setEditId(null);
      fetchStudents();
    } catch (err) {
      console.error("Error saving student:", err);
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData(student);
    setEditId(student._id);
  };

  // Delete student
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.error("Error deleting student:", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">{editId ? "Edit" : "Add"} Student</h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-6">
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="border p-2" required />
        <input name="rollNo" placeholder="Roll No" value={formData.rollNo} onChange={handleChange} className="border p-2" required />
        <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} className="border p-2" required />
        <input name="year" placeholder="Year" value={formData.year} onChange={handleChange} className="border p-2" required />
        <input name="semester" placeholder="Semester" value={formData.semester} onChange={handleChange} className="border p-2" required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-2" required />
        
        <button type="submit" className="col-span-2 bg-blue-600 text-white py-2 rounded">
          {editId ? "Update" : "Add"} Student
        </button>
      </form>

      <h2 className="text-xl font-bold mb-4">Student List</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Roll No</th>
            <th className="border p-2">Dept</th>
            <th className="border p-2">Year</th>
            <th className="border p-2">Sem</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td className="border p-2">{student.name}</td>
              <td className="border p-2">{student.rollNo}</td>
              <td className="border p-2">{student.department}</td>
              <td className="border p-2">{student.year}</td>
              <td className="border p-2">{student.semester}</td>
              <td className="border p-2">{student.email}</td>
              <td className="border p-2">
                <button onClick={() => handleEdit(student)} className="bg-yellow-400 px-2 py-1 rounded mr-2">Edit</button>
                <button onClick={() => handleDelete(student._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}