import { Link } from 'react-router-dom';
import { Headphones, Home, Info, Languages, Phone, ShoppingCart, Sprout, Store, Tag, Warehouse, ClipboardList } from 'lucide-react';
import ProfileCard from '../components/dashboard/ProfileCard';
import DashboardLink from '../components/dashboard/DashboardLink';
import { usePageMeta } from '../utils/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import CropStatusBadge from '../components/crops/CropStatusBadge';
import { formatCropName } from '../data/crops';
import { formatDate, formatNumber } from '../utils/formatters';

function ownedBy(userId, item) {
  return !userId || !item?.userId || item.userId === userId;
}

function storageKindLabel(item) {
  if (item?.type === 'Cold Storage') return 'Cold Storage';
  if (item?.type === 'Godown') return 'Godown';
  if (item?.type === 'Warehouse') return 'Warehouse';
  return item?.applicationType || 'Warehouse / Cold Storage';
}

function buildMyApplications({ applications, mandis, warehouses, userId, location }) {
  const crops = (applications || [])
    .filter((item) => ownedBy(userId, item))
    .map((item) => ({
      id: item.id,
      kind: 'crop',
      title: formatCropName(item.cropName || item.cropId, item.location || location) || item.cropName || 'Crop Cultivation',
      typeLabel: 'Crop Cultivation',
      meta: item.acres != null ? `${formatNumber(item.acres)} acres · ${formatDate(item.createdAt)}` : formatDate(item.createdAt),
      status: item.status === 'Pending' ? 'Submitted' : (item.status || 'Submitted'),
      href: `/farmer/applications/${item.id}`,
      createdAt: item.createdAt || '',
    }));

  const mandiRows = (mandis || [])
    .filter((item) => ownedBy(userId, item))
    .map((item) => ({
      id: item.id,
      kind: 'mandi',
      title: item.name || 'Mandi',
      typeLabel: 'Mandi',
      meta: formatDate(item.createdAt || item.updatedAt),
      status: item.status === 'Open' ? 'Submitted' : (item.status || 'Submitted'),
      href: `/mandis/register?edit=${encodeURIComponent(item.id)}`,
      createdAt: item.createdAt || item.updatedAt || '',
    }));

  const storageRows = (warehouses || [])
    .filter((item) => ownedBy(userId, item))
    .map((item) => ({
      id: item.id,
      kind: item.type === 'Cold Storage' ? 'coldstorage' : 'warehouse',
      title: item.name || storageKindLabel(item),
      typeLabel: storageKindLabel(item),
      meta: [
        item.squareFeet ? `${Number(item.squareFeet).toLocaleString('en-IN')} Sq. Ft.` : '',
        formatDate(item.createdAt || item.updatedAt),
      ].filter(Boolean).join(' · '),
      status: item.status || 'Submitted',
      href: `/storage/register?edit=${encodeURIComponent(item.id)}`,
      createdAt: item.createdAt || item.updatedAt || '',
    }));

  return [...crops, ...mandiRows, ...storageRows].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export default function FarmerDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { applications, mandis = [], warehouses = [], location } = usePortal();
  const mine = buildMyApplications({
    applications,
    mandis,
    warehouses,
    userId: user?.id,
    location,
  });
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
          <p className="muted" style={{ marginTop: 0 }}>
            Crop cultivation, mandi, warehouse, and cold storage applications from this account.
          </p>
          {mine.length === 0 ? (
            <p className="muted">Applications you submit will appear here on this device.</p>
          ) : (
            mine.map((item) => (
              <article key={`${item.kind}-${item.id}`} className="record-row">
                <div>
                  <Link className="record-crop-link" to={item.href}>
                    <strong>{item.title}</strong>
                  </Link>
                  <p>{item.typeLabel} · App No. {item.id}</p>
                  <p>{item.meta}</p>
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
