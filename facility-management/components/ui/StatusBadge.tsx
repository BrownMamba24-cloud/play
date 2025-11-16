import { ReportStatus } from '@/types';
import { getStatusColor, capitalizeFirst } from '@/lib/utils';

interface StatusBadgeProps {
  status: ReportStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
      {capitalizeFirst(status)}
    </span>
  );
}
