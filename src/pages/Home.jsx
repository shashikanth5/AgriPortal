import {
  ShieldCheck,
  ShoppingCart,
  Sprout,
  Store,
  Tag,
  Users,
  Warehouse,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import LoginForm from '../components/auth/LoginForm';
import MarketplaceCard from '../components/marketplace/MarketplaceCard';
import { usePageMeta } from '../utils/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { homeServices, howItWorks, portalStats, trustPoints } from '../data/content';
import { marketplaceListings } from '../data/marketplace';
import { dashboardPath, formatNumber } from '../utils/formatters';

const icons = {
  sprout: Sprout,
  cart: ShoppingCart,
  tag: Tag,
  store: Store,
  warehouse: Warehouse,
  shield: ShieldCheck,
  users: Users,
};

export default function Home() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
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
          <div className="hero-copy">
            <p className="eyebrow">
              <ShieldCheck size={16} /> Government-style agriculture services portal prototype
            </p>
            <h1>
              <span>{t('Empowering Farmers. Connecting Markets.')}</span>
              <span>{t('Growing India.')}</span>
            </h1>
            <div className="hero-cta">
              <Button to="/farmer/crops" icon={<Sprout size={18} />}>
                {t('Apply for Crop Cultivation')}
              </Button>
              <Button to="/marketplace" variant="light">
                {t('Explore Marketplace')}
              </Button>
            </div>
          </div>
          <aside className="hero-login" aria-label={user ? 'Account' : 'Login'}>
            {user ? (
              <div className="hero-login-panel stack">
                <h2>Welcome, {user.firstName}</h2>
                <p className="muted">Continue to your {user.role} workspace.</p>
                <Button to={dashboardPath(user.role)} fullWidth>
                  {t('Dashboard')}
                </Button>
              </div>
            ) : (
              <div className="hero-login-panel">
                <h2>{t('Login')}</h2>
                <p className="muted">Choose a role and continue to your workspace.</p>
                <LoginForm compact />
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="section wrap home-services-section">
        <div className="section-head">
          <h2 className="section-title">{t('Services')}</h2>
          <p className="home-services-lede">Choose a service and continue. Records in this prototype stay on your device.</p>
        </div>
        <div className="home-services-icons" aria-label="Services">
          {homeServices.map((service) => {
            const Icon = icons[service.icon];
            return (
              <Link key={service.id} to={service.to} className="home-service-icon" aria-label={t(service.title)}>
                <span aria-hidden="true">
                  <Icon size={24} />
                </span>
                <small>{t(service.title)}</small>
              </Link>
            );
          })}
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
        <div className="wrap stats-icons" aria-label="Portal counts">
          {portalStats.map((stat) => {
            const Icon = icons[stat.icon] || Users;
            return (
              <article key={stat.id} className="stats-icon-card">
                <span aria-hidden="true">
                  <Icon size={22} />
                </span>
                <div>
                  <strong>{formatNumber(stat.value)}</strong>
                  <small>{stat.label}</small>
                </div>
              </article>
            );
          })}
        </div>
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
              <h2 className="section-title">How It Works</h2>
              <p>Five steps from creating an account to completing a trade.</p>
            </div>
          </div>
          <ol className="how-steps">
            {howItWorks.map((item) => (
              <li key={item.step}>
                <article>
                  <img src={item.image} alt="" />
                  <div>
                    <p className="how-step">Step {item.step}</p>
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
            <h2 className="section-title">Latest crop listings</h2>
            <Link to="/marketplace">View marketplace</Link>
          </div>
          <div className="market-grid home-listings">
            {marketplaceListings.slice(0, 4).map((listing) => (
              <MarketplaceCard
                key={listing.id}
                listing={listing}
                onRequest={(item) => {
                  const target = `/marketplace?listing=${item.id}`;
                  navigate(user ? target : `/login?redirect=${encodeURIComponent(target)}`);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2 className="section-title">Government services</h2>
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
    </div>
  );
}
