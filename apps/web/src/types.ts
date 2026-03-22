export type Job = {
  _id: string;
  title: string;
  company: string;
  source: string;
  location: string;
  locationType: "remote" | "hybrid" | "onsite" | "unknown";
  experienceLevel: string;
  score: number;
  recommendation: "apply" | "review" | "skip";
  status: string;
  summary: string;
  applyUrl: string;
  tags: string[];
  aiGeneratedContent: {
    coverLetter: string;
    whyThisRole: string;
    aboutYou: string;
  };
};

export type Application = {
  _id: string;
  status: string;
  mode: "manual" | "playwright";
  retries: number;
  appliedAt?: string;
  createdAt: string;
  notes: string;
  jobId: Job;
};

export type LogItem = {
  _id: string;
  level: "info" | "warn" | "error";
  workflow: string;
  message: string;
  createdAt: string;
};
