import { useMemo, useState } from 'react';
import { MapPin, Phone, Thermometer, Warehouse } from 'lucide-react';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import LocationSelector from '../components/layout/LocationSelector';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import EmptyState from '../components/common/EmptyState';
import { availabilityOptions, storageFacilities, storageTypes } from '../data/storage';
import { emptyLocation, formatLocation, samePlace } from '../data/locations';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';

const tone = { Available: 'success', Limited: 'warning', Full: 'danger' };

export default function Storage() {
  const { warehouses = [] } = usePortal();
  const [filters, setFilters] = useState({ location: { ...emptyLocation }, type: '', availability: '' });
  const [active, setActive] = useState(null);
  usePageMeta('Godown & Cold Storage | AgriPortal', 'Find godowns, warehouses, and cold storage with capacity and contact details.');

  const facilities = useMemo(() => [...warehouses, ...storageFacilities], [warehouses]);
  const results = useMemo(
    () =>
      facilities.filter((facility) => {
        if (!samePlace(facility.location, filters.location, 'state')) return false;
        if (!samePlace(facility.location, filters.location, 'district')) return false;
        if (!samePlace(facility.location, filters.location, 'subDistrict')) return false;
        if (filters.type && facility.type !== filters.type) return false;
        if (filters.availability && facility.availability !== filters.availability) return false;
        return true;
      }),
    [facilities, filters],
  );

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/services/service-storage.jpg")' }}>
      <div className="wrap">
        <header className="page-head is-split">
          <div>
            <h1>Godown & Cold Storage</h1>
            <p>Warehouse, godown, and cold storage capacity near agricultural markets.</p>
          </div>
          <Button to="/storage/register">Register warehouse</Button>
        </header>
        <div className="filter-panel">
          <LocationSelector
            mode="filter"
            required={false}
            showPincode={false}
            showVillage={false}
            idPrefix="storage"
            value={filters.location}
            onChange={(location) => setFilters({ ...filters, location })}
          />
          <div className="filter-grid">
            <Select label="Type" value={filters.type} options={storageTypes} onChange={(event) => setFilters({ ...filters, type: event.target.value })} />
            <Select label="Availability" value={filters.availability} options={availabilityOptions} onChange={(event) => setFilters({ ...filters, availability: event.target.value })} />
          </div>
        </div>
        {results.length === 0 ? (
          <EmptyState icon={Warehouse} title="No storage facilities match" message="Change the type or district filter." />
        ) : (
          <div className="card-grid">
            {results.map((facility) => (
              <article key={facility.id} className="info-card">
                <div className="split-line">
                  <h2>{facility.name}</h2>
                  <Badge tone={tone[facility.availability]}>{facility.availability}</Badge>
                </div>
                <p className="muted">{facility.type}</p>
                <p>
                  <MapPin size={16} /> {facility.location.districtName || facility.location.district}, {facility.location.stateName || facility.location.state}
                  {facility.distanceKm != null ? ` · ${facility.distanceKm} km` : ''}
                </p>
                <p>Capacity {facility.capacity}</p>
                <p>Available {facility.available}</p>
                {facility.temperature && (
                  <p>
                    <Thermometer size={16} /> {facility.temperature}
                  </p>
                )}
                <button type="button" className="btn btn-primary" onClick={() => setActive(facility)}>
                  View details
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
      <Modal open={Boolean(active)} title={active?.name || 'Storage'} onClose={() => setActive(null)}>
        {active && (
          <div className="stack">
            <p>{active.type}</p>
            <p>{formatLocation(active.location)}</p>
            <p>Capacity: {active.capacity}</p>
            <p>Available capacity: {active.available}</p>
            <p>Temperature: {active.temperature}</p>
            <p>
              <Phone size={16} /> {active.contact}
            </p>
            <p>Distance: {active.distanceKm != null ? `${active.distanceKm} km` : 'Not recorded'}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
