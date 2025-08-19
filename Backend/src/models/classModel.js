import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  year: String,
  semester: String,
  time: String,
  date: String,
  day: String,
  previousLecture: String,
  previousStaff: String,
  manageLecture: String,
  manageStaff: String,
});

const ClassModel = mongoose.model("Class", classSchema);
export default ClassModel;
