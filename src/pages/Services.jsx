import { Link } from 'react-router-dom';
import { serviceCatalog } from '../data/content';
import { usePageMeta } from '../utils/usePageMeta';
import ListingBanner from '../components/layout/ListingBanner';

const links = {
  cultivation: '/farmer/crops',
  approvals: '/farmer/cultivated-crops',
  buying: '/buyer/buy-crop',
  selling: '/seller/sell-crop',
  mandi: '/mandis',
  storage: '/storage',
  assistance: '/help',
  marketplace: '/marketplace',
  documents: '/seller/sell-crop',
};

export default function Services() {
  usePageMeta('Agriculture Services | AgriPortal', 'Crop cultivation, approvals, buying, selling, mandi, storage, and document services.');

  return (
    <div className="soft-page listing-page">
      <div className="wrap">
        <ListingBanner title="Services" subtitle="Each service uses the same records, location selector, and verification pattern." decorate />
        <div className="service-grid listing-grid">
          {serviceCatalog.map((service) => (
            <article key={service.id} id={service.id} className="listing-card service-tile">
              <img className="listing-thumb" src={service.image} alt="" />
              <div className="listing-body">
                <h2>{service.title}</h2>
                <p>{service.text}</p>
                <Link className="btn btn-primary" to={links[service.id]}>Open service</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
