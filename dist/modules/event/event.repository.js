"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventRepository = void 0;
const db_1 = require("../../config/db");
const createEvent = async (title, description, category, date, location, total_seats, available_seats, price, organizer_id) => {
    const result = await db_1.pool.query(`
        INSERT into events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at
        `, [
        title,
        description,
        category,
        date,
        location,
        total_seats,
        available_seats,
        price,
        organizer_id,
    ]);
    return result;
};
const getAllEvents = async (search) => {
    let sql = `SELECT * FROM events ORDER BY created_at DESC `;
    let params = [];
    if (search) {
        sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC`;
        params = [`%${search}%`];
    }
    const result = await db_1.pool.query(sql, params);
    return result;
};
const getEventById = async (id) => {
    const result = await db_1.pool.query(` SELECT * FROM events WHERE id = $1
    `, [id]);
    return result;
};
const getOrganizerById = async (id) => {
    const result = await db_1.pool.query(`
        SELECT id, name, email FROM users WHERE id = $1
        `, [id]);
    return result;
};
const getConfirmedTicketsSold = async (eventId) => {
    const result = await db_1.pool.query(`
        SELECT COALESCE(SUM(tickets_booked),0) AS sold
        FROM bookings
        WHERE event_id = $1 AND status = 'confirmed'
        `, [eventId]);
    return result;
};
const updateEvent = async (id, fields) => {
    let setParts = [];
    let values = [];
    let counter = 1;
    for (const [key, value] of Object.entries(fields)) {
        setParts.push(key + " = $" + counter);
        values.push(value);
        counter = counter + 1;
    }
    setParts.push("updated_at = NOW()");
    const updates = setParts.join(",");
    values.push(id);
    const sql = `UPDATE events SET ${updates} WHERE id = $${counter} RETURNING *`;
    const result = await db_1.pool.query(sql, values);
    return result;
};
const confirmedBookings = async (eventId) => {
    const result = await db_1.pool.query(`
        SELECT COUNT(*) AS count
        FROM bookings
        WHERE event_id = $1 AND status = 'confirmed'
        `, [eventId]);
    return result;
};
const deleteEvent = async (id) => {
    const result = await db_1.pool.query(`DELETE FROM events WHERE id = $1`, [id]);
    return result;
};
exports.eventRepository = {
    createEvent,
    getAllEvents,
    getEventById,
    getOrganizerById,
    getConfirmedTicketsSold,
    updateEvent,
    confirmedBookings,
    deleteEvent,
};
//# sourceMappingURL=event.repository.js.map