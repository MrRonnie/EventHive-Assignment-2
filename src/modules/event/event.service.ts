import { AppError } from "../../utils/AppError";
import { eventRepository } from "./event.repository";

const createEvent = async (
  title: string,
  description: string,
  category: string,
  date: Date,
  location: string,
  total_seats: number,
  price: number,
  organizer_id: number,
) => {
  const available_seats = total_seats;

  const result = await eventRepository.createEvent(
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
    organizer_id,
  );

  return result.rows[0];
};

const getAllEvents = async (search?: string) => {
  const result = await eventRepository.getAllEvents(search);

  return result.rows;
};

const getEventById = async (id: number) => {
  const eventResult = await eventRepository.getEventById(id);

  if (eventResult.rowCount === 0) {
    throw new AppError(404, "Event not found");
  }

  const event = eventResult.rows[0];

  const organizerResult = await eventRepository.getOrganizerById(
    event.organizer_id,
  );

  const organizer = organizerResult.rows[0];

  const result = { ...event, organizer: organizer };

  return result;
};

const updateEvent = async (
  id: number,
  userId: number,
  title?: string,
  description?: string,
  category?: string,
  date?: Date,
  location?: string,
  total_seats?: number,
  price?: number,
) => {
  const eventResult = await eventRepository.getEventById(id);

  if (eventResult.rowCount === 0) {
    throw new AppError(404, "Event not found");
  }

  const event = eventResult.rows[0];

  if (event.organizer_id !== userId) {
    throw new AppError(403, "Forbidden: access denied!!");
  }

  const updateTheFields: Record<string, any> = {};

  if (title !== undefined) updateTheFields.title = title;
  if (description !== undefined) updateTheFields.description = description;
  if (category !== undefined) updateTheFields.category = category;
  if (date !== undefined) updateTheFields.date = date;
  if (location !== undefined) updateTheFields.location = location;
  if (price !== undefined) updateTheFields.price = price;

  if (total_seats !== undefined) {
    const soldResult = await eventRepository.getConfirmedTicketsSold(id);
    const sold = Number(soldResult.rows[0].sold);

    const available_seats = total_seats - sold;

    if (available_seats < 0) {
      throw new AppError(
        400,
        "Total seats cannot be less than tickets already sold",
      );
    }

    updateTheFields.total_seats = total_seats;
    updateTheFields.available_seats = available_seats;
  }

  const result = await eventRepository.updateEvent(id, updateTheFields);
  return result.rows[0];
};

const deleteEvent = async (id: number, userId: number) => {
  const eventResult = await eventRepository.getEventById(id);

  if (eventResult.rowCount === 0) {
    throw new AppError(404, "Event not found");
  }

  const event = eventResult.rows[0];

  if (event.organizer_id !== userId) {
    throw new AppError(403, "Forbidden: access denied!!");
  }

  const result = await eventRepository.confirmedBookings(id);

  const count = Number(result.rows[0].count);

  if (count > 0) {
    throw new AppError(400, "Cannot delete event with confirmed bookings");
  }
  await eventRepository.deleteEvent(id);
};

export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
