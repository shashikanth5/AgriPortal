import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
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
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../utils/usePageMeta';

const tone = { Available: 'success', Limited: 'warning', Full: 'danger' };

function tonnes(value) {
  const number = Number(String(value || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(number) ? number : 0;
}

function occupiedPercent(facility) {
  const total = tonnes(facility.capacity);
  const free = tonnes(facility.available);
  if (!total) return null;
  return Math.min(100, Math.max(0, Math.round(((total - free) / total) * 100)));
}

export default function Storage() {
  const { user } = useAuth();
  const { warehouses = [] } = usePortal();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState({ location: { ...emptyLocation }, type: '', availability: '' });
  const [active, setActive] = useState(null);
  usePageMeta('Godown & Cold Storage | AgriPortal', 'Find godowns, warehouses, and cold storage with capacity and contact details.');

  const facilities = useMemo(() => [...warehouses, ...storageFacilities], [warehouses]);

  useEffect(() => {
    if (!user) return;
    const selected = facilities.find((facility) => facility.id === params.get('facility'));
    if (selected) setActive(selected);
  }, [user, params, facilities]);

  function openFacility(facility) {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(`${location.pathname}?facility=${facility.id}`)}`);
      return;
    }
    setActive(facility);
  }

  function closeFacility() {
    setActive(null);
    if (!params.get('facility')) return;
    const next = new URLSearchParams(params);
    next.delete('facility');
    setParams(next, { replace: true });
  }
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
            {results.map((facility) => {
              const occupied = occupiedPercent(facility);
              const place = `${facility.location.districtName || facility.location.district}, ${facility.location.stateName || facility.location.state}`;
              return (
                <article key={facility.id} className="storage-card">
                  <div className="storage-photo">
                    <img src="/images/services/service-storage.jpg" alt="" />
                    <Badge tone={tone[facility.availability]}>{facility.availability}</Badge>
                  </div>
                  <div className="storage-body">
                    <p className="storage-type">{facility.type}</p>
                    <h2>{facility.name}</h2>
                    <p className="muted">
                      <MapPin size={16} /> {place}
                      {facility.distanceKm != null ? ` · ${facility.distanceKm} km` : ''}
                    </p>
                    <div className="storage-metrics">
                      <div className="metric metric-green">
                        <span>
                          <small>Capacity</small>
                          <strong>{facility.capacity}</strong>
                        </span>
                      </div>
                      <div className="metric metric-blue">
                        <span>
                          <small>Available</small>
                          <strong>{facility.available}</strong>
                        </span>
                      </div>
                    </div>
                    {occupied != null && (
                      <div className="progress" aria-label={`${occupied}% occupied`}>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${occupied}%` }} />
                        </div>
                        <span className="progress-value">{occupied}%</span>
                      </div>
                    )}
                    {facility.temperature && (
                      <p>
                        <Thermometer size={16} /> {facility.temperature}
                      </p>
                    )}
                    <button type="button" className="btn btn-primary" onClick={() => openFacility(facility)}>
                      View details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
      <Modal open={Boolean(user && active)} title={active?.name || 'Storage'} onClose={closeFacility}>
        {user && active && (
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
