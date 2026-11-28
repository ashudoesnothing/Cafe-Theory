import type { LucideIcon } from 'lucide-react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="card-brutal p-8 md:p-12 text-center max-w-md mx-auto my-8 bg-white">
      <div className="w-16 h-16 mx-auto mb-4 bg-soft-lavender border-2 border-deep-espresso rounded-xl shadow-brutal-sm flex items-center justify-center">
        <Icon className="w-8 h-8 text-rich-plum" />
      </div>
      <h3 className="font-display text-2xl font-bold text-deep-espresso mb-2">
        {title}
      </h3>
      <p className="text-sm text-muted-brown mb-6 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary" size="md">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
