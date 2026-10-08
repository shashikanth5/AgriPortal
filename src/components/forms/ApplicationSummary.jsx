import { BadgeCheck } from 'lucide-react';
import { placeName } from '../../data/locations';

export function locationSummaryRows(location) {
  return [
    { label: 'State', value: placeName(location, 'state') },
    { label: 'District', value: placeName(location, 'district') },
    { label: 'Mandal / Taluk / Tehsil', value: placeName(location, 'subDistrict') },
    { label: 'Village', value: placeName(location, 'village') },
    { label: 'Pincode', value: location?.pincode || '' },
  ];
}

export default function ApplicationSummary({
  title = 'Application Summary',
  sections = [],
  status = 'Details incomplete',
  statusLabel = 'Application Status',
}) {
  return (
    <aside className="summary-card" aria-live="polite" aria-label={title}>
      <h2>{title}</h2>
      {sections.map((section) => {
        const Icon = section.icon || BadgeCheck;
        return (
          <section key={section.title} className="summary-section">
            <h3>
              <Icon size={16} aria-hidden="true" />
              {section.title}
            </h3>
            {section.rows.map((row) => (
              <p key={`${section.title}-${row.label}`} className="summary-row">
                <span>{row.label}</span>
                <strong>{row.value || '—'}</strong>
              </p>
            ))}
          </section>
        );
      })}
      <section className="summary-section">
        <h3>{statusLabel}</h3>
        <p className={`summary-status ${status === 'Ready to Submit' ? 'is-ready' : ''}`}>{status}</p>
      </section>
    </aside>
  );
}
