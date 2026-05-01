import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { removeToast } from '../../store/slices/appSlice';
import { cn } from '../../lib/utils';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';

export const ToastProvider = () => {
  const toasts = useSelector((state: RootState) => state.app.toasts);
  const dispatch = useDispatch();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem 
          key={toast.id} 
          toast={toast} 
          onClose={() => dispatch(removeToast(toast.id))} 
        />
      ))}
    </div>
  );
};

const ToastItem = ({ toast, onClose }: { toast: any, onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={cn(
      'min-w-[320px] pointer-events-auto bg-surface border-l-4 rounded-r-md px-4 py-4 flex items-start gap-4 shadow-2xl animate-slide-up font-mono border-y border-r border-border',
      toast.type === 'success' ? 'border-l-success' : 'border-l-accent-red'
    )}>
      <div className="mt-0.5">
        {toast.type === 'success' ? 
          <CheckCircle2 className="w-5 h-5 text-success" /> : 
          <AlertCircle className="w-5 h-5 text-accent-red" />
        }
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-text-primary leading-tight">
          {toast.type === 'success' ? 'SUCCESS' : 'ERROR'}
        </p>
        <p className="text-xs text-text-muted mt-1">
          {toast.message}
        </p>
      </div>
      <button 
        onClick={onClose}
        className="text-text-dim hover:text-text-primary transition-colors p-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
