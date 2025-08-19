import FacultyAssign from '../models/FacultyAssign.js';

// Create assignment
export const createAssignment = async (req, res) => {
  try {
    const newAssignment = new FacultyAssign(req.body);
    await newAssignment.save();
    res.status(201).json({ message: 'Assignment added successfully', assignment: newAssignment });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add assignment', error: error.message });
  }
};

// Get all assignments
export const getAssignments = async (req, res) => {
  try {
    const assignments = await FacultyAssign.find();
    res.status(200).json(assignments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch assignments', error: error.message });
  }
};

// Update assignment
export const updateAssignment = async (req, res) => {
  try {
    const updated = await FacultyAssign.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: 'Assignment updated successfully', assignment: updated });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update assignment', error: error.message });
  }
};

// Delete assignment
export const deleteAssignment = async (req, res) => {
  try {
    await FacultyAssign.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Assignment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete assignment', error: error.message });
  }
};