import { useState } from 'react';
import {
  ShieldCheck,
  ShoppingCart,
  Sprout,
  Store,
  Tag,
  Users,
  Warehouse,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import MarketplaceCard from '../components/marketplace/MarketplaceCard';
import { usePageMeta } from '../utils/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { homeServices, howItWorks, portalStats, trustPoints } from '../data/content';
import { marketplaceListings } from '../data/marketplace';
import { formatNumber } from '../utils/formatters';
import Modal from '../components/common/Modal';

const icons = {
  sprout: Sprout,
  cart: ShoppingCart,
  tag: Tag,
  store: Store,
  warehouse: Warehouse,
  shield: ShieldCheck,
};

export default function Home() {
  const { t } = useLanguage();
  const [active, setActive] = useState(null);
  usePageMeta(
    'AgriPortal | Agriculture Services Portal',
    'Empowering Farmers. Connecting Markets. Growing India. A government-style portal for crop cultivation, mandis, buyers, sellers and storage.',
  );

  return (
    <div className="home-page">
      <section className="hero">
        <img src="/images/hero-farm.jpg" alt="Green crop rows in a cultivated field" />
        <div className="hero-shade" />
        <div className="wrap hero-content">
          <p className="eyebrow">
            <ShieldCheck size={16} /> Government-style agriculture services portal prototype
          </p>
          <h1>{t('Empowering Farmers. Connecting Markets. Growing India.')}</h1>
          <p className="lede">
            One platform for crop cultivation, government approvals, agricultural markets, buyers, sellers and storage services.
          </p>
          <div className="hero-cta">
            <Button to="/farmer/crops" icon={<Sprout size={18} />}>
              {t('Apply for Crop Cultivation')}
            </Button>
            <Button to="/marketplace" variant="light">
              {t('Explore Marketplace')}
            </Button>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>{t('Services')}</h2>
          <p>Choose a service and continue. Records in this prototype stay on your device.</p>
        </div>
        <div className="home-services">
          {homeServices.map((service) => {
            const Icon = icons[service.icon];
            return (
              <Link key={service.id} to={service.to} className="home-service">
                <img src={service.image} alt="" />
                <div>
                  <span>
                    <Icon size={20} />
                  </span>
                  <h3>{t(service.title)}</h3>
                  <p>{service.text}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="stats-band">
        <div className="wrap stats-grid">
          {portalStats.map((stat) => (
            <article key={stat.id}>
              <img src={stat.image} alt="" />
              <div>
                <strong>{formatNumber(stat.value)}</strong>
                <span>{stat.label}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="wrap stats-note">Portal snapshot using demonstration figures.</p>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>How It Works</h2>
              <p>Five steps from creating an account to completing a trade.</p>
            </div>
          </div>
          <ol className="how-steps">
            {howItWorks.map((item) => (
              <li key={item.step}>
                <article>
                  <img src={item.image} alt="" />
                  <div className="how-marker" aria-hidden="true">
                    <span>{item.step}</span>
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <div className="section-head">
            <h2>Latest crop listings</h2>
            <Link to="/marketplace">View marketplace</Link>
          </div>
          <div className="market-grid">
            {marketplaceListings.slice(0, 4).map((listing) => (
              <MarketplaceCard key={listing.id} listing={listing} onRequest={setActive} />
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Government services</h2>
          <p>Cultivation, markets, storage, and farmer assistance in one portal.</p>
        </div>
        <div className="trust-grid">
          {trustPoints.map((point) => (
            <article key={point.title} className="trust-card">
              <img src={point.image} alt="" />
              <div>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-band">
        <div className="wrap">
          <Users size={28} />
          <h2>Ready to cultivate, buy, or sell?</h2>
          <p>Register once, then use the farmer, seller, or buyer workspace.</p>
          <div className="hero-cta">
            <Button to="/register" variant="light">
              {t('Register')}
            </Button>
            <Button to="/login" variant="outline">
              {t('Login')}
            </Button>
          </div>
        </div>
      </section>

      <Modal open={Boolean(active)} title="Listing contact" onClose={() => setActive(null)}>
        {active && (
          <>
            <p>
              <strong>{active.partyName}</strong> · {active.crop}
            </p>
            <p>Demo contact: {active.contact}</p>
            <p className="field-hint">This prototype does not place a phone call or send a message to a real trader.</p>
            <Button to="/marketplace" onClick={() => setActive(null)}>
              Open marketplace
            </Button>
          </>
        )}
      </Modal>
    </div>
  );
}
