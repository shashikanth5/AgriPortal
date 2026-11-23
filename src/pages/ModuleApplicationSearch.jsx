import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Pencil, Search } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import FormShell from '../components/layout/FormShell';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { moduleByKey } from '../data/applicationPrefixes';
import { formatDate, formatLocationSafe } from '../utils/applicationDisplay';
import { usePageMeta } from '../utils/usePageMeta';

export default function ModuleApplicationSearch({ moduleKey }) {
  const module = moduleByKey(moduleKey);
  const { user } = useAuth();
  const portal = usePortal();
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [error, setError] = useState('');

  usePageMeta(`${module?.title || 'Search Application'} | AgriPortal`, module?.heading || 'Search applications');

  const result = useMemo(() => {
    if (!submitted || !module) return null;
    const collection = portal[module.collection] || [];
    return collection.find((item) => item.id === submitted) || null;
  }, [submitted, module, portal]);

  function onSearch(event) {
    event.preventDefault();
    const next = value.trim().toUpperCase();
    if (!next) {
      setError('Enter an application number');
      setSubmitted('');
      return;
    }
    if (module?.prefix && !next.startsWith(`${module.prefix}-`)) {
      setError(`Enter a ${module.prefix}-… application number for this module`);
      setSubmitted('');
      return;
    }
    setError('');
    setSubmitted(next);
  }

  function onEdit() {
    if (!result || !module) return;
    if (user && result.userId && result.userId !== user.id) {
      setError('You can only edit applications submitted from this account.');
      return;
    }
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(`${module.editPath}?edit=${result.id}`)}`);
      return;
    }
    navigate(`${module.editPath}?edit=${encodeURIComponent(result.id)}`);
  }

  if (!module) {
    return (
      <FormShell title="Search Application" subtitle="Unknown application module.">
        <Button to="/search-application">Back</Button>
      </FormShell>
    );
  }

  return (
    <FormShell title={module.title} subtitle={`Search ${module.heading.toLowerCase()} by application number.`}>
      <form className="surface-card stack" onSubmit={onSearch}>
        <Input
          label="Application Number"
          icon={Search}
          value={value}
          placeholder={`e.g. ${module.prefix}-2026-123456`}
          error={error}
          onChange={(event) => setValue(event.target.value)}
        />
        <Button type="submit" fullWidth icon={<Search size={18} />}>
          Search Application
        </Button>
      </form>

      {submitted && !result && (
        <div className="surface-card stack" style={{ marginTop: 16 }}>
          <p className="muted">No {module.heading.toLowerCase()} found for <strong>{submitted}</strong>.</p>
        </div>
      )}

      {result && (
        <div className="surface-card stack" style={{ marginTop: 16 }}>
          <div className="listing-top">
            <h2>Application Summary</h2>
            <span className="badge badge-info">{result.status || 'Submitted'}</span>
          </div>
          <p><strong>Application Number:</strong> {result.id}</p>
          <p><strong>Application Type:</strong> {result.applicationType || module.heading}</p>
          <p><strong>Applicant Name:</strong> {result.applicantName || result.partyName || '—'}</p>
          <p><strong>Submitted On:</strong> {formatDate(result.createdAt || result.date)}</p>
          {result.updatedAt && result.updatedAt !== result.createdAt && (
            <p><strong>Last Updated:</strong> {formatDate(result.updatedAt)}</p>
          )}
          {result.cropName || result.crop ? (
            <p><strong>Crop:</strong> {result.cropName || result.crop}</p>
          ) : null}
          {result.name ? <p><strong>Name:</strong> {result.name}</p> : null}
          {result.quantity != null ? (
            <p><strong>Quantity:</strong> {result.quantity} {result.unit || ''}</p>
          ) : null}
          {result.acres != null ? <p><strong>Acres:</strong> {result.acres}</p> : null}
          {result.location ? <p><strong>Location:</strong> {formatLocationSafe(result.location)}</p> : null}
          <div className="step-nav">
            <Button type="button" icon={<Pencil size={16} />} onClick={onEdit}>Edit</Button>
            <Button to={module.searchPath} variant="outline">Search again</Button>
            <Link className="btn btn-outline" to="/search-application">All search options</Link>
          </div>
        </div>
      )}
    </FormShell>
  );
}
