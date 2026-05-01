import React from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 animate-fade-in transition-all">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      />
      <div className="relative w-full max-w-lg apple-card !p-0 shadow-2xl animate-slide-up border-white/20 dark:border-white/10 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-appleGrey-200 dark:border-white/5 bg-white/50 dark:bg-appleGrey-700/50">
          <h2 className="text-xl font-bold text-appleGrey-700 dark:text-white tracking-tight">{title}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-10 w-10 !p-0 rounded-full hover:bg-appleGrey-200 dark:hover:bg-white/10">
            <X size={20} className="text-appleGrey-500" />
          </Button>
        </div>
        <div className="p-8 bg-white/80 dark:bg-black/60 backdrop-blur-md">
          {children}
        </div>
      </div>
    </div>
  );
};
