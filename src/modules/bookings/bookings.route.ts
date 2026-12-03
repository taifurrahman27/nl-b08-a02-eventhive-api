import { Router } from "express";
import { createBookingController } from "./bookings.controller.js";
import { authenticate } from "../../middlewares/auth.js";


const router = Router();

router.post("/", authenticate, createBookingController);

export default router;

