"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const authRouter = (0, express_1.Router)();
authRouter.post("/signup", auth_controller_1.authController.signup);
authRouter.post("/login", auth_controller_1.authController.login);
exports.default = authRouter;
//# sourceMappingURL=auth.route.js.map