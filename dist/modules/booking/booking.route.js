"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const booking_controller_1 = require("./booking.controller");
const bookingRouter = (0, express_1.Router)();
bookingRouter.post("/", auth_middleware_1.authMiddleware.verifyToken, booking_controller_1.bookingController.createBooking);
bookingRouter.get("/", auth_middleware_1.authMiddleware.verifyToken, booking_controller_1.bookingController.getUserBookings);
bookingRouter.patch("/:id/cancel", auth_middleware_1.authMiddleware.verifyToken, booking_controller_1.bookingController.cancelBooking);
exports.default = bookingRouter;
//# sourceMappingURL=booking.route.js.map