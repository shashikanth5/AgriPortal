import { useMemo, useState } from 'react';
import { Clock, MapPin, Phone, Search } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import LocationSelector from '../components/layout/LocationSelector';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { mandis } from '../data/mandis';
import { crops } from '../data/crops';
import { emptyLocation, formatLocation, samePlace } from '../data/locations';
import { formatInr } from '../utils/formatters';
import { usePageMeta } from '../utils/usePageMeta';
import EmptyState from '../components/common/EmptyState';

const statusTone = { Open: 'success', Auction: 'info', Closed: 'danger' };

export default function Mandis() {
  const [filters, setFilters] = useState({ search: '', crop: '', location: { ...emptyLocation } });
  const [active, setActive] = useState(null);
  usePageMeta('Mandi List | AgriPortal', 'Search agricultural market yards, opening times, and indicative crop prices.');

  const results = useMemo(
    () =>
      mandis.filter((mandi) => {
        if (!samePlace(mandi.location, filters.location, 'state')) return false;
        if (!samePlace(mandi.location, filters.location, 'district')) return false;
        if (!samePlace(mandi.location, filters.location, 'subDistrict')) return false;
        if (filters.crop && !mandi.crops.some((crop) => crop.name === filters.crop)) return false;
        if (filters.search) {
          const blob = `${mandi.name} ${formatLocation(mandi.location)}`.toLowerCase();
          if (!blob.includes(filters.search.toLowerCase())) return false;
        }
        return true;
      }),
    [filters],
  );

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/services/service-mandi.jpg")' }}>
      <div className="wrap">
        <header className="page-head">
          <div>
            <h1>Mandi List</h1>
            <p>Market status, opening time, and today’s indicative prices.</p>
          </div>
        </header>
        <div className="filter-panel">
          <Input label="Search" icon={Search} value={filters.search} placeholder="Search mandi or place" onChange={(event) => setFilters({ ...filters, search: event.target.value })} />
          <LocationSelector
            mode="filter"
            required={false}
            showPincode={false}
            showVillage={false}
            idPrefix="mandi"
            value={filters.location}
            onChange={(location) => setFilters({ ...filters, location })}
          />
          <div className="filter-grid">
            <Select label="Crop" value={filters.crop} options={crops.map((crop) => crop.name)} onChange={(event) => setFilters({ ...filters, crop: event.target.value })} />
          </div>
        </div>
        {results.length === 0 ? (
          <EmptyState title="No mandis match these filters" message="Try another district or crop." />
        ) : (
          <div className="card-grid">
            {results.map((mandi) => (
              <article key={mandi.id} className="info-card">
                <div className="split-line">
                  <h2>{mandi.name}</h2>
                  <Badge tone={statusTone[mandi.status]}>{mandi.status}</Badge>
                </div>
                <p>
                  <MapPin size={16} /> {mandi.location.district}, {mandi.location.state}
                </p>
                <p>
                  <Clock size={16} /> Opens {mandi.openingTime} · {mandi.distanceKm} km
                </p>
                <ul className="price-list">
                  {mandi.crops.map((crop) => (
                    <li key={crop.name}>
                      <span>{crop.name}</span>
                      <strong>{formatInr(crop.price)} / Quintal</strong>
                    </li>
                  ))}
                </ul>
                <button type="button" className="btn btn-primary" onClick={() => setActive(mandi)}>
                  View mandi
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
      <Modal open={Boolean(active)} title={active?.name || 'Mandi'} onClose={() => setActive(null)}>
        {active && (
          <div className="stack">
            <p>{formatLocation(active.location)}</p>
            <p>
              <Phone size={16} /> {active.contact}
            </p>
            <p>Distance: {active.distanceKm} km · Status: {active.status}</p>
            <ul className="price-list">
              {active.crops.map((crop) => (
                <li key={crop.name}>
                  <span>{crop.name}</span>
                  <strong>{formatInr(crop.price)} / Quintal</strong>
                </li>
              ))}
            </ul>
            <p className="field-hint">Prices are sample market figures for this prototype.</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
