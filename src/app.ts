import express from "express";
import authRouter from "./modules/auth/auth.route.js";
import errorHandler from "./middlewares/errorHandler.js";
import eventsRouter from "./modules/events/events.route.js";

import bookingRouter from "./modules/bookings/bookings.route.js";



const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Welcome to EventHive API - assignment 2");
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventsRouter);
app.use("/api/v1/bookings", bookingRouter);



app.use(errorHandler);

export default app;

