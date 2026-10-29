import { Bell, Headphones, Home, ShoppingBag, Store, Tag, Users, Warehouse } from 'lucide-react';
import ProfileCard from '../components/dashboard/ProfileCard';
import DashboardLocation from '../components/layout/DashboardLocation';
import DashboardLink from '../components/dashboard/DashboardLink';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { marketplaceListings } from '../data/marketplace';
import { formatDate, formatNumber } from '../utils/formatters';
import { usePageMeta } from '../utils/usePageMeta';

export default function SellerDashboard() {
  const { user } = useAuth();
  const { sellListings, inquiries } = usePortal();
  const mine = sellListings.filter((item) => item.userId === user?.id);
  const cropIds = new Set(mine.map((item) => item.cropId));
  const buyerRequests = marketplaceListings.filter((item) => item.type === 'buy' && cropIds.has(item.cropId));
  const myInquiries = inquiries.filter((item) => item.userId === user?.id);
  usePageMeta('Seller Dashboard | AgriPortal', 'Manage crop listings, buyer requests, and sales on AgriPortal.');

  return (
    <div className="soft-page">
      <div className="wrap dashboard-wrap">
        <ProfileCard />
        <DashboardLocation />
        <div className="dash-list">
          <DashboardLink to="/" icon={Home}>Home</DashboardLink>
          <DashboardLink to="/seller/sell-crop" icon={Tag}>Sell Crop</DashboardLink>
          <DashboardLink to="/marketplace?mode=buy" icon={ShoppingBag}>Buyer Requests</DashboardLink>
          <DashboardLink to="/marketplace" icon={Store}>Marketplace</DashboardLink>
          <DashboardLink to="/storage/register" icon={Warehouse}>Register your godowns and cold storage</DashboardLink>
          <DashboardLink to="/help" icon={Headphones}>Support</DashboardLink>
        </div>
        <section className="surface-card stack">
          <h2>My Crops</h2>
          {mine.length === 0 ? <p className="muted">List a crop to see it here.</p> : mine.map((item) => (
            <article key={item.id} className="record-row">
              <div>
                <strong>{item.crop}</strong>
                <p>{formatNumber(item.quantity)} {item.unit} · {item.partyName}</p>
              </div>
              <span>{formatDate(item.createdAt)}</span>
            </article>
          ))}
        </section>
        <section className="surface-card stack">
          <h2><Users size={18} /> Matched Buyers</h2>
          {buyerRequests.length === 0 ? <p className="muted">List a crop to see buyers who need the same crop.</p> : buyerRequests.map((item) => (
            <article key={item.id} className="record-row">
              <div>
                <strong>{item.partyName}</strong>
                <p>Needs {formatNumber(item.quantity)} {item.unit} of {item.crop}</p>
              </div>
              <span>{item.location.district}</span>
            </article>
          ))}
        </section>
        <section className="surface-card stack">
          <h2>Sales History</h2>
          {mine.length === 0 ? <p className="muted">Sales you list are stored as open listings in this prototype.</p> : mine.map((item) => (
            <p key={`${item.id}-sale`}>{item.crop} · Listed · {formatDate(item.createdAt)}</p>
          ))}
        </section>
        <section className="surface-card stack">
          <h2><Bell size={18} /> Notifications</h2>
          <p>Marketplace prices refresh with the sample mandi list.</p>
          {myInquiries.length === 0 ? <p className="muted">Requests you send appear here.</p> : myInquiries.map((item) => (
            <p key={item.id}>Request sent to {item.partyName} for {item.crop}.</p>
          ))}
        </section>
      </div>
    </div>
  );
}
