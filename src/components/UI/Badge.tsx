import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ className, variant = 'neutral', dot, children, ...props }) => {
    const variants = {
      success: 'text-green-600 bg-green-500/10 dark:text-green-400 dark:bg-green-500/20',
      warning: 'text-amber-600 bg-amber-500/10 dark:text-amber-400 dark:bg-amber-500/20',
      error: 'text-red-600 bg-red-500/10 dark:text-red-400 dark:bg-red-500/20',
      info: 'text-appleBlue-light bg-appleBlue-light/10 dark:text-appleBlue-dark dark:bg-appleBlue-dark/20',
      neutral: 'text-appleGrey-500 bg-appleGrey-100 dark:text-appleGrey-400 dark:bg-white/5',
    };

    const dots = {
      success: 'bg-green-500',
      warning: 'bg-amber-500',
      error: 'bg-red-500',
      info: 'bg-appleBlue-light dark:bg-appleBlue-dark',
      neutral: 'bg-appleGrey-400',
    };

    return (
      <span
        className={cn(
          'inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase transition-colors duration-300',
          variants[variant],
          className
        )}
        {...props}
      >
        {dot && <span className={cn('w-1.5 h-1.5 rounded-full mr-2', dots[variant], variant === 'success' && 'animate-pulse')}></span>}
        {children}
      </span>
    );
};
