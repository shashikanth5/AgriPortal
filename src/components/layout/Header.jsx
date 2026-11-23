import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, MapPin, Menu, Search, UserRound } from 'lucide-react';
import Logo from '../common/Logo';
import MobileMenu from './MobileMenu';
import { LocationModal } from './LocationSelector';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import { dashboardPath } from '../../utils/formatters';

const serviceLinks = [
  { to: '/services', label: 'All services' },
  { to: '/farmer/crops', label: 'Apply for Crop Cultivation' },
  { to: '/search-application', label: 'Search Application Number' },
  { to: '/mandis', label: 'Search Mandi List' },
  { to: '/mandis/register', label: 'Add Mandi' },
  { to: '/storage', label: 'Search Godown or Cold Storages' },
  { to: '/storage/register', label: 'Register Your Godown or Cold Storage' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/buyer/buy-crop', label: 'Crop Buyer (For Traders Only)' },
  { to: '/seller/sell-crop', label: 'Crop Seller (For Traders Only)' },
];

export default function Header() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { location } = usePortal();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef(null);
  const place = location.districtName || location.district || location.stateName || location.state || t('Location');

  useEffect(() => {
    function onPointer(event) {
      if (!servicesRef.current?.contains(event.target)) setServicesOpen(false);
    }
    function onKey(event) {
      if (event.key === 'Escape') setServicesOpen(false);
    }
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-menu-group">
          <button
            type="button"
            className="menu-toggle"
            aria-label={t('Open menu')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
            <span>{t('Menu')}</span>
          </button>
          <Link
            to="/search-application"
            className="header-search-btn"
            aria-label={t('Search Application Number')}
          >
            <Search size={22} />
          </Link>
        </div>

        <Link to="/" className="brand-link" aria-label="AgriPortal home">
          <Logo compact />
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <NavLink to="/" end>
            {t('Home')}
          </NavLink>
          <NavLink to="/about">{t('About Us')}</NavLink>
          <div className="nav-drop" ref={servicesRef}>
            <button
              type="button"
              className="nav-drop-btn"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((open) => !open)}
            >
              {t('Services')} <ChevronDown size={16} />
            </button>
            {servicesOpen && (
              <div className="nav-menu" role="menu">
                {serviceLinks.map((item) => (
                  <Link key={item.to + item.label} to={item.to} role="menuitem" onClick={() => setServicesOpen(false)}>
                    {t(item.label)}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <NavLink to="/marketplace">{t('Marketplace')}</NavLink>
          <NavLink to="/contact">{t('Contact Us')}</NavLink>
        </nav>

        <div className="header-actions">
          <button type="button" className="location-btn" onClick={() => setLocationOpen(true)}>
            <MapPin size={18} />
            <span className="location-place">{place}</span>
            <span className="location-select-label">{t('Select Location')}</span>
          </button>
          {user ? (
            <button type="button" className="account-btn" onClick={() => navigate(dashboardPath())}>
              <UserRound size={18} />
              <span>{user.firstName}</span>
            </button>
          ) : (
            <Link to="/login" className="account-btn">
              <UserRound size={18} />
              <span>{t('Login / Register')}</span>
            </Link>
          )}
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </header>
  );
}
