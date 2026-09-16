import './Badge.css'
import type { ProjectStatus } from '../../../types/Project';
type DeadlineStatus = 'Due soon' | 'Overdue';

type BadgeProps = {
  status: ProjectStatus | DeadlineStatus;
};

export const Badge = ({ status } : BadgeProps) =>{
  const statusClass = status.toLowerCase().replace(/\s+/g, '-');

  return (<span className={`badge badge--${statusClass}`}>
        {status}
    </span>)
}