import { Router } from "express";
import { cancelBookingController, createBookingController, getMyBookingsController } from "./bookings.controller.js";
import { authenticate } from "../../middlewares/auth.js";


const router = Router();

router.post("/", authenticate, createBookingController);
router.get("/", authenticate, getMyBookingsController);
router.patch(
  "/:id/cancel",
  authenticate,
  cancelBookingController
);



export default router;

