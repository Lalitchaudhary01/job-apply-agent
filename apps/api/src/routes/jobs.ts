import { Router } from "express";
import { ingestJobs, listJobs } from "../controllers/jobs.js";

export const jobsRouter = Router();

jobsRouter.get("/", async (req, res, next) => {
  try {
    const jobs = await listJobs(req.query);
    res.json(jobs);
  } catch (error) {
    next(error);
  }
});

jobsRouter.post("/ingest", async (req, res, next) => {
  try {
    const jobs = await ingestJobs(req.body);
    res.status(201).json(jobs);
  } catch (error) {
    next(error);
  }
});
