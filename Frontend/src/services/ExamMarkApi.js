import axios from "axios";

const API_URL = "http://localhost:5000/api/exammarks";

// Add new exam mark
export const addExamMark = async (markData) => {
  try {
    const response = await axios.post(`${API_URL}/add`, markData);
    return response.data;
  } catch (error) {
    console.error("Error adding exam mark:", error);
    throw error;
  }
};

// Get all marks by type
export const getAllExamMarks = async (type) => {
  try {
    const response = await axios.get(`${API_URL}/get`, {
      params: { type },
    });
    return response.data;
  } catch (error) {
    console.error("Error getting exam marks:", error);
    throw error;
  }
};
