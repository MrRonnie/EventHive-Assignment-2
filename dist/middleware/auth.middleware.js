"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const AppError_1 = require("../utils/AppError");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = __importDefault(require("../config/env"));
const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        throw new AppError_1.AppError(401, "unauthorized access");
    }
    let authToken;
    if (authHeader.startsWith("Bearer ")) {
        authToken = authHeader.split(" ")[1];
    }
    else {
        authToken = authHeader;
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(authToken, env_1.default.jwt_secret);
        req.user = decoded;
        next();
    }
    catch (err) {
        throw new AppError_1.AppError(401, "Invalid or expired token");
    }
};
const authorizedRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            throw new AppError_1.AppError(403, "Forbidden: You don't have access!");
        }
        next();
    };
};
exports.authMiddleware = { verifyToken, authorizedRoles };
//# sourceMappingURL=auth.middleware.js.map