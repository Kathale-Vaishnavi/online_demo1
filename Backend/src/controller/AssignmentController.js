// Backend > controllers > assignmentController.js

import { Assignment } from '../models/assignmentModel.js';

// 1. Add assignment (faculty only)
export const createAssignment = async (req, res) => {
  try {
    const newAssignment = new Assignment({
      ...req.body,
      facultyId: req.user.id, // from token
    });
    await newAssignment.save();
    res.status(201).json(newAssignment);
  } catch (error) {
    res.status(500).json({ message: "Error creating assignment" });
  }
};

// 2. Get faculty-specific assignments
export const getAssignmentsByFaculty = async (req, res) => {
  try {
    const assignments = await Assignment.find({ facultyId: req.user.id });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching assignments" });
  }
};

// 3. Get student view – assignments based on class/semester
export const getAssignmentsForClass = async (req, res) => {
  const { classYear, semester } = req.query;
  try {
    const assignments = await Assignment.find({ classYear, semester });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching assignments" });
  }
};
