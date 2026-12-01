import { pool } from "../../config/db";

const createBooking = async (
  eventId: number,
  attendeeId: number,
  ticketsBooked: number,
  totalPrice: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      `UPDATE events SET available_seats = available_seats - $1, updated_at = NOW() WHERE id = $2`,
      [ticketsBooked, eventId],
    );
    const result = await client.query(
      `
    INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
    VALUES ($1, $2, $3, $4, 'confirmed')
    RETURNING *`,
      [eventId, attendeeId, ticketsBooked, totalPrice],
    );

    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

const getEventById = async (id: number) => {
  const result = await pool.query(`SELECT * FROM events WHERE id = $1`, [id]);
  return result;
};

const getBookingsByUserId = async (userId: number) => {
  const result = await pool.query(
    `SELECT * FROM bookings WHERE attendee_id = $1 ORDER BY created_at DESC`,
    [userId],
  );
  return result;
};

const getBookingById = async (id: number) => {
  const result = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [id]);
  return result;
};

const cancelBooking = async (
  bookingId: number,
  eventId: number,
  ticketsBooked: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `UPDATE bookings SET status = 'cancelled', updated_at = NOW() WHERE id = $1 RETURNING *`,
      [bookingId],
    );
    await client.query(
      `UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2`,
      [ticketsBooked, eventId],
    );

    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

export const bookingRepository = {
  createBooking,
  getEventById,
  getBookingsByUserId,
  getBookingById,
  cancelBooking,
};
