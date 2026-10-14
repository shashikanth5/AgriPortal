import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import MarketplaceFilters from '../components/marketplace/MarketplaceFilters';
import MarketplaceCard from '../components/marketplace/MarketplaceCard';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import { filterListings, marketplaceListings } from '../data/marketplace';
import { emptyLocation } from '../data/locations';
import { usePortal } from '../context/PortalContext';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../utils/usePageMeta';

const emptyFilters = {
  mode: 'all',
  search: '',
  crop: '',
  location: { ...emptyLocation },
  quantity: '',
  maxPrice: '',
  verified: false,
};

export default function Marketplace() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { sellListings, buyRequests, addInquiry } = usePortal();
  const { user } = useAuth();
  const [filters, setFilters] = useState({ ...emptyFilters, mode: params.get('mode') || 'all' });
  const [active, setActive] = useState(null);
  const [message, setMessage] = useState('I want to discuss this crop listing.');
  const [sent, setSent] = useState(false);
  usePageMeta('Agriculture Marketplace | AgriPortal', 'Buy and sell crops with verified farmers, sellers, and traders.');

  const listings = useMemo(() => {
    const userSell = sellListings.map((item) => ({ ...item, date: item.date || item.createdAt }));
    const userBuy = buyRequests.map((item) => ({ ...item, date: item.date || item.createdAt }));
    return filterListings([...userSell, ...userBuy, ...marketplaceListings], filters);
  }, [sellListings, buyRequests, filters]);

  useEffect(() => {
    if (!user) return;
    const id = params.get('listing');
    if (!id) return;
    const selected = [...sellListings, ...buyRequests, ...marketplaceListings].find((item) => item.id === id);
    if (!selected) return;
    setActive(selected);
    setSent(false);
  }, [user, params, sellListings, buyRequests]);

  function openListing(item) {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(`${location.pathname}?listing=${item.id}`)}`);
      return;
    }
    setActive(item);
    setSent(false);
  }

  function closeListing() {
    setActive(null);
    if (!params.get('listing')) return;
    const next = new URLSearchParams(params);
    next.delete('listing');
    setParams(next, { replace: true });
  }

  function sendRequest() {
    if (!user) return;
    addInquiry({
      userId: user.id,
      listingId: active.id,
      partyName: active.partyName,
      crop: active.crop,
      message,
    });
    setSent(true);
  }

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/steps/step-trade.jpg")' }}>
      <div className="wrap">
        <header className="page-head">
          <div>
            <h1>Marketplace</h1>
            <p>Buy crops from verified sellers or publish what you need.</p>
          </div>
        </header>
        <div className="market-actions">
          <Button to="/buyer/buy-crop" fullWidth>BUY CROPS</Button>
          <Button to="/seller/sell-crop" variant="secondary" fullWidth>SELL CROPS</Button>
        </div>
        <div className="mode-tabs" role="tablist">
          {[
            ['all', 'All'],
            ['sell', 'For Sale'],
            ['buy', 'Requirements'],
          ].map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={filters.mode === id} className={filters.mode === id ? 'is-active' : ''} onClick={() => setFilters({ ...filters, mode: id })}>
              {label}
            </button>
          ))}
        </div>
        <MarketplaceFilters filters={filters} onChange={setFilters} />
        {listings.length === 0 ? (
          <EmptyState title="No listings found" message="Adjust the crop, location, quantity, or price filters." />
        ) : (
          <div className="market-grid">
            {listings.map((listing) => (
              <MarketplaceCard
                key={listing.id}
                listing={listing}
                onRequest={openListing}
              />
            ))}
          </div>
        )}
      </div>
      <Modal
        open={Boolean(user && active)}
        title={active ? `${active.crop} · ${active.partyName}` : 'Listing'}
        onClose={closeListing}
      >
        {user && active && (
          <div className="stack">
            <p>Demo contact: {active.contact}</p>
            <p>
              {active.location?.village}, {active.location?.district}
            </p>
            {sent ? (
              <p className="success-text">Request saved on this device. No message was sent to a live phone number.</p>
            ) : (
              <>
                <Input label="Message" multiline rows={3} value={message} onChange={(event) => setMessage(event.target.value)} />
                <Button icon={<Send size={16} />} onClick={sendRequest}>Send Request</Button>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
