import { Link } from 'react-router-dom';
import { statusClass } from '../utils/status';

export default function StatusBadge({ status, label, linkTo, title }) {
  const text = label || status;
  const badge = (
    <span className={`status-badge ${statusClass(status)}${label ? ' status-badge-long' : ''}`}>
      {text}
    </span>
  );

  if (!linkTo) {
    return badge;
  }

  return (
    <Link to={linkTo} className="status-badge-link" title={title}>
      {badge}
    </Link>
  );
}
