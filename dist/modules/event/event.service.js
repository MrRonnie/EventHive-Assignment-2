"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventService = void 0;
const AppError_1 = require("../../utils/AppError");
const event_repository_1 = require("./event.repository");
const createEvent = async (title, description, category, date, location, total_seats, price, organizer_id) => {
    const available_seats = total_seats;
    const result = await event_repository_1.eventRepository.createEvent(title, description, category, date, location, total_seats, available_seats, price, organizer_id);
    return result.rows[0];
};
const getAllEvents = async (search) => {
    const result = await event_repository_1.eventRepository.getAllEvents(search);
    return result.rows;
};
const getEventById = async (id) => {
    const eventResult = await event_repository_1.eventRepository.getEventById(id);
    if (eventResult.rowCount === 0) {
        throw new AppError_1.AppError(404, "Event not found");
    }
    const event = eventResult.rows[0];
    const organizerResult = await event_repository_1.eventRepository.getOrganizerById(event.organizer_id);
    const organizer = organizerResult.rows[0];
    const result = { ...event, organizer: organizer };
    return result;
};
const updateEvent = async (id, userId, title, description, category, date, location, total_seats, price) => {
    const eventResult = await event_repository_1.eventRepository.getEventById(id);
    if (eventResult.rowCount === 0) {
        throw new AppError_1.AppError(404, "Event not found");
    }
    const event = eventResult.rows[0];
    if (event.organizer_id !== userId) {
        throw new AppError_1.AppError(403, "Forbidden: access denied!!");
    }
    const updateTheFields = {};
    if (title !== undefined)
        updateTheFields.title = title;
    if (description !== undefined)
        updateTheFields.description = description;
    if (category !== undefined)
        updateTheFields.category = category;
    if (date !== undefined)
        updateTheFields.date = date;
    if (location !== undefined)
        updateTheFields.location = location;
    if (price !== undefined)
        updateTheFields.price = price;
    if (total_seats !== undefined) {
        const soldResult = await event_repository_1.eventRepository.getConfirmedTicketsSold(id);
        const sold = Number(soldResult.rows[0].sold);
        const available_seats = total_seats - sold;
        if (available_seats < 0) {
            throw new AppError_1.AppError(400, "Total seats cannot be less than tickets already sold");
        }
        updateTheFields.total_seats = total_seats;
        updateTheFields.available_seats = available_seats;
    }
    const result = await event_repository_1.eventRepository.updateEvent(id, updateTheFields);
    return result.rows[0];
};
const deleteEvent = async (id, userId) => {
    const eventResult = await event_repository_1.eventRepository.getEventById(id);
    if (eventResult.rowCount === 0) {
        throw new AppError_1.AppError(404, "Event not found");
    }
    const event = eventResult.rows[0];
    if (event.organizer_id !== userId) {
        throw new AppError_1.AppError(403, "Forbidden: access denied!!");
    }
    const result = await event_repository_1.eventRepository.confirmedBookings(id);
    const count = Number(result.rows[0].count);
    if (count > 0) {
        throw new AppError_1.AppError(400, "Cannot delete event with confirmed bookings");
    }
    await event_repository_1.eventRepository.deleteEvent(id);
};
exports.eventService = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent,
};
//# sourceMappingURL=event.service.js.map