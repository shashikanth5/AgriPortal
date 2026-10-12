import { Link, useParams } from 'react-router-dom';
import { getCrop, cropProgress } from '../data/crops';
import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';
import { formatNumber } from '../utils/formatters';
import { usePageMeta } from '../utils/usePageMeta';
import { formatLocation } from '../data/locations';

export default function CropPreview() {
  const { id } = useParams();
  const crop = getCrop(id);
  usePageMeta(crop ? `${crop.name} | AgriPortal` : 'Crop | AgriPortal', 'Crop cultivation target and seed progress.');

  if (!crop) {
    return (
      <div className="soft-page form-scene wrap page-narrow" style={{ '--form-photo': 'url("/images/services/service-cultivation.jpg")' }}>
        <h1>Crop not found</h1>
        <Link to="/farmer/crops">Back to crop list</Link>
      </div>
    );
  }

  return (
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/services/service-cultivation.jpg")' }}>
      <article className="wrap detail-layout">
        <img src={crop.image} alt={`${crop.name} field`} />
        <div className="surface-card stack">
          <h1>{crop.name}</h1>
          <p>Acres to cultivate: {formatNumber(crop.targetAcres)}</p>
          <p>Seeds taken: {formatNumber(crop.seedsTaken)}</p>
          <ProgressBar value={cropProgress(crop)} />
          <p>Sample location: {formatLocation(crop.location)}</p>
          <p>Season: {crop.season}</p>
          <Button to={`/farmer/apply-crop?crop=${crop.id}`}>Apply for {crop.name}</Button>
        </div>
      </article>
    </div>
  );
}
