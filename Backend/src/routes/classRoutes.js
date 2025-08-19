import express from "express";
import { addClass, getAllClasses, updateClass,deleteClass, } from "../controller/classController.js";
const router = express.Router();

router.post("/add", addClass);         // POST - add class
router.get("/all", getAllClasses);     // GET - all classes
router.put("/update/:id", updateClass);   // ✅ update route
router.delete("/delete/:id", deleteClass); // ✅ delete route

export default router;
 