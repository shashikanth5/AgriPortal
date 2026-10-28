import { useState } from 'react';
import LocationSelector from './LocationSelector';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import { emptyLocation, formLocation, formatLocation } from '../../data/locations';

export default function DashboardLocation() {
  const { user, updateProfile } = useAuth();
  const { setLocation } = usePortal();
  const [value, setValue] = useState(formLocation(user?.location || emptyLocation));

  return (
    <section className="surface-card stack">
      <h2>Your location</h2>
      <p className="muted">{formatLocation(value) || 'Select your state, district, sub-district, and village.'}</p>
      <LocationSelector
        value={value}
        onChange={(next) => {
          setValue(next);
          updateProfile({ location: next });
          setLocation(next);
        }}
      />
    </section>
  );
}
