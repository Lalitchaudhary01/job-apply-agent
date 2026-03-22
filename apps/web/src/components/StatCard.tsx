type StatCardProps = {
  label: string;
  value: string | number;
  tone: "default" | "accent" | "success";
};

export function StatCard({ label, value, tone }: StatCardProps) {
  return (
    <article className={`stat-card stat-card--${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
