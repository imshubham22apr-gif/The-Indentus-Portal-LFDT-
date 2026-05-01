import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className, 
  disabled,
  ...props 
}) => {
  const variants = {
    primary: 'bg-accent-gradient text-white shadow-glow-sm hover:shadow-glow-md border-white/10',
    ghost: 'bg-white/5 border border-white/5 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-50',
    danger: 'bg-rose-500/20 border border-rose-500/30 text-rose-500 hover:bg-rose-500/30'
  };

  return (
    <button 
      className={cn(
        'px-6 py-2.5 rounded-xl font-black transition-all duration-300 flex items-center justify-center gap-2 relative min-h-[44px] overflow-hidden group uppercase tracking-widest text-[10px]',
        variants[variant],
        className
      )}
      disabled={isLoading || disabled}
      {...props}
    >
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      )}
    </button>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'info' | 'purple' | 'muted';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'info', className }) => {
  const variants = {
    success: 'bg-green-500/10 border-green-500/20 text-green-400 glow-success',
    warning: 'bg-amber-500/10 border-amber-500/20 text-amber-500 shadow-glow-amber',
    info: 'bg-accent-primary/10 border-accent-primary/20 text-accent-primary shadow-glow-sm',
    purple: 'bg-accent-purple/10 border-accent-purple/20 text-accent-purple shadow-glow-purple',
    muted: 'bg-white/5 border-white/5 text-slate-500'
  };

  return (
    <span className={cn(
      'px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-2 w-fit',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, footer }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose}>
      <div 
        className="glass rounded-[2rem] border-white/10 shadow-2xl w-full max-w-2xl aspect-auto flex flex-col animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 overflow-hidden relative"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-accent-primary/10 blur-[100px]" />
        
        <div className="flex items-center justify-between p-8 border-white/5 border-b relative z-10">
          <h2 className="text-2xl font-black text-white tracking-tight text-gradient">{title}</h2>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300 text-2xl">&times;</button>
        </div>
        <div className="p-8 overflow-y-auto max-h-[75vh] relative z-10">
          {children}
        </div>
        {footer && (
          <div className="p-8 border-t border-white/5 bg-white/[0.02] flex justify-end gap-4 relative z-10">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => {
  return (
    <input 
      className={cn(
        'w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white outline-none transition-all duration-300 focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/10 placeholder:text-slate-700',
        className
      )} 
      {...props} 
    />
  );
};

export const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => {
  return (
    <textarea 
      className={cn(
        'w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white outline-none transition-all duration-300 focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/10 placeholder:text-slate-700 min-h-[120px]',
        className
      )} 
      {...props} 
    />
  );
};

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ className, children, ...props }) => {
  return (
    <div className="relative group">
      <select 
        className={cn(
          'w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none transition-all duration-300 focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/10 cursor-pointer appearance-none relative z-10',
          className
        )} 
        {...props} 
      >
        {children}
      </select>
      <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none z-20 transition-transform group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </div>
    </div>
  );
};
