import { MapPin } from 'lucide-react';
import LocationSelector from '../layout/LocationSelector';

export default function LocationDetailsStep({
  title = 'Location & Application Details',
  value,
  errors,
  idPrefix,
  onChange,
  children,
}) {
  return (
    <section className="stack">
      <header className="step-copy">
        <h2>{title}</h2>
      </header>
      <h3 className="section-label">
        <MapPin size={18} /> Location Details
      </h3>
      <LocationSelector
        value={value}
        errors={errors}
        idPrefix={idPrefix}
        onChange={onChange}
      />
      {children}
    </section>
  );
}
