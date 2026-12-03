
import { Request, Response } from "express";
import { z } from "zod";
import { createBooking } from "./bookings.service.js";
import AppError from "../../utils/AppError.js";

const bookingSchema = z.object({
  event_id: z.number().int().positive(),
  tickets_booked: z.number().int().positive(),
});

export const createBookingController = async (
  req: Request,
  res: Response
) => {
  const validation = bookingSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const user = (
    req as Request & {
      user?: { id: number; role: "attendee" | "organizer" };
    }
  ).user;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  const { event_id, tickets_booked } = validation.data;

  const booking = await createBooking(
    event_id,
    user.id,
    tickets_booked
  );

  return res.status(201).json({
    success: true,
    message: "Booking created successfully",
    data: booking,
  });
};


