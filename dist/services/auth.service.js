"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const database_1 = __importDefault(require("../config/database"));
const password_util_1 = require("../utils/password.util");
const jwt_util_1 = require("../utils/jwt.util");
class AuthService {
    async register(input) {
        const { email, password, name } = input;
        // Check if user exists
        const existingUser = await database_1.default.user.findUnique({
            where: { email }
        });
        if (existingUser) {
            throw new Error('User with this email already exists');
        }
        // Hash password
        const hashedPassword = await (0, password_util_1.hashPassword)(password);
        // Create user
        const user = await database_1.default.user.create({
            data: {
                email,
                password: hashedPassword,
                name
            },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true
            }
        });
        // Generate tokens
        const accessToken = (0, jwt_util_1.generateAccessToken)(user);
        const refreshToken = (0, jwt_util_1.generateRefreshToken)(user);
        // Save refresh token
        await database_1.default.user.update({
            where: { id: user.id },
            data: { refreshToken }
        });
        return { user, accessToken, refreshToken };
    }
    async login(input) {
        const { email, password } = input;
        // Find user
        const user = await database_1.default.user.findUnique({
            where: { email }
        });
        if (!user) {
            throw new Error('Invalid credentials');
        }
        // Verify password
        const isValidPassword = await (0, password_util_1.comparePassword)(password, user.password);
        if (!isValidPassword) {
            throw new Error('Invalid credentials');
        }
        // Generate tokens
        const accessToken = (0, jwt_util_1.generateAccessToken)(user);
        const refreshToken = (0, jwt_util_1.generateRefreshToken)(user);
        // Save refresh token
        await database_1.default.user.update({
            where: { id: user.id },
            data: { refreshToken }
        });
        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            },
            accessToken,
            refreshToken
        };
    }
    async refreshToken(token) {
        try {
            // Verify refresh token
            const decoded = (0, jwt_util_1.verifyRefreshToken)(token);
            // Find user
            const user = await database_1.default.user.findUnique({
                where: { id: decoded.id }
            });
            if (!user || user.refreshToken !== token) {
                throw new Error('Invalid refresh token');
            }
            // Generate new tokens
            const accessToken = (0, jwt_util_1.generateAccessToken)(user);
            const refreshToken = (0, jwt_util_1.generateRefreshToken)(user);
            // Update refresh token
            await database_1.default.user.update({
                where: { id: user.id },
                data: { refreshToken }
            });
            return { accessToken, refreshToken };
        }
        catch (error) {
            throw new Error('Invalid refresh token');
        }
    }
    async logout(userId) {
        await database_1.default.user.update({
            where: { id: userId },
            data: { refreshToken: null }
        });
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map