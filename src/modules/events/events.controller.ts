import { Request, Response } from "express";
import { z } from "zod";

import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "./events.service.js";

import AppError from "../../utils/AppError.js";

const eventSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  date: z.string().min(1),
  location: z.string().min(1),
  total_seats: z.number().int().positive(),
  price: z.number().nonnegative(),
});

export const createEventController = async (
  req: Request,
  res: Response
) => {
  const validation = eventSchema.safeParse(req.body);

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

  const event = await createEvent(validation.data, user.id);

  return res.status(201).json({
    success: true,
    message: "Event created successfully",
    data: event,
  });
};



export const getAllEventsController = async (
  req: Request,
  res: Response
) => {
  const search = req.query.search as string | undefined;

  const events = await getAllEvents(search);

  return res.status(200).json({
    success: true,
    message: "Events retrieved successfully",
    data: events,
  });
};



export const getEventByIdController = async (
  req: Request,
  res: Response
) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  const event = await getEventById(id);

  if (!event) {
    throw new AppError("Event not found", 404);
  }

  return res.status(200).json({
    success: true,
    message: "Event retrieved successfully",
    data: event,
  });
};



const updateEventSchema = eventSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  "At least one field is required"
);

export const updateEventController = async (
  req: Request,
  res: Response
) => {
  const validation = updateEventSchema.safeParse(req.body);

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

  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  const user = (
    req as Request & {
      user?: { id: number; role: "attendee" | "organizer" };
    }
  ).user;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  const event = await updateEvent(id, user.id, validation.data);

  return res.status(200).json({
    success: true,
    message: "Event updated successfully",
    data: event,
  });
};



export const deleteEventController = async (
  req: Request,
  res: Response
) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  const user = (
    req as Request & {
      user?: { id: number; role: "attendee" | "organizer" };
    }
  ).user;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  await deleteEvent(id, user.id);

  return res.status(200).json({
    success: true,
    message: "Event deleted successfully",
  });
};

