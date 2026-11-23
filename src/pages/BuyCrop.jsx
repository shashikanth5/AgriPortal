import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BadgeCheck, Leaf, MapPin, Phone, Scale } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import EmptyState from '../components/common/EmptyState';
import CropSelect from '../components/crops/CropSelect';
import LocationSelector from '../components/layout/LocationSelector';
import ListingBanner from '../components/layout/ListingBanner';
import { formatCropName, getCrop, OTHER_CROP_ID, quantityUnits, resolveCropLabel } from '../data/crops';
import { emptyLocation, formatLocation, placeName } from '../data/locations';
import { getSellListings, matchSellers } from '../data/marketplace';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { formatDate, formatInr, formatNumber } from '../utils/formatters';

export default function BuyCrop() {
  const { user } = useAuth();
  const { sellListings, addInquiry } = usePortal();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState({
    crop: '',
    customCrop: '',
    quantity: '',
    unit: 'Quintals',
    location: { ...emptyLocation },
  });
  const [active, setActive] = useState(null);
  const [confirmed, setConfirmed] = useState(null);
  const [message, setMessage] = useState('I want to discuss buying this crop.');
  const [sent, setSent] = useState(false);
  usePageMeta('Crop Buyer (For Traders Only) | AgriPortal', 'Find crop sellers by crop, location, and quantity.');

  const allSellers = useMemo(() => getSellListings(sellListings), [sellListings]);

  const matchedSellers = useMemo(() => {
    const base = matchSellers(allSellers, {
      cropId: filters.crop && filters.crop !== OTHER_CROP_ID ? filters.crop : '',
      location: filters.location,
      quantity: filters.quantity,
    });
    if (filters.crop !== OTHER_CROP_ID || !filters.customCrop.trim()) return base;
    const needle = filters.customCrop.trim().toLowerCase();
    return allSellers.filter((item) => {
      const cropMatch = String(item.crop || '').toLowerCase().includes(needle)
        || String(item.cropId || '').toLowerCase() === needle;
      if (!cropMatch) return false;
      return matchSellers([item], {
        cropId: '',
        location: filters.location,
        quantity: filters.quantity,
      }).length > 0;
    });
  }, [allSellers, filters]);

  useEffect(() => {
    if (!user) return;
    const selected = allSellers.find((item) => item.id === params.get('seller'));
    if (selected) {
      setActive(selected);
      setSent(false);
    }
  }, [user, params, allSellers]);

  function patchFilters(partial) {
    setFilters((current) => ({ ...current, ...partial }));
    setConfirmed(null);
  }

  function openSeller(seller) {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(`/buyer/buy-crop?seller=${seller.id}`)}`);
      return;
    }
    setActive(seller);
    setSent(false);
  }

  function closeSeller() {
    setActive(null);
    if (!params.get('seller')) return;
    const next = new URLSearchParams(params);
    next.delete('seller');
    setParams(next, { replace: true });
  }

  function confirmMatches() {
    setConfirmed({
      crop: filters.crop,
      quantity: filters.quantity,
      unit: filters.unit,
      location: { ...filters.location },
      sellers: matchedSellers,
    });
    window.setTimeout(() => {
      document.getElementById('confirmed-sellers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  function contactSeller() {
    if (!user || !active) return;
    addInquiry({
      userId: user.id,
      listingId: active.id,
      partyName: active.partyName,
      crop: active.crop,
      message,
    });
    setSent(true);
  }

  const cropLabel = filters.crop
    ? resolveCropLabel({
      cropId: filters.crop,
      customName: filters.customCrop,
      cropName: filters.customCrop,
    }, filters.location)
    : 'Any crop';
  const quantityLabel = filters.quantity
    ? `${filters.quantity} ${filters.unit}`
    : 'Any quantity';

  return (
    <div className="soft-page listing-page">
      <div className="wrap">
        <ListingBanner
          title="Crop Buyer (For Traders Only)"
          subtitle="Select crop, location, and quantity to see matching sellers instantly."
          decorate
        />

        <div className="filter-panel buy-filter-panel">
          <h2 className="buy-filter-title">
            <Leaf size={18} /> Crop selection
          </h2>
          <LocationSelector
            mode="filter"
            required={false}
            showPincode={false}
            showVillage={false}
            idPrefix="buy-crop"
            value={filters.location}
            onChange={(location) => patchFilters({ location })}
          />
          <CropSelect
            id="buy-crop-filter"
            label="Crop Selection"
            value={filters.crop}
            customName={filters.customCrop}
            location={filters.location}
            onChange={({ id }) => patchFilters({
              crop: id,
              customCrop: id === OTHER_CROP_ID ? filters.customCrop : '',
            })}
            onCustomNameChange={(customCrop) => patchFilters({ customCrop })}
          />
          <div className="filter-grid">
            <Input
              label="Quantity"
              icon={Scale}
              inputMode="decimal"
              placeholder="e.g. 100"
              value={filters.quantity}
              onChange={(event) => patchFilters({ quantity: event.target.value })}
            />
            <Select
              label="Unit"
              value={filters.unit}
              options={quantityUnits}
              onChange={(event) => patchFilters({ unit: event.target.value })}
            />
          </div>
          <div className="buy-confirm-row">
            <p className="field-hint">
              Seller details update as soon as you change crop, location, or quantity.
            </p>
            <Button type="button" onClick={confirmMatches} disabled={matchedSellers.length === 0}>
              Confirm
            </Button>
          </div>
        </div>

        <section className="buy-sellers-section" aria-live="polite">
          <div className="section-head">
            <div>
              <h2 className="section-title">Seller details</h2>
              <p className="muted">
                Showing {matchedSellers.length} seller{matchedSellers.length === 1 ? '' : 's'} for {cropLabel}
                {' · '}
                {quantityLabel}
                {placeName(filters.location, 'district')
                  ? ` · ${placeName(filters.location, 'district')}`
                  : ''}
              </p>
            </div>
          </div>

          {matchedSellers.length === 0 ? (
            <EmptyState
              title="No sellers match these details"
              message="Change the crop, location, or quantity to see available sellers."
            />
          ) : (
            <div className="card-grid listing-grid">
              {matchedSellers.map((seller) => {
                const crop = getCrop(seller.cropId);
                return (
                  <article key={seller.id} className="listing-card mandi-card">
                    <img
                      className="listing-thumb"
                      src={crop?.image || '/images/crops/paddy.jpg'}
                      alt=""
                      loading="lazy"
                    />
                    <div className="listing-body mandi-card-body">
                      <div className="listing-top">
                        <h2>{seller.partyName}</h2>
                        <Badge tone={seller.verified ? 'success' : 'info'}>
                          {seller.verified ? 'Verified' : 'Seller'}
                        </Badge>
                      </div>
                      <p className="muted mandi-meta">
                        <MapPin size={16} />
                        {' '}
                        {placeName(seller.location, 'district') || placeName(seller.location, 'state') || 'India'}
                        {placeName(seller.location, 'state')
                          ? `, ${placeName(seller.location, 'state')}`
                          : ''}
                      </p>
                      <div className="metric-row">
                        <div className="metric metric-green">
                          <Leaf size={16} />
                          <span>
                            <small>Crop</small>
                            <strong>{formatCropName(crop || seller.crop, seller.location)}</strong>
                          </span>
                        </div>
                        <div className="metric metric-blue">
                          <Scale size={16} />
                          <span>
                            <small>Available</small>
                            <strong>
                              {formatNumber(seller.quantity)} {seller.unit}
                            </strong>
                          </span>
                        </div>
                      </div>
                      <p className="muted mandi-meta">
                        Price: {seller.price ? `${formatInr(seller.price)} / Qtl` : 'Open'}
                        {' · '}
                        {formatDate(seller.date || seller.createdAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary listing-action"
                      onClick={() => openSeller(seller)}
                    >
                      View seller
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {confirmed && (
          <section id="confirmed-sellers" className="surface-card buy-confirmed stack">
            <div className="listing-top">
              <h2>Confirmed seller details</h2>
              <Badge tone="success">Confirmed</Badge>
            </div>
            <p className="muted">
              Based on {confirmed.crop
                ? formatCropName(getCrop(confirmed.crop) || confirmed.crop, confirmed.location)
                : 'any crop'}
              {confirmed.quantity ? ` · ${confirmed.quantity} ${confirmed.unit}` : ''}
              {placeName(confirmed.location, 'district')
                ? ` · ${placeName(confirmed.location, 'district')}`
                : ''}
            </p>
            {confirmed.sellers.length === 0 ? (
              <p className="muted">No sellers matched the confirmed details.</p>
            ) : (
              <div className="stack">
                {confirmed.sellers.map((seller) => {
                  const crop = getCrop(seller.cropId);
                  return (
                    <article key={`confirmed-${seller.id}`} className="record-row">
                      <div>
                        <strong>{seller.partyName}</strong>
                        <p>
                          {formatCropName(crop || seller.crop, seller.location)}
                          {' · '}
                          {formatNumber(seller.quantity)} {seller.unit}
                          {' · '}
                          {formatLocation(seller.location)}
                        </p>
                        <p>
                          <Phone size={14} /> {seller.contact || 'Contact after login'}
                          {seller.verified ? (
                            <span className="verified-inline">
                              {' '}
                              <BadgeCheck size={14} /> Verified
                            </span>
                          ) : null}
                        </p>
                      </div>
                      <Button type="button" onClick={() => openSeller(seller)}>
                        View
                      </Button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>

      <Modal open={Boolean(user && active)} title={active?.partyName || 'Seller'} onClose={closeSeller}>
        {user && active && (
          <div className="stack">
            <p>{formatLocation(active.location)}</p>
            <p>
              Crop: {formatCropName(getCrop(active.cropId) || active.crop, active.location)}
            </p>
            <p>
              Available: {formatNumber(active.quantity)} {active.unit}
            </p>
            <p>Price: {active.price ? `${formatInr(active.price)} / quintal` : 'Open'}</p>
            <p>
              <Phone size={16} /> {active.contact}
            </p>
            {active.verified && (
              <p className="verified-inline">
                <BadgeCheck size={16} /> Verified seller
              </p>
            )}
            {sent ? (
              <p className="success-text">Request saved on this device.</p>
            ) : (
              <>
                <Input
                  label="Message"
                  multiline
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
                <Button type="button" onClick={contactSeller}>
                  Contact Seller
                </Button>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
