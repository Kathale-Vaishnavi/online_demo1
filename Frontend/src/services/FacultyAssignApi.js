import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/faculty';

// ✅ Function to get all assignments
export const getFacultyAssignments = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

// ✅ Function to add a new assignment
export const addFacultyAssignment = async (data) => {
  const res = await axios.post(BASE_URL, data);
  return res.data;
};

// ✅ Function to update an assignment
export const updateFacultyAssignment = async (id, data) => {
  const res = await axios.put(`${BASE_URL}/${id}, data`);
  return res.data;
};

// ✅ Function to delete an assignment
export const deleteFacultyAssignment = async (id) => {
  const res = await axios.delete(`${BASE_URL}/${id}`);
  return res.data;
};