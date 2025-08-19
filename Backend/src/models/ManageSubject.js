import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  subjectName: { type: String, required: true },
  subjectCode: { type: String, required: true },
  semester: { type: String, required: true },
  department: { type: String, required: true },
  studyMaterialLinks: [String],
});

export default mongoose.model('ManageSubject', subjectSchema);