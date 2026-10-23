import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CropCard from '../components/crops/CropCard';
import ListingBanner from '../components/layout/ListingBanner';
import { crops } from '../data/crops';
import { usePageMeta } from '../utils/usePageMeta';

export default function CropList() {
  usePageMeta('Apply for Crop Cultivation | AgriPortal', 'Choose a crop and apply for cultivation on AgriPortal.');

  return (
    <div className="soft-page listing-page">
      <div className="wrap page-narrow">
        <ListingBanner title="Apply Here" subtitle="To Cultivate the Crop" decorate />
        <div className="crop-grid listing-grid">
          {crops.map((crop) => (
            <CropCard key={crop.id} crop={crop} />
          ))}
        </div>
        <div className="center-links more-gap">
          <Link className="btn btn-dark see-more-btn" to="/farmer/cultivated-crops">
            <span className="see-more-icon" aria-hidden="true"><ArrowRight size={16} /></span>
            See More Crop List
          </Link>
        </div>
      </div>
    </div>
  );
}
