import { Leaf, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../common/ProgressBar';
import Button from '../common/Button';
import { cropProgress } from '../../data/crops';
import { formatNumber } from '../../utils/formatters';
import { useAuth } from '../../context/AuthContext';
import { useCropName } from '../../hooks/useCropName';

export default function CropCard({ crop, showAction = true, onSelect, selected = false }) {
  const progress = cropProgress(crop);
  const navigate = useNavigate();
  const { user } = useAuth();
  const formatName = useCropName();
  const label = formatName(crop);

  function apply() {
    const target = `/farmer/apply-crop?crop=${crop.id}`;
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(target)}`);
      return;
    }
    navigate(target);
  }

  function handleSelect() {
    onSelect?.(crop);
  }

  function onKeyDown(event) {
    if (!onSelect) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelect();
    }
  }

  return (
    <article
      className={`listing-card crop-card ${onSelect ? 'crop-picker-card' : ''} ${selected ? 'is-selected' : ''}`}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-pressed={onSelect ? selected : undefined}
      onClick={onSelect ? handleSelect : undefined}
      onKeyDown={onKeyDown}
    >
      <img className="listing-thumb" src={crop.image} alt={`${label} crop`} loading="lazy" />
      <div className="listing-body crop-card-body">
        <h3>
          <Leaf size={16} aria-hidden="true" /> {label}
        </h3>
        <div className="metric-row">
          <div className="metric metric-green">
            <Sprout size={16} aria-hidden="true" />
            <span>
              <small>Acres to Cultivate</small>
              <strong>{formatNumber(crop.targetAcres)}</strong>
            </span>
          </div>
          <div className="metric metric-blue">
            <Leaf size={16} aria-hidden="true" />
            <span>
              <small>Seeds Taken in acres</small>
              <strong>{formatNumber(crop.seedsTaken)}</strong>
            </span>
          </div>
        </div>
        <ProgressBar value={progress} label={`${label} seed progress`} />
      </div>
      {showAction && (
        <Button className="listing-action" fullWidth icon={<Leaf size={16} />} onClick={apply}>
          Apply for {label}
        </Button>
      )}
    </article>
  );
}
