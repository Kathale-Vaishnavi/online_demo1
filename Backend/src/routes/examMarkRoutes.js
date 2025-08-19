import express from "express";
import { addExamMark, getExamMarks } from "../controller/examMarkController.js";

const router = express.Router();

router.post("/add", addExamMark);
router.get("/get", getExamMarks);

export default router;
