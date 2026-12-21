import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import auth from "./routes/auth.js";
import applications from "./routes/applications.js";
import { errors } from "./middleware.js";
const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());
const origins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim());
app.use(cors({ origin: origins, credentials: true }));
app.get("/api/health", (_req, res) =>
  res.json({ status: "ok", service: "CareerPilot API" }),
);
app.use("/api/auth", auth);
app.use("/api/applications", applications);
app.use("/api", (req, res) =>
  res.status(404).json({ message: "API endpoint not found." }),
);
app.use(errors);
export default app;
