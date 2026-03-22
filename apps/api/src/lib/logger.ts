import { LogModel } from "../models/Log.js";

export async function writeLog(
  workflow: string,
  message: string,
  level: "info" | "warn" | "error" = "info",
  payload: Record<string, unknown> = {}
) {
  await LogModel.create({ workflow, message, level, payload });
}
