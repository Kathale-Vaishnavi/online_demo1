// Backend > models > assignmentModel.js

import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Faculty User
    required: true,
  },
  title: String,
  subject: String,
  description: String,
  deadline: Date,
  fileUrl: String, // for file upload
  classYear: String, // e.g., "SY"
  semester: String, // e.g., "Sem 3"
}, { timestamps: true });

export const Assignment = mongoose.model("Assignment", assignmentSchema);
