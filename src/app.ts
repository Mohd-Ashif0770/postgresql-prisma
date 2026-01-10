import express, { Express } from "express";
import authRoutes from "./modules/agent/auth/auth.route.js";
import { errorHandler } from "./middlewares/errorHandler.js";
const app: Express = express();

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/api/v1/health-check", (_, res) => {
  res.status(200).json({ ok: true, message: "Server is up and running" });
});

app.get("/", (_, res) => {
  res.send("Prisma + Express + TypeScript API 🚀");
});

app.use("/api/auth", authRoutes);

app.use(errorHandler) //Error Handler

export default app;
