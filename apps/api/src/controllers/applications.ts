import { z } from "zod";
import { ApplicationModel } from "../models/Application.js";
import { JobModel } from "../models/Job.js";
import { writeLog } from "../lib/logger.js";

const applySchema = z.object({
  jobId: z.string(),
  mode: z.enum(["manual", "playwright"]).default("manual"),
  approve: z.boolean().default(false),
  notes: z.string().optional()
});

export async function listApplications() {
  return ApplicationModel.find()
    .sort({ createdAt: -1 })
    .populate("jobId")
    .lean();
}

export async function createApplication(payload: unknown) {
  const parsed = applySchema.parse(payload);
  const job = await JobModel.findById(parsed.jobId).lean();

  if (!job) {
    throw new Error("Job not found");
  }

  const status = parsed.approve
    ? parsed.mode === "playwright"
      ? "approved"
      : "manual_required"
    : "pending_approval";

  const application = await ApplicationModel.create({
    jobId: job._id,
    mode: parsed.mode,
    status,
    notes: parsed.notes ?? "",
    generatedContent: job.aiGeneratedContent
  });

  if (parsed.approve) {
    await JobModel.findByIdAndUpdate(job._id, { status: "approved" });
  }

  await writeLog("apply", `Application created for ${job.title}`, "info", {
    jobId: String(job._id),
    mode: parsed.mode,
    approve: parsed.approve
  });

  return application;
}

const retrySchema = z.object({
  id: z.string(),
  success: z.boolean(),
  externalRef: z.string().optional(),
  notes: z.string().optional()
});

export async function updateApplicationResult(payload: unknown) {
  const parsed = retrySchema.parse(payload);
  const application = await ApplicationModel.findById(parsed.id);

  if (!application) {
    throw new Error("Application not found");
  }

  application.retries += 1;
  application.lastAttemptAt = new Date();
  application.notes = parsed.notes ?? application.notes;

  if (parsed.success) {
    application.status = "applied";
    application.appliedAt = new Date();
    application.externalRef = parsed.externalRef ?? application.externalRef;
    await JobModel.findByIdAndUpdate(application.jobId, { status: "applied" });
  } else {
    application.status = application.mode === "manual" ? "manual_required" : "failed";
  }

  await application.save();

  await writeLog("apply", `Application ${parsed.success ? "succeeded" : "failed"}`, parsed.success ? "info" : "warn", {
    applicationId: parsed.id,
    externalRef: parsed.externalRef
  });

  return application;
}
