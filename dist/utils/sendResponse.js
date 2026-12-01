"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sendResponse = (res, response) => {
    res.status(response.statusCode).json({
        success: true,
        message: response.message,
        data: response.data,
    });
};
exports.default = sendResponse;
//# sourceMappingURL=sendResponse.js.map