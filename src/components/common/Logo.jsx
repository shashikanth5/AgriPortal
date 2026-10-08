import { Leaf } from 'lucide-react';

export default function Logo({ variant = 'light', subtitle = true, compact = false }) {
  return (
    <span className={`logo logo-${variant} ${compact ? 'is-compact' : ''}`}>
      <span className="logo-mark" aria-hidden="true">
        <Leaf size={22} />
      </span>
      <span className="logo-copy">
        <span className="logo-name">AgriPortal</span>
        {subtitle && <span className="logo-sub">Agriculture Services Portal</span>}
      </span>
    </span>
  );
}
