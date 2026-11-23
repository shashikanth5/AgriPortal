import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Phone, Warehouse } from 'lucide-react';
import Select from '../components/common/Select';
import LocationSelector from '../components/layout/LocationSelector';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import EmptyState from '../components/common/EmptyState';
import { availabilityOptions, squareFeetOptions, storageFacilities, storageTypes } from '../data/storage';
import { emptyLocation, formatLocation, samePlace } from '../data/locations';
import { usePortal } from '../context/PortalContext';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../utils/usePageMeta';
import ListingBanner from '../components/layout/ListingBanner';
import { formatNumber } from '../utils/formatters';

const tone = { Available: 'success', Limited: 'warning', Full: 'danger' };

function tonnes(value) {
  const number = Number(String(value || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(number) ? number : 0;
}

function facilitySquareFeet(facility) {
  const direct = Number(facility?.squareFeet);
  if (Number.isFinite(direct) && direct > 0) return direct;
  const fromCapacity = tonnes(facility?.capacity) * 3;
  return fromCapacity > 0 ? fromCapacity : 0;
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
  const [filters, setFilters] = useState({
    location: { ...emptyLocation },
    type: '',
    availability: '',
    minSqFt: '',
    maxSqFt: '',
  });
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

  const maxSqFtOptions = useMemo(() => {
    if (!filters.minSqFt) return squareFeetOptions;
    const min = Number(filters.minSqFt);
    return squareFeetOptions.filter((option) => Number(option.value) >= min);
  }, [filters.minSqFt]);

  const results = useMemo(
    () =>
      facilities.filter((facility) => {
        if (!samePlace(facility.location, filters.location, 'state')) return false;
        if (!samePlace(facility.location, filters.location, 'district')) return false;
        if (!samePlace(facility.location, filters.location, 'subDistrict')) return false;
        if (filters.type && facility.type !== filters.type) return false;
        if (filters.availability && facility.availability !== filters.availability) return false;
        const area = facilitySquareFeet(facility);
        if (filters.minSqFt && area < Number(filters.minSqFt)) return false;
        if (filters.maxSqFt && area > Number(filters.maxSqFt)) return false;
        return true;
      }),
    [facilities, filters],
  );

  return (
    <div className="soft-page listing-page">
      <div className="wrap">
        <ListingBanner title="Search Godown or Cold Storages" subtitle="Warehouse, godown, and cold storage capacity near agricultural markets." decorate />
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
          <div className="storage-capacity-filters">
            <p className="section-label" style={{ margin: 0 }}>Required storage capacity</p>
            <div className="filter-grid">
              <Select
                label="Minimum Square Feet (Min Sq. Ft.)"
                placeholder="Select Min Sq. Ft."
                value={filters.minSqFt}
                options={squareFeetOptions}
                onChange={(event) => {
                  const minSqFt = event.target.value;
                  const maxSqFt = filters.maxSqFt && Number(filters.maxSqFt) < Number(minSqFt || 0) ? '' : filters.maxSqFt;
                  setFilters({ ...filters, minSqFt, maxSqFt });
                }}
              />
              <Select
                label="Maximum Square Feet (Max Sq. Ft.)"
                placeholder="Select Max Sq. Ft."
                value={filters.maxSqFt}
                options={maxSqFtOptions}
                onChange={(event) => setFilters({ ...filters, maxSqFt: event.target.value })}
              />
            </div>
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
                    {facilitySquareFeet(facility) > 0 && (
                      <p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>
                        Area: {formatNumber(facilitySquareFeet(facility))} Sq. Ft.
                      </p>
                    )}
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
            <p>Area: {facilitySquareFeet(active) ? `${formatNumber(facilitySquareFeet(active))} Sq. Ft.` : 'Not recorded'}</p>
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
