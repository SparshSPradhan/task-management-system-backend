"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const validation_middleware_1 = require("../middleware/validation.middleware");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
const authController = new auth_controller_1.AuthController();
router.post('/register', validation_middleware_1.validateRegistration, (req, res) => authController.register(req, res));
router.post('/login', validation_middleware_1.validateLogin, (req, res) => authController.login(req, res));
router.post('/refresh', (req, res) => authController.refresh(req, res));
router.post('/logout', auth_middleware_1.authenticate, (req, res) => authController.logout(req, res));
exports.default = router;
//# sourceMappingURL=auth.routes.js.map