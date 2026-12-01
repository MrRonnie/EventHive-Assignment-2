"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AppError_1 = require("../utils/AppError");
const globalErrorHandler = (err, req, res, next) => {
    console.error(err);
    if (err instanceof AppError_1.AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }
    else {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
exports.default = globalErrorHandler;
//# sourceMappingURL=error.middleware.js.map