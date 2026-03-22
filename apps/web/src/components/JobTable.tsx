import type { Job } from "../types";

type JobTableProps = {
  jobs: Job[];
  onApply: (jobId: string, mode: "manual" | "playwright", approve: boolean) => void;
};

export function JobTable({ jobs, onApply }: JobTableProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <h2>Shortlisted Jobs</h2>
        <p>AI-ranked openings prioritized for remote and India-based entry roles.</p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Company</th>
              <th>Source</th>
              <th>Fit</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                <td>
                  <strong>{job.title}</strong>
                  <span>{job.location}</span>
                </td>
                <td>{job.company}</td>
                <td>{job.source}</td>
                <td>
                  <strong>{job.score}</strong>
                  <span>{job.recommendation}</span>
                </td>
                <td>{job.status}</td>
                <td className="actions">
                  <a href={job.applyUrl} target="_blank" rel="noreferrer">
                    View
                  </a>
                  <button onClick={() => onApply(job._id, "manual", false)}>Queue</button>
                  <button onClick={() => onApply(job._id, "playwright", true)}>Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
