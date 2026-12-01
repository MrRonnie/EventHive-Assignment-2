import { AppError } from "../../utils/AppError";
import { bookingRepository } from "./booking.repository";

const createBooking = async (
  eventId: number,
  attendeeId: number,
  ticketsBooked: number,
) => {
  const eventResult = await bookingRepository.getEventById(eventId);

  if (eventResult.rowCount === 0) {
    throw new AppError(404, "Event not found");
  }

  const event = eventResult.rows[0];

  if (event.organizer_id === attendeeId) {
    throw new AppError(403, "Organizer booking own event");
  }

  if (event.date < Date.now()) {
    throw new AppError(400, "event already passed");
  }

  if (event.available_seats < ticketsBooked) {
    throw new AppError(400, "insufficient seats");
  }

  const total_price = Number(event.price) * ticketsBooked;

  const result = await bookingRepository.createBooking(
    eventId,
    attendeeId,
    ticketsBooked,
    total_price,
  );

  return result.rows[0];
};

const getUserBookings = async (id: number) => {
  const bookingsResult = await bookingRepository.getBookingsByUserId(id);

  const bookings = bookingsResult.rows;

  const results = [];

  for (const booking of bookings) {
    const eventResult = await bookingRepository.getEventById(booking.event_id);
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

const cancelBooking = async (bookingId: number, userId: number) => {
  const bookingsResult = await bookingRepository.getBookingById(bookingId);

  if (bookingsResult.rowCount === 0) {
    throw new AppError(404, "Booking not found");
  }

  const booking = bookingsResult.rows[0];

  if (booking.attendee_id !== userId) {
    throw new AppError(403, "Not your booking");
  }

  if (booking.status === "cancelled") {
    throw new AppError(409, "Booking already cancelled");
  }

  const eventResult = await bookingRepository.getEventById(booking.event_id);
  const event = eventResult.rows[0];

  if (event.date < Date.now()) {
    throw new AppError(400, "event already passed");
  }

  const result = await bookingRepository.cancelBooking(
    bookingId,
    booking.event_id,
    booking.tickets_booked,
  );

  return result.rows[0];
};

export const bookingService = {
  createBooking,
  getUserBookings,
  cancelBooking,
};
