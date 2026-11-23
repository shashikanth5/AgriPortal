import { formatLocation } from '../data/locations';

export function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value || '—';
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatLocationSafe(location) {
  return formatLocation(location) || '—';
}
