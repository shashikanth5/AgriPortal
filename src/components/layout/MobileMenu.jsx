import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Sprout,
  ClipboardList,
  Search,
  Store,
  Warehouse,
  ShoppingCart,
  Tag,
  Languages,
  Phone,
  Headphones,
  Info,
  X,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { dashboardPath } from '../../utils/formatters';

const items = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/farmer/crops', label: 'Apply for Crop Cultivation', icon: Sprout },
  { to: '/search-application', label: 'Search Application Number', icon: Search },
  { to: '/mandis', label: 'Search Mandi List', icon: Store },
  { to: '/mandis/register', label: 'Add Mandi', icon: Store },
  { to: '/storage', label: 'Search Godown or Cold Storages', icon: Warehouse },
  { to: '/storage/register', label: 'Register Your Godown or Cold Storage', icon: Warehouse },
  { to: '/marketplace', label: 'Marketplace', icon: Tag },
  { to: '/buyer/buy-crop', label: 'Crop Buyer (For Traders Only)', icon: ShoppingCart },
  { to: '/seller/sell-crop', label: 'Crop Seller (For Traders Only)', icon: Tag },
  { to: '/language', label: 'Language', icon: Languages },
  { to: '/contact', label: 'Contact Us', icon: Phone },
  { to: '/help', label: 'Help & Support', icon: Headphones },
  { to: '/about', label: 'About', icon: Info },
];

export default function MobileMenu({ open, onClose }) {
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKey(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawer-root">
      <button type="button" className="drawer-backdrop" aria-label={t('Close menu')} onClick={onClose} />
      <nav className="drawer" aria-label="Mobile">
        <div className="drawer-head">
          <div>
            <strong>{user ? `${user.firstName} ${user.lastName}` : 'AgriPortal'}</strong>
            <span>{user ? 'Signed in' : 'Agriculture Services Portal'}</span>
          </div>
          <button type="button" className="icon-btn light" onClick={onClose} aria-label={t('Close menu')}>
            <X size={20} />
          </button>
        </div>
        <ul>
          {user && (
            <li>
              <NavLink to={dashboardPath()} onClick={onClose}>
                <LayoutDashboard size={18} /> {t('Dashboard')}
              </NavLink>
            </li>
          )}
          {items.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} onClick={onClose}>
                <item.icon size={18} /> {t(item.label)}
              </NavLink>
            </li>
          ))}
          {user && (
            <li>
              <NavLink to="/farmer/cultivated-crops" onClick={onClose}>
                <ClipboardList size={18} /> My Cultivation Applications
              </NavLink>
            </li>
          )}
        </ul>
        <div className="drawer-foot">
          {user ? (
            <button
              type="button"
              className="btn btn-outline btn-block"
              onClick={() => {
                logout();
                onClose();
              }}
            >
              <LogOut size={18} /> {t('Logout')}
            </button>
          ) : (
            <NavLink to="/login" className="btn btn-primary btn-block" onClick={onClose}>
              {t('Login / Register')}
            </NavLink>
          )}
        </div>
      </nav>
    </div>
  );
}
