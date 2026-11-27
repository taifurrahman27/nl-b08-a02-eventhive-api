
import "dotenv/config";
import app from "./app.js";
import { pool } from "./config/db.js";
import { initializeDatabase } from "./config/initDB.js";

const PORT = process.env.PORT || 5000;


pool.connect()
  .then((client) => {
    console.log("Database connected successfully..");
    client.release();
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
  });


const startServer = async () => {
  await initializeDatabase();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
