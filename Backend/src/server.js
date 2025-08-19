
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/AuthRoute.js";
import classRoutes from "./routes/classRoutes.js"; // ✅ Corrected path & name
import FacultyAssignRoutes from "./routes/FacultyAssignRoutes.js";
import examMarkRoutes from "./routes/examMarkRoutes.js";
import subjectRoutes from "./routes/subjectRoutes.js";
import AdminRoute from "./routes/AdminRoute.js";
import AssignmentRoutes from './routes/AssignmentRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/v1/auth", authRouter);       // Existing Auth Route
app.use("/api/classes", classRoutes);      // Updated route for ManageClasses
app.use('/api/faculty', FacultyAssignRoutes);
app.use("/api/exammarks", examMarkRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/admin', AdminRoute);
app.use("/api/assignments",AssignmentRoutes);

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(5000, () => console.log("🚀 Server running on port 5000"));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
