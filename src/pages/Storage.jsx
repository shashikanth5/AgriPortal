import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Phone, Warehouse } from 'lucide-react';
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
import ListingBanner from '../components/layout/ListingBanner';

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
    <div className="soft-page listing-page">
      <div className="wrap">
        <div className="listing-page-top">
          <ListingBanner title="Godown & Cold Storage" subtitle="Warehouse, godown, and cold storage capacity near agricultural markets." decorate />
          <Button to="/storage/register">Register your godowns and cold storage</Button>
        </div>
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
          <div className="card-grid listing-grid">
            {results.map((facility) => {
              const occupied = occupiedPercent(facility);
              return (
                <article key={facility.id} className="listing-card storage-card">
                  <img className="listing-thumb" src={facility.image || '/images/storage/storage-01.jpg'} alt="" loading="lazy" />
                  <div className="listing-body storage-card-body">
                    <div className="listing-top storage-type-row">
                      <p className="storage-type">{facility.type}</p>
                      <Badge tone={tone[facility.availability]}>{facility.availability}</Badge>
                    </div>
                    <h2>{facility.name}</h2>
                    <div className="metric-row">
                      <div className="metric metric-green">
                        <span>
                          <small>Capacity</small>
                          <strong>{facility.capacity}</strong>
                        </span>
                      </div>
                      <div className="metric metric-blue">
                        <span>
                          <small>Space free</small>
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
                  </div>
                  <button type="button" className="btn btn-primary listing-action" onClick={() => openFacility(facility)}>
                    View details
                  </button>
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
            <p>Suitable for Which Crops: {active.suitableCrops || 'Not recorded'}</p>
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
