import type { Application, Job, LogItem } from "../types";

const API_BASE = "http://localhost:4000";

export async function fetchJobs(filters: Record<string, string> = {}) {
  const params = new URLSearchParams(filters);
  const response = await fetch(`${API_BASE}/jobs?${params.toString()}`);
  return (await response.json()) as Job[];
}

export async function fetchApplications() {
  const response = await fetch(`${API_BASE}/applications`);
  return (await response.json()) as Application[];
}

export async function fetchLogs() {
  const response = await fetch(`${API_BASE}/logs`);
  return (await response.json()) as LogItem[];
}

export async function applyToJob(jobId: string, mode: "manual" | "playwright", approve: boolean) {
  const response = await fetch(`${API_BASE}/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ jobId, mode, approve })
  });

  if (!response.ok) {
    throw new Error("Application request failed");
  }

  return response.json();
}
