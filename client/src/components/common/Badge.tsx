import React from 'react';
import { clsx } from 'clsx';

export interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'caramel';
  className?: string;
  children: React.ReactNode;
}

export function Badge({ variant = 'default', className, children }: BadgeProps) {
  const styles = {
    default: 'bg-soft-lavender text-deep-espresso',
    success: 'bg-emerald-100 text-emerald-900',
    warning: 'bg-amber-100 text-amber-900',
    danger: 'bg-red-100 text-red-900',
    info: 'bg-rich-plum text-white',
    caramel: 'bg-caramel text-deep-espresso',
  };

  return (
    <span className={clsx('badge-brutal', styles[variant], className)}>
      {children}
    </span>
  );
}
