export default function Logo({ compact = false }) {
  return (
    <span className={`logo ${compact ? 'is-compact' : ''}`}>
      <img className="logo-image" src="/images/logo-agriportal.png?v=2" alt="AgriPortal Agriculture Services Portal" />
    </span>
  );
}
