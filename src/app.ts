
import express from "express";
import authRouter from "./modules/auth/auth.route.js";
import errorHandler from "./middlewares/errorHandler.js";


const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Welcome to EventHive API - assignment 2");
});

app.use("/api/v1/auth", authRouter);


app.use(errorHandler
);

export default app;
