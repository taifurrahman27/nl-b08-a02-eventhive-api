
import bcrypt from "bcrypt";
import { pool } from "../../config/db.js";
import AppError from "../../utils/AppError.js";

interface SignupData {
  name: string;
  email: string;
  password: string;
  role?: "attendee" | "organizer";
}

export const signupUser = async (data: SignupData) => {
  const { name, email, password, role = "attendee" } = data;

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at, updated_at`,
      [name, email, hashedPassword, role]
    );

    return result.rows[0];
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new AppError("Email already exists", 409);
    }

    throw error;
  }
};
