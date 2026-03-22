import type { Application } from "../types";

type ApplicationTableProps = {
  applications: Application[];
};

export function ApplicationTable({ applications }: ApplicationTableProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <h2>Applications</h2>
        <p>Approval queue, manual follow-up, and retry status.</p>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Retries</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application._id}>
                <td>{application.jobId?.title ?? "Unknown"}</td>
                <td>{application.mode}</td>
                <td>{application.status}</td>
                <td>{application.retries}</td>
                <td>{new Date(application.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
