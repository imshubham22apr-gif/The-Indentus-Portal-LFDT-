import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Check } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Step {
  id: number;
  label: string;
}

interface StepTrackerProps {
  steps: Step[];
  currentStep: number;
}

export const StepTracker: React.FC<StepTrackerProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between w-full mx-auto py-6 mb-8 bg-appleGrey-100 dark:bg-white/5 rounded-2xl px-6 transition-all duration-500">
      {steps.map((step, idx) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center gap-2 group relative z-10">
            <div
              className={cn(
                'w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold transition-all duration-500 ease-out border-2',
                currentStep > step.id
                  ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-500/20 scale-110'
                  : currentStep === step.id
                  ? 'bg-appleBlue-light dark:bg-appleBlue-dark border-appleBlue-light dark:border-appleBlue-dark text-white shadow-lg shadow-appleBlue-light/20 scale-110'
                  : 'bg-white dark:bg-appleGrey-700 border-appleGrey-200 dark:border-white/10 text-appleGrey-400'
              )}
            >
              {currentStep > step.id ? <Check size={16} /> : step.id}
            </div>
            <span
              className={cn(
                'text-[10px] font-bold uppercase tracking-widest transition-colors duration-300',
                currentStep >= step.id ? 'text-appleGrey-700 dark:text-white' : 'text-appleGrey-400'
              )}
            >
              {step.label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div className="flex-1 mx-2 h-[2px] bg-appleGrey-200 dark:bg-white/10 relative -mt-6">
              <div
                className="absolute top-0 left-0 h-full bg-appleBlue-light dark:bg-appleBlue-dark transition-all duration-700 ease-out-expo"
                style={{ width: currentStep > step.id ? '100%' : '0%' }}
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
