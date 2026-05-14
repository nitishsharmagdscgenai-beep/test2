import express from "express";
import cors from "cors";
import { getCorsOptions } from "./config/corsOptions.js";
import { registerRoutes } from "./routes/index.js";

export function createApp() {
  const app = express();
  app.use(cors(getCorsOptions()));
  app.use(express.json());
  registerRoutes(app);
  return app;
}
