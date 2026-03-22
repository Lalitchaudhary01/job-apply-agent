import { Router } from "express";
import { LogModel } from "../models/Log.js";

export const logsRouter = Router();

logsRouter.get("/", async (_req, res, next) => {
  try {
    const logs = await LogModel.find().sort({ createdAt: -1 }).limit(50).lean();
    res.json(logs);
  } catch (error) {
    next(error);
  }
});
