import { ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import CropCard from '../components/crops/CropCard';
import ListingBanner from '../components/layout/ListingBanner';
import { crops } from '../data/crops';
import { usePageMeta } from '../utils/usePageMeta';

export default function CropList() {
  usePageMeta('Apply for Crop Cultivation | AgriPortal', 'Choose a crop and apply for cultivation on AgriPortal.');

  return (
    <div className="soft-page listing-page">
      <div className="wrap page-narrow">
        <div className="listing-page-top">
          <ListingBanner title="Apply Here" subtitle="To Cultivate the Crop" decorate />
          <Button to="/farmer/apply-crop" icon={<Leaf size={16} />}>
            Apply Here
          </Button>
        </div>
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
