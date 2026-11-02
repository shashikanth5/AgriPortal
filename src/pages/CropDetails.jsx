import { Link, useParams } from 'react-router-dom';
import { getCrop } from '../data/crops';
import CropStatusBadge from '../components/crops/CropStatusBadge';
import { formatDate, formatNumber } from '../utils/formatters';
import { formatLocation } from '../data/locations';
import { usePageMeta } from '../utils/usePageMeta';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { useCropName } from '../hooks/useCropName';

export default function CropDetails() {
  const { id } = useParams();
  const crop = getCrop(id);
  const { user } = useAuth();
  const { applications } = usePortal();
  const formatName = useCropName();
  const mine = applications.filter((item) => item.userId === user?.id && item.cropId === id);
  const label = formatName(crop);
  usePageMeta(
    crop ? `${label} Cultivation Details | AgriPortal` : 'Crop Details | AgriPortal',
    'Cultivated acres, approval status, survey numbers, and insurance for this crop.',
  );

  if (!crop) {
    return (
      <div className="soft-page form-scene wrap page-narrow" style={{ '--form-photo': 'url("/images/services/service-approvals.jpg")' }}>
        <h1>Crop not found</h1>
        <Link to="/farmer/cultivated-crops">Back to cultivated crops</Link>
      </div>
    );
  }

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/services/service-approvals.jpg")' }}>
      <article className="wrap detail-layout">
        <img src={crop.image} alt={label} />
        <div className="surface-card stack">
          <div className="split-line">
            <h1>{label}</h1>
            <CropStatusBadge status={crop.status} />
          </div>
          <dl className="detail-list">
            <div>
              <dt>Cultivated Acres</dt>
              <dd>{formatNumber(crop.cultivated)}</dd>
            </div>
            <div>
              <dt>Approved Acres</dt>
              <dd>{formatNumber(crop.approved)}</dd>
            </div>
            <div>
              <dt>Application Status</dt>
              <dd>{crop.status}</dd>
            </div>
            <div>
              <dt>Government Approval Status</dt>
              <dd>{crop.status}</dd>
            </div>
            <div>
              <dt>Application Date</dt>
              <dd>{formatDate(crop.applicationDate)}</dd>
            </div>
            <div>
              <dt>Season</dt>
              <dd>{crop.season}</dd>
            </div>
            <div>
              <dt>Survey Numbers</dt>
              <dd>{crop.surveyNumbers.join(', ')}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{formatLocation(crop.location)}</dd>
            </div>
            <div>
              <dt>Insurance</dt>
              <dd>{crop.insurance}</dd>
            </div>
          </dl>
          <p className="field-hint">These figures are demonstration records for the portal prototype.</p>
          {mine.length > 0 && (
            <div>
              <h2>Your applications</h2>
              {mine.map((item) => (
                <p key={item.id}>
                  <Link to={`/farmer/applications/${item.id}`}>{item.id}</Link>
                  {' · '}{item.acres} acres · {item.status === 'Pending' ? 'Submitted' : item.status}
                </p>
              ))}
            </div>
          )}
          <Link className="btn btn-primary" to="/farmer/cultivated-crops">
            Back to list
          </Link>
        </div>
      </article>
    </div>
  );
}
