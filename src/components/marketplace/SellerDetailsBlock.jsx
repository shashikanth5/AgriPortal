import { BadgeCheck, MapPin, Phone } from 'lucide-react';
import { formatCropName, getCrop } from '../../data/crops';
import { placeName } from '../../data/locations';
import { formatDate, formatInr, formatNumber } from '../../utils/formatters';

function row(label, value) {
  if (value == null || value === '') return null;
  return (
    <div className="seller-detail-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function SellerDetailsBlock({ seller, compact = false }) {
  if (!seller) return null;
  const crop = getCrop(seller.cropId);
  const cropLabel = formatCropName(crop || seller.crop, seller.location);
  const village = placeName(seller.location, 'village');
  const mandal = placeName(seller.location, 'subDistrict');
  const district = placeName(seller.location, 'district');
  const state = placeName(seller.location, 'state');
  const pincode = seller.location?.pincode || '';

  return (
    <div className={`seller-detail-block ${compact ? 'is-compact' : ''}`}>
      {row('Seller Name', seller.partyName)}
      {row('Application Number', seller.id)}
      {row('Crop Name', cropLabel)}
      {row('Available Quantity', `${formatNumber(seller.quantity)} ${seller.unit || ''}`.trim())}
      {row('Price', seller.price ? `${formatInr(seller.price)} / quintal` : 'Open')}
      {row('Village', village)}
      {row('Mandal', mandal)}
      {row('District', district)}
      {row('State', state)}
      {row('Pincode', pincode)}
      {row('Warehouse / Storage', seller.warehouse)}
      {row('Listed On', formatDate(seller.date || seller.createdAt))}
      {seller.contact ? (
        <div className="seller-detail-row">
          <span>Contact</span>
          <strong className="seller-detail-contact">
            <Phone size={14} aria-hidden="true" /> {seller.contact}
          </strong>
        </div>
      ) : null}
      {seller.verified ? (
        <p className="verified-inline seller-detail-verified">
          <BadgeCheck size={16} /> Verified seller
        </p>
      ) : null}
      {!compact && (village || mandal || district || state) ? (
        <p className="muted seller-detail-map">
          <MapPin size={14} aria-hidden="true" /> {[village, mandal, district, state, pincode].filter(Boolean).join(', ')}
        </p>
      ) : null}
      {seller.description ? <p className="muted seller-detail-notes">{seller.description}</p> : null}
    </div>
  );
}
