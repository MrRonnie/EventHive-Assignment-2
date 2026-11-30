import { pool } from "../../config/db";

const createEvent = async (
  title: string,
  description: string,
  category: string,
  date: Date,
  location: string,
  total_seats: number,
  available_seats: number,
  price: number,
  organizer_id: number,
) => {
  const result = await pool.query(
    `
        INSERT into events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at
        `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id,
    ],
  );
  return result;
};

const getAllEvents = async (search?: string) => {
  let sql = `SELECT * FROM events ORDER BY created_at DESC `;
  let params: any[] = [];
  if (search) {
    sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC`;
    params = [`%${search}%`];
  }

  const result = await pool.query(sql, params);

  return result;
};

const getEventById = async (id: number) => {
  const result = await pool.query(
    ` SELECT * FROM events WHERE id = $1
    `,
    [id],
  );
  return result;
};

const getOrganizerById = async (id: number) => {
  const result = await pool.query(
    `
        SELECT id, name, email FROM users WHERE id = $1
        `,
    [id],
  );
  return result;
};

export const eventRepository = {
  createEvent,
  getAllEvents,
  getEventById,
  getOrganizerById,
};
