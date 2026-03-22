import { Router } from "express";
import {
  createApplication,
  listApplications,
  updateApplicationResult
} from "../controllers/applications.js";

export const applicationsRouter = Router();

applicationsRouter.get("/", async (_req, res, next) => {
  try {
    const applications = await listApplications();
    res.json(applications);
  } catch (error) {
    next(error);
  }
});

applicationsRouter.post("/", async (req, res, next) => {
  try {
    const application = await createApplication(req.body);
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
});

applicationsRouter.post("/result", async (req, res, next) => {
  try {
    const application = await updateApplicationResult(req.body);
    res.json(application);
  } catch (error) {
    next(error);
  }
});
