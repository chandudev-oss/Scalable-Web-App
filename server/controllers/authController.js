import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { validationResult } from 'express-validator';

const token = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const checkErrors = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: 'Validation failed', errors: errors.array() });
    return true;
  }
  return false;
};

export const register = async (req, res) => {
  try {
    if (checkErrors(req, res)) return;
    
    const name = (req.body.name || req.body.username || '').trim();
    const { email, password } = req.body;
    
    if (!name) return res.status(400).json({ message: 'Name required' });
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    
    const user = await User.create({ name, email, password });
    res.status(201).json({
      message: 'Registration successful',
      token: token(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const login = async (req, res) => {
  try {
    if (checkErrors(req, res)) return;
    
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    res.json({
      message: 'Login successful',
      token: token(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


