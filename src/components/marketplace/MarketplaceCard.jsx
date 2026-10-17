import { BadgeCheck, MapPin } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { formatDate, formatInr, formatNumber } from '../../utils/formatters';
import { getCrop } from '../../data/crops';

export default function MarketplaceCard({ listing, onRequest }) {
  const crop = getCrop(listing.cropId);
  return (
    <article className="market-card">
      <img src={crop?.image || '/images/crops/paddy.jpg'} alt="" loading="lazy" />
      <div className="market-card-body">
        <div className="market-card-top">
          <Badge tone={listing.type === 'sell' ? 'success' : 'info'}>{listing.type === 'sell' ? 'For sale' : 'Requirement'}</Badge>
          {listing.verified && (
            <span className="verified-inline">
              <BadgeCheck size={16} /> Verified
            </span>
          )}
        </div>
        <h3>{listing.crop}</h3>
        <p>
          {formatNumber(listing.quantity)} {listing.unit}
          {listing.price ? ` · ${formatInr(listing.price)} / Quintal` : ''}
        </p>
        <p className="muted">
          <MapPin size={14} /> {listing.location?.district}, {listing.location?.state}
        </p>
        <p className="muted">
          {listing.partyName} · {formatDate(listing.date || listing.createdAt)}
        </p>
        <Button className="market-action" variant="primary" onClick={() => onRequest(listing)}>
          {listing.type === 'sell' ? 'Contact Seller' : 'Send Request'}
        </Button>
      </div>
    </article>
  );
}
