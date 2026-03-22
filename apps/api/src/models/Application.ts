import { InferSchemaType, Schema, model } from "mongoose";

const applicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    status: {
      type: String,
      enum: ["pending_approval", "approved", "manual_required", "applied", "failed"],
      default: "pending_approval"
    },
    mode: {
      type: String,
      enum: ["manual", "playwright"],
      default: "manual"
    },
    generatedContent: {
      coverLetter: { type: String, default: "" },
      whyThisRole: { type: String, default: "" },
      aboutYou: { type: String, default: "" }
    },
    notes: { type: String, default: "" },
    appliedAt: { type: Date },
    lastAttemptAt: { type: Date },
    retries: { type: Number, default: 0 },
    externalRef: { type: String, default: "" }
  },
  { timestamps: true }
);

applicationSchema.index({ jobId: 1, createdAt: -1 });

export type ApplicationDocument = InferSchemaType<typeof applicationSchema> & { _id: string };
export const ApplicationModel = model("Application", applicationSchema);
