import { Router } from "express";
import { createBookingController, getMyBookingsController } from "./bookings.controller.js";
import { authenticate } from "../../middlewares/auth.js";


const router = Router();

router.post("/", authenticate, createBookingController);
router.get("/", authenticate, getMyBookingsController);

export default router;

