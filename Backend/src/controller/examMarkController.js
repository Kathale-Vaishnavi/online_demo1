import ExamMark from "../models/examMarkModel.js";
export const addExamMark = async (req, res) => {
  try {
    console.log("Sending markData:", req.body);

    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: "Expected an array of marks." });
    }

    const savedMarks = await ExamMark.insertMany(req.body);
    res.status(201).json(savedMarks);
  } catch (error) {
    console.error("Error adding exam mark:", error);
    res.status(500).json({ message: error.message });
  }
};

// export const addExamMark = async (req, res) => {
//   try {
//     console.log("Sending markData:", req.body); // ✅ Debug साठी उपयोगी
//     const mark = new ExamMark(req.body);
//     await mark.save();
//     res.status(201).json(mark);
//   } catch (error) {
//     console.error("Error adding exam mark:", error);
//     res.status(500).json({ message: error.message });
//   }
// };

export const getExamMarks = async (req, res) => {
  try {
    const { type } = req.query;
    const query = type ? { type } : {};
    const marks = await ExamMark.find(query);
    res.status(200).json(marks);
  } catch (error) {
    console.error("Error fetching exam marks:", error);
    res.status(500).json({ message: error.message });
  }
};
