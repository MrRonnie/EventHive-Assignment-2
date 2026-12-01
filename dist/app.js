"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const AppError_1 = require("./utils/AppError");
const error_middleware_1 = __importDefault(require("./middleware/error.middleware"));
const auth_route_1 = __importDefault(require("./modules/auth/auth.route"));
const event_route_1 = __importDefault(require("./modules/event/event.route"));
const booking_route_1 = __importDefault(require("./modules/booking/booking.route"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "This is root route",
        author: "Ronnie",
    });
});
app.use("/api/v1/auth", auth_route_1.default);
app.use("/api/v1/events", event_route_1.default);
app.use("/api/v1/bookings", booking_route_1.default);
app.use((req, res, next) => {
    next(new AppError_1.AppError(404, "Route not found"));
});
app.use(error_middleware_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map