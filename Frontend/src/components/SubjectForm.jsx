import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  createSubject,
  updateSubject,
} from "../services/SubjectApi";

export default function SubjectForm({ fetchSubjects, editData, closeForm }) {
  const [formData, setFormData] = useState({
    subjectName: '',
    subjectCode: '',
    semester: '',
    department: '',
    studyMaterialLinks: '',
  });

  useEffect(() => {
    if (editData) {
      setFormData({
        subjectName: editData.subjectName,
        subjectCode: editData.subjectCode,
        semester: editData.semester,
        department: editData.department,
        studyMaterialLinks: editData.studyMaterialLinks.join(', '),
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const linksArray = formData.studyMaterialLinks
      .split(',')
      .map((link) => link.trim());

    const subjectData = {
      ...formData,
      studyMaterialLinks: linksArray,
    };

    try {
      if (editData) {
        await updateSubject(editData._id, subjectData);
      } else {
        await createSubject(subjectData);
      }
      fetchSubjects();
      closeForm();
    } catch (err) {
      console.error('Submit Error:', err);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-lg shadow-md grid grid-cols-1 gap-4 mb-6"
    >
      <input
        name="subjectName"
        value={formData.subjectName}
        onChange={handleChange}
        placeholder="Subject Name"
        className="p-2 border rounded text-gray-800 w-full"
        required
      />
      <input
        name="subjectCode"
        value={formData.subjectCode}
        onChange={handleChange}
        placeholder="Subject Code"
        className="p-2 border rounded text-gray-800 w-full"
        required
      />
      <input
        name="semester"
        value={formData.semester}
        onChange={handleChange}
        placeholder="Semester"
        className="p-2 border rounded text-gray-800 w-full"
        required
      />
      <input
        name="department"
        value={formData.department}
        onChange={handleChange}
        placeholder="Department"
        className="p-2 border rounded text-gray-800 w-full"
        required
      />
      <input
        name="studyMaterialLinks"
        value={formData.studyMaterialLinks}
        onChange={handleChange}
        placeholder="Study Material Links (comma separated)"
        className="p-2 border rounded text-gray-800 w-full"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          {editData ? 'Update' : 'Add'}
        </button>
        <button
          type="button"
          onClick={closeForm}
          className="flex items-center gap-1 px-4 py-2 text-red-600 hover:text-white hover:bg-red-500 border border-red-500 rounded transition"
        >
          <X size={16} />
          Cancel
        </button>
      </div>
    </motion.form>
  );
}