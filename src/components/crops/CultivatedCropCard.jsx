import { ChevronRight, ShieldCheck, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatNumber } from '../../utils/formatters';

export default function CultivatedCropCard({ crop }) {
  return (
    <article className="cultivated-card">
      <img src={crop.image} alt="" loading="lazy" />
      <div>
        <h3>{crop.name}</h3>
        <div className="metric-row">
          <div className="metric metric-green">
            <Sprout size={16} aria-hidden="true" />
            <span>
              <small>Cultivated</small>
              <strong>{formatNumber(crop.cultivated)} Acres</strong>
            </span>
          </div>
          <div className="metric metric-blue">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>
              <small>Government Approved</small>
              <strong>{formatNumber(crop.approved)} Acres</strong>
            </span>
          </div>
        </div>
      </div>
      <Link to={`/farmer/cultivated-crops/${crop.id}`} className="round-link" aria-label={`View ${crop.name} details`}>
        <ChevronRight size={20} />
      </Link>
    </article>
  );
}
