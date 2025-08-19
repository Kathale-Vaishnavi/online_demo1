import mongoose from 'mongoose';

const facultyAssignSchema = new mongoose.Schema({
  department: { type: String, required: true },
  semester: { type: String, required: true },
  subject: { type: String, required: true },
  teacher: { type: String, required: true },
});

export default mongoose.model('FacultyAssign', facultyAssignSchema);