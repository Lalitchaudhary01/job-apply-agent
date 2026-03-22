import { InferSchemaType, Schema, model } from "mongoose";

const jobSchema = new Schema(
  {
    source: { type: String, required: true },
    sourceJobId: { type: String, required: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    locationType: {
      type: String,
      enum: ["remote", "hybrid", "onsite", "unknown"],
      default: "unknown"
    },
    experienceLevel: {
      type: String,
      enum: ["intern", "fresher", "entry", "mid", "unknown"],
      default: "unknown"
    },
    employmentType: { type: String, default: "full-time" },
    applyUrl: { type: String, required: true },
    description: { type: String, required: true },
    skills: { type: [String], default: [] },
    postedAt: { type: Date },
    score: { type: Number, default: 0 },
    scoreBreakdown: {
      roleMatch: { type: Number, default: 0 },
      skillMatch: { type: Number, default: 0 },
      locationMatch: { type: Number, default: 0 },
      experienceMatch: { type: Number, default: 0 }
    },
    summary: { type: String, default: "" },
    recommendation: {
      type: String,
      enum: ["apply", "review", "skip"],
      default: "review"
    },
    status: {
      type: String,
      enum: ["new", "shortlisted", "approved", "applied", "skipped"],
      default: "new"
    },
    tags: { type: [String], default: [] },
    aiGeneratedContent: {
      coverLetter: { type: String, default: "" },
      whyThisRole: { type: String, default: "" },
      aboutYou: { type: String, default: "" }
    },
    metadata: { type: Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

jobSchema.index({ source: 1, sourceJobId: 1 }, { unique: true });
jobSchema.index({ score: -1, recommendation: 1, locationType: 1 });

export type JobDocument = InferSchemaType<typeof jobSchema> & { _id: string };
export const JobModel = model("Job", jobSchema);
