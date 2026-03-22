import { z } from "zod";
import { JobModel } from "../models/Job.js";
import { writeLog } from "../lib/logger.js";
import { scoreJob } from "../services/jobScoring.js";
import { generateApplicationContent } from "../services/contentGenerator.js";

export async function listJobs(query: Record<string, unknown>) {
  const querySchema = z.object({
    role: z.string().optional(),
    locationType: z.string().optional(),
    recommendation: z.string().optional(),
    status: z.string().optional()
  });

  const parsed = querySchema.parse(query);
  const filter: Record<string, unknown> = {};

  if (parsed.locationType) filter.locationType = parsed.locationType;
  if (parsed.recommendation) filter.recommendation = parsed.recommendation;
  if (parsed.status) filter.status = parsed.status;
  if (parsed.role) filter.title = { $regex: parsed.role, $options: "i" };

  return JobModel.find(filter).sort({ score: -1, createdAt: -1 }).lean();
}

const ingestSchema = z.object({
  jobs: z.array(
    z.object({
      source: z.string(),
      sourceJobId: z.string(),
      title: z.string(),
      company: z.string(),
      location: z.string(),
      locationType: z.enum(["remote", "hybrid", "onsite", "unknown"]).default("unknown"),
      experienceLevel: z.enum(["intern", "fresher", "entry", "mid", "unknown"]).default("unknown"),
      employmentType: z.string().default("full-time"),
      applyUrl: z.string().url(),
      description: z.string(),
      skills: z.array(z.string()).default([]),
      postedAt: z.string().optional(),
      metadata: z.record(z.unknown()).optional()
    })
  )
});

export async function ingestJobs(payload: unknown) {
  const parsed = ingestSchema.parse(payload);
  const results = [];

  for (const item of parsed.jobs) {
    const scorecard = await scoreJob({
      title: item.title,
      location: item.location,
      locationType: item.locationType,
      description: item.description,
      skills: item.skills,
      experienceLevel: item.experienceLevel
    });

    const generated = await generateApplicationContent({
      title: item.title,
      company: item.company,
      description: item.description
    });

    const job = await JobModel.findOneAndUpdate(
      { source: item.source, sourceJobId: item.sourceJobId },
      {
        ...item,
        postedAt: item.postedAt ? new Date(item.postedAt) : undefined,
        score: scorecard.score,
        scoreBreakdown: {
          roleMatch: scorecard.roleMatch,
          skillMatch: scorecard.skillMatch,
          locationMatch: scorecard.locationMatch,
          experienceMatch: scorecard.experienceMatch
        },
        summary: scorecard.summary,
        recommendation: scorecard.recommendation,
        status: scorecard.recommendation === "apply" ? "shortlisted" : "new",
        tags: scorecard.tags,
        aiGeneratedContent: generated
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    ).lean();

    results.push(job);
  }

  await writeLog("job-fetch", `Processed ${results.length} jobs`, "info", {
    count: results.length
  });

  return results;
}
