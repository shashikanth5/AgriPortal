import { ChevronRight, ShieldCheck, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatNumber } from '../../utils/formatters';
import { useCropName } from '../../hooks/useCropName';

export default function CultivatedCropCard({ crop }) {
  const formatName = useCropName();
  const label = formatName(crop);
  return (
    <article className="listing-card cultivated-card">
      <img className="listing-thumb" src={crop.image} alt="" loading="lazy" />
      <div className="listing-body cultivated-card-body">
        <h3>{label}</h3>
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
      <Link to={`/farmer/cultivated-crops/${crop.id}`} className="btn btn-primary listing-action" aria-label={`View ${label} details`}>
        View Details <ChevronRight size={16} />
      </Link>
    </article>
  );
}
