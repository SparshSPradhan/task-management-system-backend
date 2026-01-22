
import { Request, Response, NextFunction } from 'express';
import { validateEmail, validatePassword } from '../utils/validators';

export const validateRegistration = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Skip validation for OPTIONS requests
  if (req.method === 'OPTIONS') {
    next();
    return;
  }

  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    res.status(400).json({ error: 'Email, password, and name are required' });
    return;
  }

  if (!validateEmail(email)) {
    res.status(400).json({ error: 'Invalid email format' });
    return;
  }

  const passwordValidation = validatePassword(password);
  if (!passwordValidation.valid) {
    res.status(400).json({ error: passwordValidation.message });
    return;
  }

  next();
};

export const validateLogin = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Skip validation for OPTIONS requests
  if (req.method === 'OPTIONS') {
    next();
    return;
  }

  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' });
    return;
  }

  next();
};

export const validateTaskCreation = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Skip validation for OPTIONS requests
  if (req.method === 'OPTIONS') {
    next();
    return;
  }

  const { title } = req.body;

  if (!title || title.trim().length === 0) {
    res.status(400).json({ error: 'Task title is required' });
    return;
  }

  if (title.length > 255) {
    res.status(400).json({ error: 'Task title must not exceed 255 characters' });
    return;
  }

  next();
};