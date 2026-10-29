import { Link, useParams } from 'react-router-dom';
import { getCrop, cropProgress } from '../data/crops';
import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';
import { formatNumber } from '../utils/formatters';
import { usePageMeta } from '../utils/usePageMeta';
import { formatLocation } from '../data/locations';
import { useCropName } from '../hooks/useCropName';

export default function CropPreview() {
  const { id } = useParams();
  const crop = getCrop(id);
  const formatName = useCropName();
  const label = formatName(crop);
  usePageMeta(crop ? `${label} | AgriPortal` : 'Crop | AgriPortal', 'Crop cultivation target and seed progress.');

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
        <img src={crop.image} alt={`${label} field`} />
        <div className="surface-card stack">
          <h1>{label}</h1>
          <p>Acres to cultivate: {formatNumber(crop.targetAcres)}</p>
          <p>Seeds taken: {formatNumber(crop.seedsTaken)}</p>
          <ProgressBar value={cropProgress(crop)} />
          <p>Sample location: {formatLocation(crop.location)}</p>
          <p>Season: {crop.season}</p>
          <Button to={`/farmer/apply-crop?crop=${crop.id}`}>Apply for {label}</Button>
        </div>
      </article>
    </div>
  );
}
