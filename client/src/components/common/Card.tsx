import React from 'react';
import { clsx } from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ hoverable = false, className, children, ...rest }: CardProps) {
  return (
    <div
      className={clsx(hoverable ? 'card-brutal-hover' : 'card-brutal', className)}
      {...rest}
    >
      {children}
    </div>
  );
}
