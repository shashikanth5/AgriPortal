export default function ProgressBar({ value = 0, label }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className="progress" role="img" aria-label={label || `${safe}%`}>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${safe}%` }} />
      </div>
      <span className="progress-value">{safe}%</span>
    </div>
  );
}
