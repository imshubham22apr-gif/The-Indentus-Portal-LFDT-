import React from 'react';
import { Bell, Search, Settings, User, Terminal, HardDrive } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store';
import { setCurrentRole, setAgentMode } from '../../store/slices/appSlice';
import type { AppRole, AgentMode } from '../../types';
import { cn } from '../../lib/utils';

export const TopBar: React.FC = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { currentRole, agentMode } = useSelector((state: RootState) => state.app);
  const { items: activities } = useSelector((state: RootState) => state.activity);

  const getSystemStatus = () => {
    const recent = activities.slice(0, 5);
    const failureCount = recent.filter(a => a.status === 'error').length;
    if (failureCount >= 3) return { label: 'Attention Required', color: 'bg-red-500', text: 'Critical system errors' };
    if (failureCount > 0) return { label: 'Issues Detected', color: 'bg-amber-500', text: 'Recent failures detected' };
    return { label: 'Operational', color: 'bg-green-500/80', text: 'All systems optimal' };
  };

  const systemStatus = getSystemStatus();
  const pageTitle = (location.pathname === '/' ? 'Dashboard' : location.pathname.slice(1).charAt(0).toUpperCase() + location.pathname.slice(2)) || 'Dashboard';

  const roleLabels: Record<AppRole, string> = {
    holder: 'Holder',
    issuer: 'Issuer',
    verifier: 'Verifier',
  };

  return (
    <header className="h-16 px-8 flex items-center justify-between glass sticky top-0 z-40 border-b transition-all duration-500">
      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
            {pageTitle}
          </h1>
          <div className="flex items-center gap-2 mt-0.5">
            <div className={cn("w-1.5 h-1.5 rounded-full", systemStatus.color)}></div>
            <span className="text-[10px] font-medium text-appleGrey-500 tracking-wide uppercase">
              {systemStatus.label}
            </span>
          </div>
        </div>

        <div className="h-8 w-px bg-appleGrey-200 dark:bg-white/10 mx-2"></div>

        {/* Role switcher - Pill style */}
        <div className="flex items-center p-1 bg-appleGrey-100 dark:bg-white/5 rounded-full select-none">
          {(['holder', 'issuer', 'verifier'] as AppRole[]).map(role => (
            <button
              key={role}
              onClick={() => dispatch(setCurrentRole(role))}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ease-out',
                currentRole === role 
                  ? 'bg-white dark:bg-appleGrey-600 text-appleBlue-light dark:text-appleBlue-dark shadow-sm' 
                  : 'text-appleGrey-500 hover:text-appleGrey-700 dark:hover:text-appleGrey-300'
              )}
            >
              {roleLabels[role]}
            </button>
          ))}
        </div>

        {/* Agent switcher - Pill style */}
        <div className="flex items-center p-1 bg-appleGrey-100 dark:bg-white/5 rounded-full select-none ml-2">
          <button
            onClick={() => dispatch(setAgentMode('edge'))}
            className={cn(
              'flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ease-out',
              agentMode === 'edge' 
                ? 'bg-white dark:bg-appleGrey-600 text-appleBlue-light dark:text-appleBlue-dark shadow-sm' 
                : 'text-appleGrey-500 hover:text-appleGrey-700 dark:hover:text-appleGrey-300'
            )}
          >
            <Terminal size={12} />
            Edge
          </button>
          <button
            onClick={() => dispatch(setAgentMode('cloud'))}
            className={cn(
              'flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ease-out',
              agentMode === 'cloud' 
                ? 'bg-white dark:bg-appleGrey-600 text-appleBlue-light dark:text-appleBlue-dark shadow-sm' 
                : 'text-appleGrey-500 hover:text-appleGrey-700 dark:hover:text-appleGrey-300'
            )}
          >
            <HardDrive size={12} />
            Cloud
          </button>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-appleGrey-400 group-focus-within:text-appleBlue-light transition-colors" size={16} />
          <input
            type="text"
            placeholder="Search platform..."
            className="bg-appleGrey-100 dark:bg-white/5 border-none pl-10 pr-4 py-2 rounded-full text-sm text-appleGrey-700 dark:text-white outline-none w-64 focus:ring-2 ring-appleBlue-light/20 transition-all placeholder:text-appleGrey-400 font-medium"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full text-appleGrey-500 hover:bg-appleGrey-100 dark:hover:bg-white/5 transition-all active:scale-90">
            <Bell size={20} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full text-appleGrey-500 hover:bg-appleGrey-100 dark:hover:bg-white/5 transition-all active:scale-90">
            <Settings size={20} />
          </button>
          
          <div className="h-8 w-px bg-appleGrey-200 dark:bg-white/10 mx-1"></div>
          
          <button className="flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full hover:bg-appleGrey-100 dark:hover:bg-white/5 transition-all group">
            <div className="w-8 h-8 rounded-full bg-appleBlue-light/10 dark:bg-appleBlue-dark/10 flex items-center justify-center text-appleBlue-light dark:text-appleBlue-dark">
              <User size={18} />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold text-appleGrey-700 dark:text-white">Aarav Anand</span>
              <span className="text-[10px] font-medium text-appleGrey-500 uppercase tracking-wider">{currentRole}</span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
