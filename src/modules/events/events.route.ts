import { Router } from "express";
import { createEventController } from "./events.controller.js";
import { authenticate, authorizeRole } from "../../middlewares/auth.js";


const router = Router();

router.post(
  "/",
  authenticate,
  authorizeRole("organizer"),
  createEventController
);

export default router;

