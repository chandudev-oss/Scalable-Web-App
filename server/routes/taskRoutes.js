import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/authMiddleware.js';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/taskController.js';

const router = express.Router();
router.use(protect);

const validation = [
  body('title').trim().notEmpty().withMessage('Title required'),
  body('description').optional().trim(),
  body('status').optional().isIn(['pending', 'completed']),
];

router.get('/', getTasks);
router.post('/', validation, createTask);
router.put('/:id', validation, updateTask);
router.delete('/:id', deleteTask);

export default router;
