import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Fingerprint, 
  Wallet, 
  ShieldCheck, 
  Users, 
  ScanLine, 
  Send,
  Sun,
  Moon,
  Command
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Fingerprint, label: 'DIDs', path: '/dids' },
  { icon: Wallet, label: 'Credentials', path: '/credentials' },
  { icon: Send, label: 'Issue VC', path: '/issue' },
  { icon: ShieldCheck, label: 'Verify', path: '/verify' },
  { icon: Users, label: 'Connections', path: '/connections' },
  { icon: ScanLine, label: 'OOB Session', path: '/oob' },
];

export const Sidebar: React.FC = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  }, []);

  return (
    <aside className="w-64 glass border-r bg-white/50 dark:bg-black/20 flex flex-col h-screen sticky top-0 py-6 px-4 transition-all duration-500 ease-out-expo">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 rounded-xl bg-appleBlue-light dark:bg-appleBlue-dark flex items-center justify-center shadow-lg shadow-appleBlue-light/20 dark:shadow-appleBlue-dark/20 transition-transform hover:scale-105 active:scale-95 duration-300">
          <Command className="text-white" size={20} />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-appleGrey-700 dark:text-white text-lg tracking-tight">Indentus</span>
          <span className="text-[10px] text-appleGrey-500 dark:text-appleGrey-400 font-medium tracking-wide uppercase">Identity Portal</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              'nav-item group',
              isActive 
                ? 'nav-item-active' 
                : 'text-appleGrey-500 dark:text-appleGrey-400 hover:bg-appleGrey-200/50 dark:hover:bg-white/5'
            )}
          >
            <item.icon size={18} className="transition-transform group-hover:scale-110 duration-300" />
            <span className="text-sm font-medium">{item.label}</span>
            {/* Tooltip or indicator could go here */}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-appleGrey-200 dark:border-white/5">
        <div className="flex items-center justify-between px-2 py-3">
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-3 text-appleGrey-500 dark:text-appleGrey-400 hover:text-appleGrey-700 dark:hover:text-white transition-colors duration-300"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
            <span className="text-sm font-medium">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" title="System Online"></div>
        </div>
      </div>
    </aside>
  );
};
