"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingController = void 0;
const AppError_1 = require("../../utils/AppError");
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const booking_service_1 = require("./booking.service");
const createBooking = async (req, res) => {
    const { event_id, tickets_booked } = req.body;
    const user_id = req.user.id;
    if (event_id === undefined || tickets_booked === undefined) {
        throw new AppError_1.AppError(400, "All are required field");
    }
    if (tickets_booked <= 0) {
        throw new AppError_1.AppError(400, "tickets booked must be at least 1");
    }
    const result = await booking_service_1.bookingService.createBooking(event_id, user_id, tickets_booked);
    (0, sendResponse_1.default)(res, {
        statusCode: 201,
        message: "Tickets booked successfully",
        data: result,
    });
};
const getUserBookings = async (req, res) => {
    const userId = req.user.id;
    const result = await booking_service_1.bookingService.getUserBookings(userId);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        message: "Bookings retrieved successfully",
        data: result,
    });
};
const cancelBooking = async (req, res) => {
    const idParam = req.params.id;
    const id = Number(idParam);
    if (Number.isNaN(id)) {
        throw new AppError_1.AppError(400, "Invalid id");
    }
    const userId = req.user.id;
    const result = await booking_service_1.bookingService.cancelBooking(id, userId);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        message: "Booking cancelled successfully",
        data: result,
    });
};
exports.bookingController = {
    createBooking,
    getUserBookings,
    cancelBooking,
};
//# sourceMappingURL=booking.controller.js.map