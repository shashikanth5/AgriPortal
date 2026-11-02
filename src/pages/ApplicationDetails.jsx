import { Link, useParams } from 'react-router-dom';
import { BadgeCheck, Hash, MapPin, Ruler, Shield, Sprout } from 'lucide-react';
import ApplicationSummary, { locationSummaryRows } from '../components/forms/ApplicationSummary';
import CropStatusBadge from '../components/crops/CropStatusBadge';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { formatDate, formatNumber } from '../utils/formatters';
import { formatCropName } from '../data/crops';

function displayStatus(status) {
  return status === 'Pending' ? 'Submitted' : status;
}

export default function ApplicationDetails() {
  const { id } = useParams();
  const { applications = [], location } = usePortal();
  const application = applications.find((item) => item.id === id);
  const cropLabel = formatCropName(application?.cropName || application?.cropId, application?.location || location);
  const status = displayStatus(application?.status);

  usePageMeta(
    application ? `${cropLabel} Application | AgriPortal` : 'Application | AgriPortal',
    'View cultivation application summary and status.',
  );

  if (!application) {
    return (
      <div className="soft-page form-scene wrap page-narrow" style={{ '--form-photo': 'url("/images/services/service-cultivation.jpg")' }}>
        <div className="surface-card stack">
          <h1>Application not found</h1>
          <p className="muted">No application matched this number on this device.</p>
          <div className="hero-cta" style={{ marginTop: 8 }}>
            <Link className="btn btn-primary" to="/search-application">Search again</Link>
            <Link className="btn btn-outline" to="/farmer/dashboard">Back to dashboard</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/services/service-cultivation.jpg")' }}>
      <div className="wrap page-narrow stack" style={{ paddingTop: 24, paddingBottom: 40 }}>
        <div className="surface-card stack">
          <div className="split-line">
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>Application Number</p>
              <h1 style={{ margin: 0, fontSize: 28, lineHeight: 1.2 }}>{application.id}</h1>
            </div>
            <CropStatusBadge status={status} />
          </div>
          <p className="muted" style={{ margin: 0 }}>
            Submitted {formatDate(application.createdAt)}
          </p>
        </div>

        <ApplicationSummary
          title="Application Summary"
          status={status}
          statusLabel="Application Status"
          sections={[
            {
              icon: BadgeCheck,
              title: 'Applicant',
              rows: [
                { label: 'Name', value: application.applicantName },
                { label: 'Mobile', value: application.contact },
                { label: 'Application Number', value: application.id },
              ],
            },
            { icon: MapPin, title: 'Location', rows: locationSummaryRows(application.location) },
            {
              icon: Sprout,
              title: 'Crop Details',
              rows: [
                { label: 'Crop', value: cropLabel },
                { label: 'Survey Numbers', value: (application.surveyNumbers || []).join(', ') },
              ],
            },
            {
              icon: Ruler,
              title: 'Cultivation Area',
              rows: [{ label: 'Acres', value: `${formatNumber(application.acres)} Acres` }],
            },
            {
              icon: Shield,
              title: 'Insurance',
              rows: [{ label: 'Option', value: application.insurance }],
            },
            {
              icon: Hash,
              title: 'Record',
              rows: [
                { label: 'Application Number', value: application.id },
                { label: 'Submitted On', value: formatDate(application.createdAt) },
              ],
            },
          ]}
        />

        <Link className="btn btn-primary" to="/farmer/dashboard">Back to dashboard</Link>
      </div>
    </div>
  );
}
