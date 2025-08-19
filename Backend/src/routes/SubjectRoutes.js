import express from 'express';
import { createSubject, getAllSubjects, updateSubject, deleteSubject } from '../controller/SubjectController.js';

const router = express.Router();

router.get('/all', getAllSubjects); // for suggestion dropdown

router.post('/', createSubject);
router.get('/', getAllSubjects);
router.put('/:id', updateSubject);
router.delete('/:id', deleteSubject);

export default router;