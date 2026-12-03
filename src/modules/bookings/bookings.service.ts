
import { pool } from "../../config/db.js";
import AppError from "../../utils/AppError.js";

export const createBooking = async (
  eventId: number,
  attendeeId: number,
  ticketsBooked: number
) => {
  const event = await pool.query(
    "SELECT * FROM events WHERE id = $1",
    [eventId]
  );

  if (!event.rows[0]) {
    throw new AppError("Event not found", 404);
  }

  const eventData = event.rows[0];

  if (
    eventData.organizer_id === attendeeId
  ) {
    throw new AppError("You cannot book your own event", 403);
  }

  if (new Date(eventData.date) <= new Date()) {
    throw new AppError("Cannot book a past event", 400);
  }

  if (eventData.available_seats < ticketsBooked) {
    throw new AppError("Not enough available seats", 400);
  }

  const totalPrice = eventData.price * ticketsBooked;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      `UPDATE events
       SET available_seats = available_seats - $1
       WHERE id = $2`,
      [ticketsBooked, eventId]
    );

    const booking = await client.query(
      `INSERT INTO bookings (
        event_id, attendee_id, tickets_booked, total_price
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [eventId, attendeeId, ticketsBooked, totalPrice]
    );

    await client.query("COMMIT");

    return booking.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};



export const getMyBookings = async (attendeeId: number) => {
  const result = await pool.query(
    `SELECT
      bookings.*,
      json_build_object(
        'id', events.id,
        'title', events.title,
        'date', events.date,
        'location', events.location
      ) AS event
    FROM bookings
    JOIN events ON bookings.event_id = events.id
    WHERE bookings.attendee_id = $1
    ORDER BY bookings.created_at DESC`,
    [attendeeId]
  );

  return result.rows;
};





export const cancelBooking = async (
  bookingId: number,
  attendeeId: number
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const booking = await client.query(
      `SELECT bookings.*, events.date
       FROM bookings
       JOIN events ON bookings.event_id = events.id
       WHERE bookings.id = $1`,
      [bookingId]
    );

    if (!booking.rows[0]) {
      throw new AppError("Booking not found", 404);
    }

    const bookingData = booking.rows[0];

    if (bookingData.attendee_id !== attendeeId) {
      throw new AppError("Forbidden", 403);
    }

    if (bookingData.status === "cancelled") {
      throw new AppError("Booking already cancelled", 409);
    }

    if (new Date(bookingData.date) <= new Date()) {
      throw new AppError("Cannot cancel booking for a past event", 400);
    }

    await client.query(
      `UPDATE bookings
       SET status = 'cancelled'
       WHERE id = $1`,
      [bookingId]
    );

    await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1
       WHERE id = $2`,
      [bookingData.tickets_booked, bookingData.event_id]
    );

    await client.query("COMMIT");

    return true;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};


