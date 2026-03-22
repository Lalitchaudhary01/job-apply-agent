import cors from "cors";
import express from "express";
import morgan from "morgan";
import { env } from "./config/env.js";
import { applicationsRouter } from "./routes/applications.js";
import { jobsRouter } from "./routes/jobs.js";
import { logsRouter } from "./routes/logs.js";

export const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/jobs", jobsRouter);
app.use("/applications", applicationsRouter);
app.use("/logs", logsRouter);

app.use((error: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  res.status(500).json({
    message: error.message || "Internal server error"
  });
});
