import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X, Info } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', isVisible, onClose, duration = 3000 }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className={cn(
      "fixed top-8 right-8 z-[100] flex items-center gap-4 glass px-6 py-4 rounded-2xl shadow-2xl border-white/20 dark:border-white/10 animate-slide-up",
      "max-w-md w-full"
    )}>
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
        type === 'success' ? "bg-green-500/20 text-green-500" : 
        type === 'error' ? "bg-red-500/20 text-red-500" :
        "bg-appleBlue-light/20 text-appleBlue-light dark:text-appleBlue-dark"
      )}>
        {type === 'success' ? <CheckCircle size={20} /> : 
         type === 'error' ? <AlertCircle size={20} /> :
         <Info size={20} />}
      </div>
      
      <div className="flex-1">
        <p className="text-sm font-semibold text-appleGrey-700 dark:text-white leading-tight">
          {type === 'success' ? 'Task Completed' : type === 'error' ? 'System Error' : 'Notification'}
        </p>
        <p className="text-xs text-appleGrey-500 dark:text-appleGrey-400 mt-0.5 line-clamp-2">
          {message}
        </p>
      </div>

      <button 
        onClick={onClose} 
        className="ml-3 p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-appleGrey-400 dark:text-appleGrey-500 transition-all hover:text-appleGrey-700 dark:hover:text-white"
      >
        <X size={16} />
      </button>
    </div>
  );
};
