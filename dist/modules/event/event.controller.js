"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventController = void 0;
const AppError_1 = require("../../utils/AppError");
const event_service_1 = require("./event.service");
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const createEvent = async (req, res) => {
    const { title, description, category, date, location, total_seats, price } = req.body;
    const organizer_id = req.user.id;
    if ([title, description, category, date, location].some((field) => !field)) {
        throw new AppError_1.AppError(400, "All are required field");
    }
    if (total_seats === undefined || price === undefined) {
        throw new AppError_1.AppError(400, "All are required field");
    }
    if (total_seats <= 0) {
        throw new AppError_1.AppError(400, "total seats must be greater than 0");
    }
    if (price < 0) {
        throw new AppError_1.AppError(400, "price must be 0 or greater");
    }
    const result = await event_service_1.eventService.createEvent(title, description, category, date, location, total_seats, price, organizer_id);
    (0, sendResponse_1.default)(res, {
        statusCode: 201,
        message: "Event created successfully",
        data: result,
    });
};
const getAllEvents = async (req, res) => {
    const search = req.query.search;
    const result = await event_service_1.eventService.getAllEvents(search);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        message: "Events retrieved successfully",
        data: result,
    });
};
const getEventById = async (req, res) => {
    const idParam = req.params.id;
    const id = Number(idParam);
    if (Number.isNaN(id)) {
        throw new AppError_1.AppError(400, "Invalid id");
    }
    const result = await event_service_1.eventService.getEventById(id);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        message: "Event retrieved successfully",
        data: result,
    });
};
const updateEvent = async (req, res) => {
    const idParam = req.params.id;
    const id = Number(idParam);
    if (Number.isNaN(id)) {
        throw new AppError_1.AppError(400, "Invalid id");
    }
    const userId = req.user.id;
    const { title, description, category, date, location, total_seats, price } = req.body;
    if (total_seats !== undefined && total_seats <= 0) {
        throw new AppError_1.AppError(400, "total seats must be greater than 0");
    }
    if (price !== undefined && price < 0) {
        throw new AppError_1.AppError(400, "price must be 0 or greater");
    }
    if ([title, description, category, date, location, total_seats, price].every((field) => field === undefined)) {
        throw new AppError_1.AppError(400, "At least one field is required");
    }
    const result = await event_service_1.eventService.updateEvent(id, userId, title, description, category, date, location, total_seats, price);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        message: "Event updated successfully",
        data: result,
    });
};
const deleteEvent = async (req, res) => {
    const idParam = req.params.id;
    const id = Number(idParam);
    if (Number.isNaN(id)) {
        throw new AppError_1.AppError(400, "Invalid id");
    }
    const userId = req.user.id;
    await event_service_1.eventService.deleteEvent(id, userId);
    (0, sendResponse_1.default)(res, {
        statusCode: 200,
        message: "Event deleted successfully",
        data: null,
    });
};
exports.eventController = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent,
};
//# sourceMappingURL=event.controller.js.map