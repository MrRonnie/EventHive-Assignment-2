"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingService = void 0;
const AppError_1 = require("../../utils/AppError");
const booking_repository_1 = require("./booking.repository");
const createBooking = async (eventId, attendeeId, ticketsBooked) => {
    const eventResult = await booking_repository_1.bookingRepository.getEventById(eventId);
    if (eventResult.rowCount === 0) {
        throw new AppError_1.AppError(404, "Event not found");
    }
    const event = eventResult.rows[0];
    if (event.organizer_id === attendeeId) {
        throw new AppError_1.AppError(403, "Organizer booking own event");
    }
    if (event.date < Date.now()) {
        throw new AppError_1.AppError(400, "event already passed");
    }
    if (event.available_seats < ticketsBooked) {
        throw new AppError_1.AppError(400, "insufficient seats");
    }
    const total_price = Number(event.price) * ticketsBooked;
    const result = await booking_repository_1.bookingRepository.createBooking(eventId, attendeeId, ticketsBooked, total_price);
    return result.rows[0];
};
const getUserBookings = async (id) => {
    const bookingsResult = await booking_repository_1.bookingRepository.getBookingsByUserId(id);
    const bookings = bookingsResult.rows;
    const results = [];
    for (const booking of bookings) {
        const eventResult = await booking_repository_1.bookingRepository.getEventById(booking.event_id);
        const event = eventResult.rows[0];
        results.push({
            id: booking.id,
            event: {
                id: event.id,
                title: event.title,
                date: event.date,
                location: event.location,
            },
            tickets_booked: booking.tickets_booked,
            total_price: booking.total_price,
            status: booking.status,
            created_at: booking.created_at,
        });
    }
    return results;
};
const cancelBooking = async (bookingId, userId) => {
    const bookingsResult = await booking_repository_1.bookingRepository.getBookingById(bookingId);
    if (bookingsResult.rowCount === 0) {
        throw new AppError_1.AppError(404, "Booking not found");
    }
    const booking = bookingsResult.rows[0];
    if (booking.attendee_id !== userId) {
        throw new AppError_1.AppError(403, "Not your booking");
    }
    if (booking.status === "cancelled") {
        throw new AppError_1.AppError(409, "Booking already cancelled");
    }
    const eventResult = await booking_repository_1.bookingRepository.getEventById(booking.event_id);
    const event = eventResult.rows[0];
    if (event.date < Date.now()) {
        throw new AppError_1.AppError(400, "event already passed");
    }
    const result = await booking_repository_1.bookingRepository.cancelBooking(bookingId, booking.event_id, booking.tickets_booked);
    return result.rows[0];
};
exports.bookingService = {
    createBooking,
    getUserBookings,
    cancelBooking,
};
//# sourceMappingURL=booking.service.js.map