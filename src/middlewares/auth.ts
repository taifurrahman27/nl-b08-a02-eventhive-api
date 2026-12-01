
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";


interface AuthRequest extends Request {
  user?: {
    id: number;
    role: "attendee" | "organizer";
  };
}


export const authenticate = (
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(new AppError("Unauthorized", 401));
  }

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { id: number; role: "attendee" | "organizer" };

    req.user = decoded;

    next();
  } catch {
    next(new AppError("Unauthorized", 401));
  }
};



export const authorizeRole = (role: "attendee" | "organizer") => {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Unauthorized", 401));
    }

    if (req.user.role !== role) {
      return next(new AppError("Forbidden", 403));
    }

    next();
  };
};


