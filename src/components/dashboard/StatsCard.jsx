export default function StatsCard({ icon: Icon, label, value, note }) {
  return (
    <article className="stats-card">
      {Icon && (
        <span className="stats-icon" aria-hidden="true">
          <Icon size={22} />
        </span>
      )}
      <p>{label}</p>
      <strong>{value}</strong>
      {note && <span>{note}</span>}
    </article>
  );
}
