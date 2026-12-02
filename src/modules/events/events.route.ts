import { Router } from "express";
import { authenticate, authorizeRole } from "../../middlewares/auth.js";
import {
  createEventController,
  getAllEventsController,
  getEventByIdController,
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




export default router;

