import express from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

const emailRule = body('email').isEmail().normalizeEmail().withMessage('Valid email required');
const passwordRule = body('password').isLength({ min: 6 }).withMessage('Min 6 characters');

router.post('/register', [
  body('name').optional().trim(),
  body('username').optional().trim(),
  emailRule,
  passwordRule,
], register);

router.post('/login', [emailRule, body('password').notEmpty()], login);

export default router;
