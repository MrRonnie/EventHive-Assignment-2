# EventHive API

A backend API for an event and ticket booking platform. Organizers create events and manage seat inventory, while attendees browse, search, and book tickets. Built with Node, TypeScript, Express, and Postgres. It follows a layered architecture: route → controller → service → repository, with auth handled via JWT and bcrypt password hashing.

## Live Deployment

**Base URL:** `https://event-hive-assignment-2-dun.vercel.app/api/v1`

## Setup Instructions

1. Clone the repo

   ```
   git clone https://github.com/MrRonnie/EventHive-Assignment-2.git
   cd EventHive-Assignment-2
   ```

2. Install dependencies

   ```
   npm install
   ```

3. Set up your env vars — copy `.env.example` to `.env` and fill in your own values:

   ```
   DATABASE_URL=your_postgres_connection_string
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=7d
   PORT=5000
   ```

4. Set up the database — run `schema.sql` against your Postgres instance (psql, or your provider's SQL editor works fine) to create the `users`, `events`, and `bookings` tables.

5. Run it locally

   ```
   npm run dev
   ```

   It'll be up on `http://localhost:5000`.

6. Or build it for production
   ```
   npm run build
   npm start
   ```

## API Documentation

Everything lives under `/api/v1`. Protected routes expect an `Authorization` header — either `Bearer <token>` or just the raw token both work.

Every response follows one of these two shapes:

- Success: `{ "success": true, "message": "...", "data": {...} }`
- Error: `{ "success": false, "message": "...", "errors": [...] }` — the `errors` array only shows up for field-level validation issues

| Method | Endpoint                        | Access                 | Success | Errors                  |
| ------ | ------------------------------- | ---------------------- | ------- | ----------------------- |
| POST   | `/auth/signup`                  | Public                 | 201     | 400, 409                |
| POST   | `/auth/login`                   | Public                 | 200     | 400, 401                |
| POST   | `/events`                       | Organizer only         | 201     | 400, 401, 403           |
| GET    | `/events` (optional `?search=`) | Public                 | 200     | —                       |
| GET    | `/events/:id`                   | Public                 | 200     | 400, 404                |
| PATCH  | `/events/:id`                   | Organizer (owner)      | 200     | 400, 401, 403, 404      |
| DELETE | `/events/:id`                   | Organizer (owner)      | 200     | 400, 401, 403, 404      |
| POST   | `/bookings`                     | Attendee or organizer  | 201     | 400, 401, 403, 404      |
| GET    | `/bookings`                     | Any authenticated user | 200     | 401                     |
| PATCH  | `/bookings/:id/cancel`          | Booking owner          | 200     | 400, 401, 403, 404, 409 |

Here's what the body looks like for `POST /events`:

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.0
}
```

And for `POST /bookings`:

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

## Interview Video

https://drive.google.com/file/d/1BXQt08uS82SsW3On6-oNA4aUqSGwzYt5/view?usp=sharing
