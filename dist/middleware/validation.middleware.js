"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTaskCreation = exports.validateLogin = exports.validateRegistration = void 0;
const validators_1 = require("../utils/validators");
const validateRegistration = (req, res, next) => {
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
    if (!(0, validators_1.validateEmail)(email)) {
        res.status(400).json({ error: 'Invalid email format' });
        return;
    }
    const passwordValidation = (0, validators_1.validatePassword)(password);
    if (!passwordValidation.valid) {
        res.status(400).json({ error: passwordValidation.message });
        return;
    }
    next();
};
exports.validateRegistration = validateRegistration;
const validateLogin = (req, res, next) => {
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
exports.validateLogin = validateLogin;
const validateTaskCreation = (req, res, next) => {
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
exports.validateTaskCreation = validateTaskCreation;
//# sourceMappingURL=validation.middleware.js.map