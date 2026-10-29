import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Clock, MapPin, Phone, Search } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import LocationSelector from '../components/layout/LocationSelector';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { mandis as sampleMandis } from '../data/mandis';
import { crops } from '../data/crops';
import { useCropName } from '../hooks/useCropName';
import { emptyLocation, formatLocation, samePlace } from '../data/locations';
import { usePageMeta } from '../utils/usePageMeta';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import EmptyState from '../components/common/EmptyState';
import ListingBanner from '../components/layout/ListingBanner';

const statusTone = { Open: 'success', Auction: 'info', Closed: 'danger' };

export default function Mandis() {
  const { user } = useAuth();
  const { mandis: userMandis = [] } = usePortal();
  const formatName = useCropName();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState({ search: '', crop: '', location: { ...emptyLocation } });
  const [active, setActive] = useState(null);
  usePageMeta('Mandi List | AgriPortal', 'Search agricultural market yards, opening times, and crops regularly sold.');

  const allMandis = useMemo(() => [...userMandis, ...sampleMandis], [userMandis]);

  useEffect(() => {
    if (!user) return;
    const selected = allMandis.find((mandi) => mandi.id === params.get('mandi'));
    if (selected) setActive(selected);
  }, [user, params, allMandis]);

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
      allMandis.filter((mandi) => {
        if (!samePlace(mandi.location, filters.location, 'state')) return false;
        if (!samePlace(mandi.location, filters.location, 'district')) return false;
        if (!samePlace(mandi.location, filters.location, 'subDistrict')) return false;
        if (filters.crop && !(mandi.crops || []).some((crop) => crop.name === filters.crop)) return false;
        if (filters.search) {
          const blob = `${mandi.name} ${formatLocation(mandi.location)}`.toLowerCase();
          if (!blob.includes(filters.search.toLowerCase())) return false;
        }
        return true;
      }),
    [allMandis, filters],
  );

  return (
    <div className="soft-page listing-page">
      <div className="wrap">
        <div className="listing-page-top">
          <ListingBanner title="Mandi List" subtitle="Market status, opening time, and crops regularly sold." decorate />
          <Button to="/mandis/register">Add Mandi</Button>
        </div>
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
            <Select label="Crop" value={filters.crop} options={crops.map((crop) => ({ value: crop.name, label: formatName(crop) }))} onChange={(event) => setFilters({ ...filters, crop: event.target.value })} />
          </div>
        </div>
        {results.length === 0 ? (
          <EmptyState title="No mandis match these filters" message="Try another district or crop." />
        ) : (
          <div className="card-grid listing-grid">
            {results.map((mandi) => (
              <article key={mandi.id} className="listing-card mandi-card">
                <img className="listing-thumb" src={mandi.image || '/images/mandis/mandi-01.jpg'} alt="" loading="lazy" />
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
                  <div className="mandi-crops">
                    <small>Crops regularly sold</small>
                    <div className="mandi-crop-tags">
                      {(mandi.crops || []).map((crop) => (
                        <span key={crop.name} className="mandi-crop-tag">
                          <img src={crops.find((item) => item.name === crop.name)?.image || '/images/crops/paddy.jpg'} alt="" />
                          {formatName(crop.name)}
                        </span>
                      ))}
                    </div>
                  </div>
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
            <p>Crops regularly sold: {(active.crops || []).map((crop) => formatName(crop.name)).join(', ') || 'Not recorded'}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
