import mongoose from "mongoose";

const examMarkSchema = new mongoose.Schema({
  name:String,
  department:String,
  teacher: String,
  subject:String,
  marks: Number,// UT 1, UT 2, etc.
}, { timestamps: true });

const ExamMark = mongoose.model("ExamMark", examMarkSchema);

export default ExamMark;


