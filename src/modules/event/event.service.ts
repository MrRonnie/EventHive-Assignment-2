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

export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
};
