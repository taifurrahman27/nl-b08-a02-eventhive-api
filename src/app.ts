
import express from "express";
import authRouter from "./modules/auth/auth.route.js";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Welcome to EventHive API - assignment 2");
});

app.use("/api/v1/auth", authRouter);

export default app;
