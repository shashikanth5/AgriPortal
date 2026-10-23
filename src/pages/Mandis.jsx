import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/common/EmptyState';
import ListingBanner from '../components/layout/ListingBanner';

const statusTone = { Open: 'success', Auction: 'info', Closed: 'danger' };

export default function Mandis() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState({ search: '', crop: '', location: { ...emptyLocation } });
  const [active, setActive] = useState(null);
  usePageMeta('Mandi List | AgriPortal', 'Search agricultural market yards, opening times, and indicative crop prices.');

  useEffect(() => {
    if (!user) return;
    const selected = mandis.find((mandi) => mandi.id === params.get('mandi'));
    if (selected) setActive(selected);
  }, [user, params]);

  function openMandi(mandi) {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(`/mandis?mandi=${mandi.id}`)}`);
      return;
    }
    setActive(mandi);
  }

  function closeMandi() {
    setActive(null);
    if (!params.get('mandi')) return;
    const next = new URLSearchParams(params);
    next.delete('mandi');
    setParams(next, { replace: true });
  }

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
    <div className="soft-page listing-page">
      <div className="wrap">
        <ListingBanner title="Mandi List" subtitle="Market status, opening time, and today’s indicative prices." decorate />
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
          <div className="card-grid listing-grid">
            {results.map((mandi) => (
              <article key={mandi.id} className="listing-card mandi-card">
                <img className="listing-thumb" src="/images/services/service-mandi.jpg" alt="" />
                <div className="listing-body mandi-card-body">
                  <div className="listing-top">
                    <h2>{mandi.name}</h2>
                    <Badge tone={statusTone[mandi.status]}>{mandi.status}</Badge>
                  </div>
                  <p className="muted mandi-meta">
                    <MapPin size={16} /> {mandi.location.district}, {mandi.location.state}
                  </p>
                  <div className="metric-row">
                    <div className="metric metric-green">
                      <Clock size={16} />
                      <span>
                        <small>Opens</small>
                        <strong>{mandi.openingTime}</strong>
                      </span>
                    </div>
                    <div className="metric metric-blue">
                      <span>
                        <small>Distance</small>
                        <strong>{mandi.distanceKm} km</strong>
                      </span>
                    </div>
                  </div>
                  <ul className="mandi-prices">
                    {mandi.crops.map((crop) => (
                      <li key={crop.name}>
                        <img src={crops.find((item) => item.name === crop.name)?.image || '/images/crops/paddy.jpg'} alt="" />
                        <span>
                          <strong>{crop.name}</strong>
                          <small>{formatInr(crop.price)} / Quintal</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button type="button" className="btn btn-primary listing-action" onClick={() => openMandi(mandi)}>
                  View mandi
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
      <Modal open={Boolean(user && active)} title={active?.name || 'Mandi'} onClose={closeMandi}>
        {user && active && (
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
