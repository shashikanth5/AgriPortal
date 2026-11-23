import { useMemo } from 'react';
import { Bell, Headphones, Home, ShoppingCart, Store, Users, Warehouse } from 'lucide-react';
import ProfileCard from '../components/dashboard/ProfileCard';
import DashboardLocation from '../components/layout/DashboardLocation';
import DashboardLink from '../components/dashboard/DashboardLink';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { getSellListings, matchSellers } from '../data/marketplace';
import { formatDate, formatNumber } from '../utils/formatters';
import { usePageMeta } from '../utils/usePageMeta';

export default function BuyerDashboard() {
  const { user } = useAuth();
  const { buyRequests, inquiries, sellListings } = usePortal();
  const mine = buyRequests.filter((item) => item.userId === user?.id);
  const allSellers = useMemo(() => getSellListings(sellListings), [sellListings]);
  const sellers = useMemo(() => {
    if (mine.length === 0) return [];
    const seen = new Set();
    return mine.flatMap((request) =>
      matchSellers(allSellers, {
        cropId: request.cropId,
        location: request.location,
        quantity: request.quantity,
      }),
    ).filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [mine, allSellers]);
  const myInquiries = inquiries.filter((item) => item.userId === user?.id);
  usePageMeta('Buyer Dashboard | AgriPortal', 'Track crop requirements, matched sellers, and purchase requests.');

  return (
    <div className="soft-page">
      <div className="wrap dashboard-wrap">
        <ProfileCard />
        <DashboardLocation />
        <div className="dash-list">
          <DashboardLink to="/" icon={Home}>Home</DashboardLink>
          <DashboardLink to="/buyer/buy-crop" icon={ShoppingCart}>Crop Buying List</DashboardLink>
          <DashboardLink to="/marketplace?mode=sell" icon={Store}>Active Requests / Marketplace</DashboardLink>
          <DashboardLink to="/storage/register" icon={Warehouse}>Register your godowns and cold storage</DashboardLink>
          <DashboardLink to="/help" icon={Headphones}>Support</DashboardLink>
        </div>
        <section className="surface-card stack">
          <h2>Active Requests</h2>
          {mine.length === 0 ? <p className="muted">Submit a buying requirement to track it here.</p> : mine.map((item) => (
            <article key={item.id} className="record-row">
              <div>
                <strong>{item.crop}</strong>
                <p>{formatNumber(item.quantity)} {item.unit} · {item.partyName}</p>
              </div>
              <span>Open</span>
            </article>
          ))}
        </section>
        <section className="surface-card stack">
          <h2><Users size={18} /> Matched Sellers</h2>
          {sellers.length === 0 ? <p className="muted">Post a requirement to see verified sellers of that crop.</p> : sellers.map((item) => (
            <article key={item.id} className="record-row">
              <div>
                <strong>{item.partyName}</strong>
                <p>{item.crop} · {formatNumber(item.quantity)} {item.unit}</p>
              </div>
              <span>{item.verified ? 'Verified' : 'Unverified'}</span>
            </article>
          ))}
        </section>
        <section className="surface-card stack">
          <h2>Purchase History</h2>
          {mine.length === 0 ? <p className="muted">Completed purchases will be listed when a trading service is connected.</p> : mine.map((item) => (
            <p key={`${item.id}-buy`}>{item.crop} requirement · {formatDate(item.createdAt)}</p>
          ))}
        </section>
        <section className="surface-card stack">
          <h2><Bell size={18} /> Notifications</h2>
          {myInquiries.length === 0 ? <p className="muted">No new marketplace messages.</p> : myInquiries.map((item) => (
            <p key={item.id}>You contacted {item.partyName} about {item.crop}.</p>
          ))}
        </section>
      </div>
    </div>
  );
}
