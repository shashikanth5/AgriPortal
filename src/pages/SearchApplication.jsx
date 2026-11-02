import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import ListingBanner from '../components/layout/ListingBanner';
import { usePortal } from '../context/PortalContext';
import { usePageMeta } from '../utils/usePageMeta';
import { formatCropName } from '../data/crops';
import { formatDate, formatNumber } from '../utils/formatters';

export default function SearchApplication() {
  const { applications = [], location } = usePortal();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [error, setError] = useState('');

  usePageMeta('Search Application Number | AgriPortal', 'Find a cultivation application using its application number.');

  const match = useMemo(() => {
    const needle = submitted.trim().toLowerCase();
    if (!needle) return null;
    return applications.find((item) => String(item.id || '').toLowerCase() === needle) || null;
  }, [applications, submitted]);

  function onSearch(event) {
    event.preventDefault();
    const value = query.trim();
    if (!value) {
      setError('Enter an application number');
      setSubmitted('');
      return;
    }
    setError('');
    setSubmitted(value);
    const found = applications.find((item) => String(item.id || '').toLowerCase() === value.toLowerCase());
    if (found) navigate(`/farmer/applications/${found.id}`);
  }

  return (
    <div className="soft-page listing-page">
      <div className="wrap page-narrow">
        <ListingBanner
          title="Search Application Number"
          subtitle="Enter your cultivation application number to view the summary and status."
          decorate
        />
        <form className="surface-card stack" onSubmit={onSearch}>
          <Input
            id="application-number-search"
            label="Application Number"
            icon={Search}
            placeholder="e.g. AGR-2026-123456"
            value={query}
            error={error}
            autoComplete="off"
            onChange={(event) => {
              setQuery(event.target.value);
              if (error) setError('');
            }}
          />
          <Button type="submit" fullWidth icon={<Search size={18} />}>
            Search Application
          </Button>
          <p className="field-hint">
            Application numbers are shown after you submit a cultivation request, and also under My cultivation applications on the dashboard.
          </p>
        </form>

        {submitted && !match && (
          <div className="surface-card stack" style={{ marginTop: 16 }}>
            <h2 style={{ margin: 0 }}>No application found</h2>
            <p className="muted" style={{ margin: 0 }}>
              No record matched <strong>{submitted}</strong> on this device. Check the number and try again.
            </p>
          </div>
        )}

        {match && (
          <div className="surface-card stack" style={{ marginTop: 16 }}>
            <h2 style={{ margin: 0 }}>{formatCropName(match.cropName || match.cropId, match.location || location)}</h2>
            <p className="muted" style={{ margin: 0 }}>
              App No. {match.id} · {formatNumber(match.acres)} acres · {formatDate(match.createdAt)}
            </p>
            <Button to={`/farmer/applications/${match.id}`}>View Application Summary</Button>
            <Link to="/farmer/dashboard" className="text-link">Go to dashboard</Link>
          </div>
        )}
      </div>
    </div>
  );
}
