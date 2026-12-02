import { Router } from "express";
import { authenticate, authorizeRole } from "../../middlewares/auth.js";
import {
  createEventController,
  getAllEventsController,
} from "./events.controller.js";



const router = Router();

router.post(
  "/",
  authenticate,
  authorizeRole("organizer"),
  createEventController
);

router.get("/", getAllEventsController);



export default router;

