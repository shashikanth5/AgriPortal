import { BadgeCheck, MapPin } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { formatDate, formatInr, formatNumber } from '../../utils/formatters';
import { getCrop } from '../../data/crops';
import { useCropName } from '../../hooks/useCropName';

export default function MarketplaceCard({ listing, onRequest }) {
  const crop = getCrop(listing.cropId);
  const formatName = useCropName();
  return (
    <article className="listing-card market-card">
      <img className="listing-thumb" src={crop?.image || '/images/crops/paddy.jpg'} alt="" loading="lazy" />
      <div className="listing-body market-card-body">
        <div className="market-card-top listing-top">
          <Badge tone={listing.type === 'sell' ? 'success' : 'info'}>{listing.type === 'sell' ? 'For sale' : 'Requirement'}</Badge>
          {listing.verified && (
            <span className="verified-inline">
              <BadgeCheck size={16} /> Verified
            </span>
          )}
        </div>
        <h3>{formatName(crop || listing.crop)}</h3>
        <div className="metric-row">
          <div className="metric metric-green">
            <span>
              <small>Quantity</small>
              <strong>{formatNumber(listing.quantity)} {listing.unit}</strong>
            </span>
          </div>
          <div className="metric metric-blue">
            <span>
              <small>Price</small>
              <strong>{listing.price ? `${formatInr(listing.price)} / Qtl` : 'Open'}</strong>
            </span>
          </div>
        </div>
        <p className="muted market-meta">
          <MapPin size={14} /> {listing.location?.district}, {listing.location?.state}
        </p>
        <p className="muted market-meta">
          {listing.partyName} · {formatDate(listing.date || listing.createdAt)}
        </p>
      </div>
      <Button className="market-action" variant="primary" fullWidth onClick={() => onRequest(listing)}>
        {listing.type === 'sell' ? 'Contact Seller' : 'Send Request'}
      </Button>
    </article>
  );
}
