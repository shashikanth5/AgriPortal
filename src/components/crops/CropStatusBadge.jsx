import Badge from '../common/Badge';

const tones = {
  Approved: 'success',
  Pending: 'warning',
  'Under Review': 'info',
  Rejected: 'danger',
};

export default function CropStatusBadge({ status }) {
  return <Badge tone={tones[status] || 'neutral'}>{status}</Badge>;
}
