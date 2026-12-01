"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const auth_repository_1 = require("./auth.repository");
const AppError_1 = require("../../utils/AppError");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = __importDefault(require("../../config/env"));
const signupUser = async (name, email, password, role) => {
    const existingUser = await auth_repository_1.authRepository.findUserByEmail(email);
    if (existingUser.rowCount && existingUser.rowCount > 0) {
        throw new AppError_1.AppError(409, "Email already registered");
    }
    const hashPassword = await bcryptjs_1.default.hash(password, 10);
    const result = await auth_repository_1.authRepository.createUser(name, email, hashPassword, role ?? "attendee");
    return result.rows[0];
};
const loginUser = async (payload) => {
    const { email, password } = payload;
    const user = await auth_repository_1.authRepository.findUserByEmail(email);
    if (user.rowCount === 0) {
        throw new AppError_1.AppError(401, "Invalid Credentials");
    }
    const matchPassword = await bcryptjs_1.default.compare(password, user.rows[0].password);
    if (!matchPassword) {
        throw new AppError_1.AppError(401, "Invalid Credentials");
    }
    const jwtPayload = {
        id: user.rows[0].id,
        role: user.rows[0].role,
    };
    const token = jsonwebtoken_1.default.sign(jwtPayload, env_1.default.jwt_secret, {
        expiresIn: env_1.default.jwt_expires_in,
    });
    const safeUser = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role,
    };
    return { token, user: safeUser };
};
exports.authService = {
    signupUser,
    loginUser,
};
//# sourceMappingURL=auth.service.js.map