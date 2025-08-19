import ClassModel from "../models/classModel.js";

// ✅ Add new class
export const addClass = async (req, res) => {
  try {
    const newClass = new ClassModel(req.body);
    await newClass.save();
    res.status(201).json({ message: "Class added", classData: newClass });
  } catch (error) {
    res.status(500).json({ message: "Error adding class", error: error.message });
  }
};

// ✅ Get all classes
export const getAllClasses = async (req, res) => {
  try {
    const classes = await ClassModel.find();
    res.status(200).json(classes);
  } catch (error) {
    res.status(500).json({ message: "Error fetching classes", error: error.message });
  }
};

// Update Class
export const updateClass = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedClass = await ClassModel.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedClass) return res.status(404).json({ message: "Class not found" });
    res.status(200).json({ message: "Class updated", classData: updatedClass });
  } catch (error) {
    res.status(500).json({ message: "Error updating class", error: error.message });
  }
};

// Delete Class
export const deleteClass = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedClass = await ClassModel.findByIdAndDelete(id);
    if (!deletedClass) return res.status(404).json({ message: "Class not found" });
    res.status(200).json({ message: "Class deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting class", error: error.message });
  }
};
