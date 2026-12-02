
import { Router } from "express";
import {
  signupController,
  loginController,
} from "./auth.controller.js";
import { getEventByIdController } from "../events/events.controller.js";

const router = Router();

router.post("/signup", signupController);
router.post("/login", loginController);
router.get("/:id", getEventByIdController);


export default router;

