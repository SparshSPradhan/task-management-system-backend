"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const authService = new auth_service_1.AuthService();
class AuthController {
    async register(req, res) {
        try {
            const result = await authService.register(req.body);
            res.status(201).json(result);
        }
        catch (error) {
            if (error.message === 'User with this email already exists') {
                res.status(409).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: 'Registration failed' });
            }
        }
    }
    async login(req, res) {
        try {
            const result = await authService.login(req.body);
            res.status(200).json(result);
        }
        catch (error) {
            if (error.message === 'Invalid credentials') {
                res.status(401).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: 'Login failed' });
            }
        }
    }
    async refresh(req, res) {
        try {
            const { refreshToken } = req.body;
            if (!refreshToken) {
                res.status(400).json({ error: 'Refresh token required' });
                return;
            }
            const result = await authService.refreshToken(refreshToken);
            res.status(200).json(result);
        }
        catch (error) {
            res.status(401).json({ error: 'Invalid refresh token' });
        }
    }
    async logout(req, res) {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }
            await authService.logout(req.user.id);
            res.status(200).json({ message: 'Logged out successfully' });
        }
        catch (error) {
            res.status(500).json({ error: 'Logout failed' });
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map