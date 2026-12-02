import { pool } from "../../config/db.js";
import AppError from "../../utils/AppError.js";

interface EventData {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
}



export const createEvent = async (
  data: EventData,
  organizerId: number
) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
  } = data;

  const result = await pool.query(
    `INSERT INTO events (
      title, description, category, date, location,
      total_seats, available_seats, price, organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizerId,
    ]
  );

  return result.rows[0];
};


export const getAllEvents = async (search?: string) => {
  const result = await pool.query(
    `SELECT * FROM events
     WHERE ($1::text IS NULL OR
       title ILIKE $1 OR description ILIKE $1)
     ORDER BY created_at DESC`,
    [search ? `%${search}%` : null]
  );

  return result.rows;
};


export const getEventById = async (id: number) => {
  const result = await pool.query(
    `SELECT 
      events.*,
      json_build_object(
        'id', users.id,
        'name', users.name,
        'email', users.email
      ) AS organizer
    FROM events
    JOIN users ON events.organizer_id = users.id
    WHERE events.id = $1`,
    [id]
  );

  return result.rows[0];
};


export const updateEvent = async (
  id: number,
  organizerId: number,
  data: Partial<EventData>
) => {
  const event = await pool.query(
    "SELECT * FROM events WHERE id = $1",
    [id]
  );

  if (!event.rows[0]) {
    throw new AppError("Event not found", 404);
  }

  if (event.rows[0].organizer_id !== organizerId) {
    throw new AppError("Forbidden", 403);
  }

  let availableSeats = event.rows[0].available_seats;

  if (data.total_seats !== undefined) {
    const soldSeats =
      event.rows[0].total_seats - event.rows[0].available_seats;

    if (data.total_seats < soldSeats) {
      throw new AppError(
        "Total seats cannot be less than booked seats",
        400
      );
    }

    availableSeats = data.total_seats - soldSeats;
  }

  const fields = Object.keys(data) as (keyof EventData)[];

  const values = fields.map((field) => data[field]);
  const updates = fields.map(
    (field, index) => `${field} = $${index + 1}`
  );

  if (data.total_seats !== undefined) {
    values.push(availableSeats as never);
    updates.push(`available_seats = $${values.length}`);
  }

  values.push(id);

  const result = await pool.query(
    `UPDATE events SET ${updates.join(", ")}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0];
};



export const deleteEvent = async (
  id: number,
  organizerId: number
) => {
  const event = await pool.query(
    "SELECT * FROM events WHERE id = $1",
    [id]
  );

  if (!event.rows[0]) {
    throw new AppError("Event not found", 404);
  }

  if (event.rows[0].organizer_id !== organizerId) {
    throw new AppError("Forbidden", 403);
  }

  const bookings = await pool.query(
    `SELECT id FROM bookings
     WHERE event_id = $1 AND status = 'confirmed'`,
    [id]
  );

  if (bookings.rows.length > 0) {
    throw new AppError(
      "Cannot delete event with confirmed bookings",
      400
    );
  }

  await pool.query(
    "DELETE FROM events WHERE id = $1",
    [id]
  );

  return true;
};

