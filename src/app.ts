import express, { Express } from "express";

const app: Express = express();

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/api/v1/health-check", (_, res) => {
  res.status(200).json({ ok: true, message: "Server is up and running" });
});

export default app;
