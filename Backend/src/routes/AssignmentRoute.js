// Backend > routes > assignmentRoutes.js

import express from "express";
import {
  createAssignment,
  getAssignmentsByFaculty,
  getAssignmentsForClass,
} from "../controllers/assignmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add", protect, createAssignment);
router.get("/faculty", protect, getAssignmentsByFaculty);
router.get("/student", protect, getAssignmentsForClass);

export default router;
