import { Link } from 'react-router-dom';
import { serviceCatalog } from '../data/content';
import { usePageMeta } from '../utils/usePageMeta';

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
    <div className="soft-page form-scene" style={{ '--form-photo': 'url("/images/hero-farm.jpg")' }}>
      <div className="wrap">
        <header className="page-head">
          <div>
            <h1>Services</h1>
            <p>Each service uses the same records, location selector, and verification pattern.</p>
          </div>
        </header>
        <div className="service-grid">
          {serviceCatalog.map((service) => (
            <article key={service.id} id={service.id} className="service-tile">
              <img src={service.image} alt="" />
              <div>
                <h2>{service.title}</h2>
                <p>{service.text}</p>
                <Link to={links[service.id]}>Open service</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
