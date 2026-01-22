"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRefreshToken = exports.verifyAccessToken = exports.generateRefreshToken = exports.generateAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const ACCESS_EXPIRY = process.env.JWT_ACCESS_EXPIRY || '15m';
const REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY || '7d';
const generateAccessToken = (user) => {
    const options = {
        expiresIn: ACCESS_EXPIRY,
    };
    return jsonwebtoken_1.default.sign({ id: user.id, email: user.email, name: user.name }, ACCESS_SECRET, options);
};
exports.generateAccessToken = generateAccessToken;
const generateRefreshToken = (user) => {
    const options = {
        expiresIn: REFRESH_EXPIRY,
    };
    return jsonwebtoken_1.default.sign({ id: user.id, email: user.email }, REFRESH_SECRET, options);
};
exports.generateRefreshToken = generateRefreshToken;
const verifyAccessToken = (token) => {
    const decoded = jsonwebtoken_1.default.verify(token, ACCESS_SECRET);
    return {
        id: decoded.id,
        email: decoded.email,
        name: decoded.name,
    };
};
exports.verifyAccessToken = verifyAccessToken;
const verifyRefreshToken = (token) => {
    const decoded = jsonwebtoken_1.default.verify(token, REFRESH_SECRET);
    return {
        id: decoded.id,
        email: decoded.email,
    };
};
exports.verifyRefreshToken = verifyRefreshToken;
//# sourceMappingURL=jwt.util.js.map