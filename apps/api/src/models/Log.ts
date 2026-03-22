import { Schema, model } from "mongoose";

const logSchema = new Schema(
  {
    level: {
      type: String,
      enum: ["info", "warn", "error"],
      default: "info"
    },
    workflow: { type: String, required: true },
    message: { type: String, required: true },
    payload: { type: Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

export const LogModel = model("Log", logSchema);
