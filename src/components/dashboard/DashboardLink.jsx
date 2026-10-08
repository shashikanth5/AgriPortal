import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardLink({ to, icon: Icon, children }) {
  return (
    <Link to={to} className="dash-link">
      <span className="dash-ico" aria-hidden="true">
        <Icon size={20} />
      </span>
      <span>{children}</span>
      <ChevronRight size={20} aria-hidden="true" />
    </Link>
  );
}
