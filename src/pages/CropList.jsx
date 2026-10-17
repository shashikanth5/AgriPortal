import { MapPin } from 'lucide-react';
import CropCard from '../components/crops/CropCard';
import { crops } from '../data/crops';
import { usePageMeta } from '../utils/usePageMeta';
import { usePortal } from '../context/PortalContext';
import { formatLocation } from '../data/locations';

export default function CropList() {
  const { location } = usePortal();
  usePageMeta('Apply for Crop Cultivation | AgriPortal', 'Choose a crop and apply for cultivation on AgriPortal.');

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/services/service-cultivation.jpg")' }}>
      <div className="wrap page-narrow">
        <header className="apply-head">
          <div className="apply-title">
            <p className="leaf-row" aria-hidden="true"><span /><i /><span /></p>
            <h1>Apply Here</h1>
            <p>To Cultivate the Crop</p>
          </div>
          <p className="location-chip">
            <MapPin size={16} /> {formatLocation(location) || 'Select a location from the header'}
          </p>
        </header>
        <div className="crop-grid">
          {crops.map((crop) => (
            <CropCard key={crop.id} crop={crop} />
          ))}
        </div>
        <div className="center-links more-gap">
          <a className="btn btn-dark" href="/farmer/cultivated-crops">See More Crop List</a>
        </div>
      </div>
    </div>
  );
}
