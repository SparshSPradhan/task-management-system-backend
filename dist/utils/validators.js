"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeString = exports.validateTaskStatus = exports.validatePassword = exports.validateEmail = void 0;
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
exports.validateEmail = validateEmail;
const validatePassword = (password) => {
    if (password.length < 6) {
        return { valid: false, message: 'Password must be at least 6 characters long' };
    }
    return { valid: true };
};
exports.validatePassword = validatePassword;
const validateTaskStatus = (status) => {
    return ['PENDING', 'COMPLETED'].includes(status);
};
exports.validateTaskStatus = validateTaskStatus;
const sanitizeString = (str) => {
    return str.trim();
};
exports.sanitizeString = sanitizeString;
//# sourceMappingURL=validators.js.map