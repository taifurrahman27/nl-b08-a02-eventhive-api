import { Router } from "express";
import { authenticate, authorizeRole } from "../../middlewares/auth.js";

import {
  createEventController,
  deleteEventController,
  getAllEventsController,
  getEventByIdController,
  updateEventController,
} from "./events.controller.js";





const router = Router();

router.post(
  "/",
  authenticate,
  authorizeRole("organizer"),
  createEventController
);

router.get("/", getAllEventsController);
router.get("/:id", getEventByIdController);

router.patch(
  "/:id",
  authenticate,
  authorizeRole("organizer"),
  updateEventController
);

router.delete(
  "/:id",
  authenticate,
  authorizeRole("organizer"),
  deleteEventController
);



export default router;

