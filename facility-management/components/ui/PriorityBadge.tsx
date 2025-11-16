import { Priority } from '@/types';
import { getPriorityColor, getPriorityIcon, capitalizeFirst } from '@/lib/utils';

interface PriorityBadgeProps {
  priority: Priority;
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(priority)}`}>
      <span>{getPriorityIcon(priority)}</span>
      {capitalizeFirst(priority)}
    </span>
  );
}
