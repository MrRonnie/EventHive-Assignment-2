"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingRepository = void 0;
const db_1 = require("../../config/db");
const createBooking = async (eventId, attendeeId, ticketsBooked, totalPrice) => {
    const client = await db_1.pool.connect();
    try {
        await client.query("BEGIN");
        await client.query(`UPDATE events SET available_seats = available_seats - $1, updated_at = NOW() WHERE id = $2`, [ticketsBooked, eventId]);
        const result = await client.query(`
    INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
    VALUES ($1, $2, $3, $4, 'confirmed')
    RETURNING *`, [eventId, attendeeId, ticketsBooked, totalPrice]);
        await client.query("COMMIT");
        return result;
    }
    catch (err) {
        await client.query("ROLLBACK");
        throw err;
    }
    finally {
        client.release();
    }
};
const getEventById = async (id) => {
    const result = await db_1.pool.query(`SELECT * FROM events WHERE id = $1`, [id]);
    return result;
};
const getBookingsByUserId = async (userId) => {
    const result = await db_1.pool.query(`SELECT * FROM bookings WHERE attendee_id = $1 ORDER BY created_at DESC`, [userId]);
    return result;
};
const getBookingById = async (id) => {
    const result = await db_1.pool.query(`SELECT * FROM bookings WHERE id = $1`, [id]);
    return result;
};
const cancelBooking = async (bookingId, eventId, ticketsBooked) => {
    const client = await db_1.pool.connect();
    try {
        await client.query("BEGIN");
        const result = await client.query(`UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = $1 RETURNING *`, [bookingId]);
        await client.query(`UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2`, [ticketsBooked, eventId]);
        await client.query("COMMIT");
        return result;
    }
    catch (err) {
        await client.query("ROLLBACK");
        throw err;
    }
    finally {
        client.release();
    }
};
exports.bookingRepository = {
    createBooking,
    getEventById,
    getBookingsByUserId,
    getBookingById,
    cancelBooking,
};
//# sourceMappingURL=booking.repository.js.map