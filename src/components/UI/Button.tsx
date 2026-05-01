import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-appleBlue-light dark:bg-appleBlue-dark text-white hover:opacity-90 active:scale-95 shadow-sm',
      secondary: 'bg-appleGrey-200 dark:bg-appleGrey-600/50 text-appleGrey-700 dark:text-white hover:bg-appleGrey-300 dark:hover:bg-appleGrey-600 active:scale-95',
      outline: 'bg-transparent border border-appleGrey-300 dark:border-white/10 text-appleGrey-700 dark:text-appleGrey-200 hover:bg-appleGrey-100 dark:hover:bg-white/5 active:scale-95',
      danger: 'bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white transition-all active:scale-95',
      ghost: 'bg-transparent text-appleGrey-500 hover:text-appleGrey-800 dark:hover:text-white transition-all active:scale-95',
    };

    const sizes = {
      sm: 'px-4 py-1.5 text-xs',
      md: 'px-6 py-2.5 text-sm',
      lg: 'px-8 py-3.5 text-base',
      icon: 'p-2.5',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out italic-none disabled:opacity-30 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? (
          <div className="w-4 h-4 border-2 border-current/20 border-t-current rounded-full animate-spin" />
        ) : null}
        {children}
      </button>
    );
  }
);
