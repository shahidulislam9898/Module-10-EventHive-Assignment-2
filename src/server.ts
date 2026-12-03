import app from "./app";
import config from "./config";
import { initDB, pool } from "./db";

const startServer = async () => {
  //* Database Initialize
  initDB();
  //* Mantiond database connection time
  const time = await pool.query("SELECT NOW()");
  console.log("Database connected successfully on: ", time.rows[0].now);

  //* Lister the app on console
  app.listen(config.port, () => {
    console.log(`Server is running on Port: ${config.port}`);
  });
};

startServer();
