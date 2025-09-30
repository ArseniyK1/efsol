import express from "express";
import cors from "cors";
import ordersRouter from "./routes/orders.js";
import analyticsRouter from "./routes/analytics.js";
import { requestLogger } from "./middleware/logger.js";

export const createApp = () => {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(requestLogger);
  app.use(ordersRouter);
  app.use(analyticsRouter);
  // 404 fallback
  app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
  });
  return app;
};
