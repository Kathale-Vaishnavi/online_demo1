import axios from 'axios';

const API = 'http://localhost:5000/api/subjects';

export const getSubjects = () => axios.get(API);
export const createSubject = (data) => axios.post(API, data);
export const updateSubject = (id, data) => axios.put(`${API}/${id}, data`);
export const deleteSubject = (id) => axios.delete(`${API}/${id}`);