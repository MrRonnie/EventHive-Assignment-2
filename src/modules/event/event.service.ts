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

export const eventService = {
  createEvent,
  getAllEvents,
};
