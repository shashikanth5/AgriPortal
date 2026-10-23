import { ShieldCheck, Sprout } from 'lucide-react';
import CultivatedCropCard from '../components/crops/CultivatedCropCard';
import ListingBanner from '../components/layout/ListingBanner';
import { crops, cultivatedTotals } from '../data/crops';
import { formatNumber } from '../utils/formatters';
import { usePageMeta } from '../utils/usePageMeta';

export default function CultivatedCrops() {
  usePageMeta('Cultivated Crop List | AgriPortal', 'Track cultivated crops and government approval acres.');

  return (
    <div className="soft-page listing-page">
      <div className="wrap page-narrow">
        <ListingBanner title="Cultivated Crop List" subtitle="Track cultivated crops and government approvals" decorate />
        <div className="surface-card intro-card">
          <h2>
            <Sprout size={18} /> Cultivated Crop List Till Now
          </h2>
          <p>Track all cultivated crops and government approvals</p>
        </div>
        <section className="gov-stats">
          <div className="gov-stats-head">
            <span>
              <Sprout size={18} />
            </span>
            <div>
              <strong>Agriculture Dashboard</strong>
              <p>Total Crop Statistics Approved by Government</p>
            </div>
          </div>
          <div className="gov-stats-grid">
            <article>
              <Sprout size={22} />
              <span>Total Cultivated</span>
              <strong>{formatNumber(cultivatedTotals.cultivated)}</strong>
              <small>Acres</small>
            </article>
            <article>
              <ShieldCheck size={22} />
              <span>Total Approved</span>
              <strong>{formatNumber(cultivatedTotals.approved)}</strong>
              <small>Acres</small>
            </article>
          </div>
        </section>
        <div className="stack listing-grid">
          {crops.map((crop) => (
            <CultivatedCropCard key={crop.id} crop={crop} />
          ))}
        </div>
      </div>
    </div>
  );
}
