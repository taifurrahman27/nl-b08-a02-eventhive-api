
import { Request, Response } from "express";
import { z } from "zod";
import { signupUser } from "./auth.service.js";

const signupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  role: z.enum(["attendee", "organizer"]).optional(),
});

export const signupController = async (
  req: Request,
  res: Response
) => {
  const validation = signupSchema.safeParse(req.body);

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

  const user = await signupUser(validation.data);

  return res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: user,
  });
};

