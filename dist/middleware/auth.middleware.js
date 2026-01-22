"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jwt_util_1 = require("../utils/jwt.util");
const authenticate = (req, res, next) => {
    // Skip authentication for OPTIONS requests
    if (req.method === 'OPTIONS') {
        next();
        return;
    }
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ error: 'Access token required' });
            return;
        }
        const token = authHeader.substring(7);
        const user = (0, jwt_util_1.verifyAccessToken)(token);
        req.user = user;
        next();
    }
    catch (error) {
        res.status(401).json({ error: 'Invalid or expired access token' });
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=auth.middleware.js.map