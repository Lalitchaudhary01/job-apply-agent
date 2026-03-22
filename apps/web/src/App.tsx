import { useEffect, useState } from "react";
import { ApplicationTable } from "./components/ApplicationTable";
import { JobTable } from "./components/JobTable";
import { StatCard } from "./components/StatCard";
import { applyToJob, fetchApplications, fetchJobs, fetchLogs } from "./lib/api";
import type { Application, Job, LogItem } from "./types";

const roleOptions = ["", "Full Stack", "MERN", "Frontend", "Backend"];
const locationOptions = ["", "remote", "hybrid", "onsite"];

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [filters, setFilters] = useState({ role: "", locationType: "" });
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const [jobsData, applicationData, logData] = await Promise.all([
      fetchJobs(filters),
      fetchApplications(),
      fetchLogs()
    ]);
    setJobs(jobsData);
    setApplications(applicationData);
    setLogs(logData);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, [filters.role, filters.locationType]);

  async function handleApply(jobId: string, mode: "manual" | "playwright", approve: boolean) {
    await applyToJob(jobId, mode, approve);
    await load();
  }

  const shortlisted = jobs.filter((job) => job.recommendation === "apply").length;
  const remoteCount = jobs.filter((job) => job.locationType === "remote").length;
  const appliedCount = applications.filter((application) => application.status === "applied").length;

  return (
    <main className="shell">
      <section className="hero">
        <div>
          <p className="eyebrow">AI Job Application Agent</p>
          <h1>Find, score, approve, and track fresher-friendly roles from one dashboard.</h1>
          <p className="hero-copy">
            Remote-first search for Full Stack, MERN, Frontend, and Backend opportunities with AI-generated content
            and n8n automation.
          </p>
        </div>
        <div className="hero__stats">
          <StatCard label="Jobs fetched" value={jobs.length} tone="default" />
          <StatCard label="High fit" value={shortlisted} tone="accent" />
          <StatCard label="Remote" value={remoteCount} tone="success" />
          <StatCard label="Applied" value={appliedCount} tone="default" />
        </div>
      </section>

      <section className="filters panel">
        <div className="panel__header">
          <h2>Filters</h2>
          <p>Prioritize remote roles globally and India-based onsite or hybrid openings.</p>
        </div>
        <div className="filter-row">
          <label>
            Role
            <select value={filters.role} onChange={(event) => setFilters((current) => ({ ...current, role: event.target.value }))}>
              {roleOptions.map((option) => (
                <option key={option} value={option}>
                  {option || "All"}
                </option>
              ))}
            </select>
          </label>
          <label>
            Location
            <select
              value={filters.locationType}
              onChange={(event) => setFilters((current) => ({ ...current, locationType: event.target.value }))}
            >
              {locationOptions.map((option) => (
                <option key={option} value={option}>
                  {option || "All"}
                </option>
              ))}
            </select>
          </label>
          <button onClick={() => void load()} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </section>

      <JobTable jobs={jobs} onApply={handleApply} />
      <ApplicationTable applications={applications} />

      <section className="panel logs">
        <div className="panel__header">
          <h2>Recent Logs</h2>
          <p>Workflow visibility across fetch, filter, and apply stages.</p>
        </div>
        <ul>
          {logs.map((log) => (
            <li key={log._id}>
              <strong>{log.workflow}</strong>
              <span>{log.message}</span>
              <time>{new Date(log.createdAt).toLocaleString()}</time>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
