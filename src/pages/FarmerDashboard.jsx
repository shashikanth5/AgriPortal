import { Link } from 'react-router-dom';
import { Headphones, Home, Info, Languages, Phone, ShoppingCart, Sprout, Store, Tag, Warehouse, ClipboardList } from 'lucide-react';
import ProfileCard from '../components/dashboard/ProfileCard';
import DashboardLink from '../components/dashboard/DashboardLink';
import { usePageMeta } from '../utils/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import CropStatusBadge from '../components/crops/CropStatusBadge';
import { formatDate, formatNumber } from '../utils/formatters';

export default function FarmerDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { applications } = usePortal();
  const mine = applications.filter((item) => item.userId === user?.id);
  usePageMeta('Dashboard | AgriPortal', 'Workspace for cultivation, mandis, storage, and marketplace services.');

  return (
    <div className="soft-page">
      <div className="wrap dashboard-wrap">
        <ProfileCard />
        <div className="dash-list">
          <DashboardLink to="/" icon={Home}>{t('Home')}</DashboardLink>
          <DashboardLink to="/farmer/crops" icon={Sprout}>Apply here to cultivate the crop</DashboardLink>
          <DashboardLink to="/farmer/cultivated-crops" icon={ClipboardList}>Already cultivated crops list</DashboardLink>
          <DashboardLink to="/mandis" icon={Store}>Mandis list</DashboardLink>
          <DashboardLink to="/mandis/register" icon={Store}>Add Mandi</DashboardLink>
          <DashboardLink to="/storage" icon={Warehouse}>Godown & Cold Storage list</DashboardLink>
          <DashboardLink to="/storage/register" icon={Warehouse}>Register your godowns and cold storage</DashboardLink>
        </div>

        <section className="trade-section">
          <h2>Buying & Selling options for Traders</h2>
          <p>Choose your marketplace activity</p>
          <div className="trade-grid">
            <Link className="trade-card buy" to="/buyer/buy-crop">
              <ShoppingCart size={28} />
              <strong>To Buy the crop</strong>
              <span>Connect with verified farmers</span>
            </Link>
            <Link className="trade-card sell" to="/seller/sell-crop">
              <Tag size={28} />
              <strong>To Sell the crop</strong>
              <span>Sell directly to traders</span>
            </Link>
          </div>
        </section>

        <div className="dash-list">
          <DashboardLink to="/language" icon={Languages}>{t('Select your Language')}</DashboardLink>
          <DashboardLink to="/contact" icon={Phone}>{t('Contact Us')}</DashboardLink>
          <DashboardLink to="/help" icon={Headphones}>{t('Help & Support')}</DashboardLink>
          <DashboardLink to="/about" icon={Info}>{t('About')}</DashboardLink>
        </div>

        <section className="surface-card stack">
          <h2>My cultivation applications</h2>
          {mine.length === 0 ? (
            <p className="muted">Applications you submit will appear here on this device.</p>
          ) : (
            mine.map((item) => (
              <article key={item.id} className="record-row">
                <div>
                  <Link className="record-crop-link" to={`/farmer/applications/${item.id}`}>
                    <strong>{item.cropName}</strong>
                  </Link>
                  <p>App No. {item.id}</p>
                  <p>{formatNumber(item.acres)} acres · {formatDate(item.createdAt)}</p>
                </div>
                <CropStatusBadge status={item.status} />
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
