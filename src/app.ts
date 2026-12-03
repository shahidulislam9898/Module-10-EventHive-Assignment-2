import express from "express";
import cors from "cors";
const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

//create a route
app.get("/", (req, res) => {
  res.send(`Hello Response fro express server from: app.ts `);
});

export default app;
