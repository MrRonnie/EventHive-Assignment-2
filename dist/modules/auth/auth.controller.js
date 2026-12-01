"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const auth_service_1 = require("./auth.service");
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const AppError_1 = require("../../utils/AppError");
const signup = async (req, res) => {
    const { name, email, password, role } = req.body;
    if ([name, email, password].some((field) => !field)) {
        throw new AppError_1.AppError(400, "Name, email, and password are required");
    }
    if (role !== undefined && role !== "attendee" && role !== "organizer") {
        throw new AppError_1.AppError(400, "role must be attendee or organizer");
    }
    const result = await auth_service_1.authService.signupUser(name, email, password, role);
    (0, sendResponse_1.default)(res, {
        statusCode: 201,
        message: "User registered successfully",
        data: result,
    });
};
const login = async (req, res) => {
    const { email, password } = req.body;
    if ([email, password].some((field) => !field)) {
        throw new AppError_1.AppError(400, "Email and password are required");
    }
    const result = await auth_service_1.authService.loginUser({ email, password });
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        message: "Login successful",
        data: result,
    });
};
exports.authController = {
    signup,
    login,
};
//# sourceMappingURL=auth.controller.js.map