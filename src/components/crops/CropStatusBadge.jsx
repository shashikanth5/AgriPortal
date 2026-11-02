import Badge from '../common/Badge';

const tones = {
  Approved: 'success',
  Submitted: 'info',
  Pending: 'info',
  'Under Review': 'info',
  Rejected: 'danger',
};

function labelFor(status) {
  if (status === 'Pending') return 'Submitted';
  return status;
}

export default function CropStatusBadge({ status }) {
  const label = labelFor(status);
  return <Badge tone={tones[status] || tones[label] || 'neutral'}>{label}</Badge>;
}
