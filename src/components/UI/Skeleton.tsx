import React from 'react';
import { cn } from '../../lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Skeleton: React.FC<SkeletonProps> = ({ className, ...props }) => {
  return (
    <div
      className={cn("animate-pulse bg-appleGrey-200 dark:bg-white/5 border border-appleGrey-300 dark:border-white/10", className)}
      {...props}
    />
  );
};
